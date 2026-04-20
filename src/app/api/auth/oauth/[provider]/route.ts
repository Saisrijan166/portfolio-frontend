import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/authProxy";

const SUPPORTED_PROVIDERS = new Set(["google", "github"]);

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const { provider } = await context.params;

  if (!SUPPORTED_PROVIDERS.has(provider)) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "UNSUPPORTED_OAUTH_PROVIDER",
          message: "OAuth provider is not supported",
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.redirect(`${getApiBaseUrl()}/api/auth/oauth/${provider}`);
}
