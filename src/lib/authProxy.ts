import { NextRequest, NextResponse } from "next/server";

const REFRESH_COOKIE_NAME = "portfolio_refresh_token";
const REFRESH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

type ApiEnvelope<T> =
  | {
    success: true;
    data: T;
    message?: string;
  }
  | {
    success: false;
    error?: {
      code?: string;
      message?: string;
    };
    message?: string;
  };

type AuthLikePayload = {
  refreshToken?: string;
  [key: string]: unknown;
};

export function getApiBaseUrl(): string {
  const baseUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    throw new Error("Missing API_URL or NEXT_PUBLIC_API_URL for auth proxy");
  }
  return baseUrl.replace(/\/+$/, "");
}

export function getApiOrigin(): string {
  return new URL(getApiBaseUrl()).origin;
}

function createJsonResponse(body: unknown, status: number) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export function setRefreshCookie(response: NextResponse, refreshToken: string) {
  response.cookies.set({
    name: REFRESH_COOKIE_NAME,
    value: refreshToken,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: REFRESH_COOKIE_MAX_AGE_SECONDS,
  });
}

export function clearRefreshCookie(response: NextResponse) {
  response.cookies.set({
    name: REFRESH_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}

function stripRefreshToken<T extends AuthLikePayload>(payload: T): Omit<T, "refreshToken"> {
  const safePayload = { ...payload };
  delete safePayload.refreshToken;
  return safePayload;
}

export async function proxyAuthMutation(
  request: NextRequest,
  backendPath: string,
  options?: {
    includeStoredRefreshToken?: boolean;
    clearRefreshCookieOnSuccess?: boolean;
    clearRefreshCookieOnFailure?: boolean;
    clearRefreshCookieOnUnauthorized?: boolean;
  }
) {
  const incomingBody = await request.json().catch(() => ({}));
  const refreshTokenFromCookie = options?.includeStoredRefreshToken
    ? request.cookies.get(REFRESH_COOKIE_NAME)?.value ?? null
    : null;

  const normalizedPath = backendPath.startsWith("/") ? backendPath : `/${backendPath}`;
  let upstreamResponse: Response;
  try {
    upstreamResponse = await fetch(`${getApiBaseUrl()}${normalizedPath}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        ...(request.headers.get("user-agent")
          ? { "User-Agent": request.headers.get("user-agent") as string }
          : {}),
      },
      body: JSON.stringify(
        refreshTokenFromCookie
          ? { ...incomingBody, refreshToken: refreshTokenFromCookie }
          : incomingBody
      ),
      cache: "no-store",
    });
  } catch {
    const response = createJsonResponse(
      {
        success: false,
        error: { code: "UPSTREAM_UNAVAILABLE", message: "Authentication server is unavailable" },
      },
      502
    );
    if (options?.clearRefreshCookieOnFailure) {
      clearRefreshCookie(response);
    }
    return response;
  }

  const responseText = await upstreamResponse.text();
  let parsedBody: unknown = null;
  if (responseText) {
    try {
      parsedBody = JSON.parse(responseText);
    } catch {
      const response = createJsonResponse(
        {
          success: false,
          error: { code: "UPSTREAM_ERROR", message: "Invalid response from server" },
        },
        502
      );
      if (options?.clearRefreshCookieOnFailure) {
        clearRefreshCookie(response);
      }
      return response;
    }
  }
  const response = createJsonResponse(parsedBody, upstreamResponse.status);

  const envelope = parsedBody as ApiEnvelope<AuthLikePayload> | null;
  if (envelope && typeof envelope === "object" && "success" in envelope && envelope.success) {
    const data = envelope.data;
    if (data?.refreshToken) {
      const sanitizedResponse = createJsonResponse(
        {
          ...envelope,
          data: stripRefreshToken(data),
        },
        upstreamResponse.status
      );
      setRefreshCookie(sanitizedResponse, data.refreshToken);
      sanitizedResponse.headers.set(
        "Cache-Control",
        "no-store, no-cache, max-age=0, must-revalidate"
      );
      sanitizedResponse.headers.set("Pragma", "no-cache");
      sanitizedResponse.headers.set("Expires", "0");
      return sanitizedResponse;
    }

    if (options?.clearRefreshCookieOnSuccess) {
      clearRefreshCookie(response);
    }
  }

  if (
    options?.clearRefreshCookieOnFailure &&
    !upstreamResponse.ok
  ) {
    clearRefreshCookie(response);
  } else if (options?.clearRefreshCookieOnUnauthorized && upstreamResponse.status === 401) {
    clearRefreshCookie(response);
  }

  return response;
}
