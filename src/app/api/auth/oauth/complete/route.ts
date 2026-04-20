import { NextRequest, NextResponse } from "next/server";
import { getApiOrigin, setRefreshCookie } from "@/lib/authProxy";

function buildFailureRedirect(request: NextRequest, message: string) {
  const url = new URL("/login", request.nextUrl.origin);
  url.searchParams.set("authError", message);
  return url;
}

/**
 * Receives the auto-POST from the backend-rendered OAuth completion page.
 * The form is submitted cross-origin (backend → frontend), so the Origin
 * header will be the backend's origin. We validate that it matches.
 */
export async function POST(request: NextRequest) {
  // The form is served by the backend and auto-submitted to this frontend route.
  // Browsers may send Origin: null for cross-origin form submissions (privacy policies).
  // Validate that the Origin header matches the backend origin or is null.
  const origin = request.headers.get("origin");
  const backendOrigin = getApiOrigin();
  if (origin && origin !== "null" && origin !== backendOrigin) {
    return NextResponse.redirect(buildFailureRedirect(request, "OAuth login failed"));
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.redirect(buildFailureRedirect(request, "OAuth login failed"));
  }

  const refreshToken = formData.get("refreshToken");
  const accessToken = formData.get("accessToken");
  const username = formData.get("username");
  const userId = formData.get("userId");

  if (
    typeof refreshToken !== "string" ||
    !refreshToken ||
    typeof accessToken !== "string" ||
    !accessToken ||
    typeof username !== "string" ||
    !username ||
    typeof userId !== "string" ||
    !userId
  ) {
    return NextResponse.redirect(buildFailureRedirect(request, "OAuth login failed"));
  }

  // Complete sign-in via the refresh cookie only. We avoid placing tokens or
  // user data in the redirected URL so the callback page can recover the
  // session through the existing secure refresh endpoint.
  const redirectUrl = new URL("/auth/callback", request.nextUrl.origin);
  redirectUrl.searchParams.set("success", "true");

  const response = NextResponse.redirect(redirectUrl, 303);
  setRefreshCookie(response, refreshToken);
  return response;
}
