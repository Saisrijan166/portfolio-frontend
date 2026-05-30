import { NextRequest } from "next/server";
import { proxyAuthMutation } from "@/lib/authProxy";

export async function POST(request: NextRequest) {
  return proxyAuthMutation(request, "/api/auth/refresh", {
    includeStoredRefreshToken: true,
    clearRefreshCookieOnFailure: true,
    clearRefreshCookieOnUnauthorized: true,
  });
}
