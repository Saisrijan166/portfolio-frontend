import { NextRequest } from "next/server";
import { proxyAuthMutation } from "@/lib/authProxy";

export async function POST(request: NextRequest) {
  return proxyAuthMutation(request, "/api/auth/logout", {
    includeStoredRefreshToken: true,
    clearRefreshCookieOnSuccess: true,
    clearRefreshCookieOnUnauthorized: true,
  });
}
