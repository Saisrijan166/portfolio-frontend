import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "lvh.me:3000";

const RESERVED_SUBDOMAINS = new Set([
  "www",
  "api",
  "app",
  "admin",
  "mail",
  "ftp",
  "static",
  "assets",
  "cdn",
  "auth",
  "dashboard",
]);

export const config = {
  matcher: [
    "/((?!_next/|_static/|_vercel|api/|favicon\\.ico|sitemap\\.xml|robots\\.txt|icons/|images/|wallpapers/).*)",
  ],
};

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const hostname = req.headers.get("host") || "";
  const pathname = url.pathname;

  /**
   * Remove port for domain comparison
   */
  const hostWithoutPort = hostname.split(":")[0];
  const domainPart = ROOT_DOMAIN.split(":")[0];

  /**
   * 1. Redirect www → root
   */
  if (hostWithoutPort.startsWith("www.")) {
    url.host = hostWithoutPort.replace(/^www\./, "");
    return NextResponse.redirect(url);
  }

  /**
   * 2. Root domain (main app)
   */
  const isRootDomain =
    hostWithoutPort === domainPart || hostWithoutPort === `www.${domainPart}`;

  if (isRootDomain) {
    return NextResponse.next();
  }

  /**
   * 3. Extract subdomain
   */
  const subdomain = hostWithoutPort.endsWith(`.${domainPart}`)
    ? hostWithoutPort.slice(0, -(`.${domainPart}`.length))
    : null;

  if (!subdomain) {
    return NextResponse.next();
  }

  /**
   * 4. Reserved subdomains
   */
  if (RESERVED_SUBDOMAINS.has(subdomain.toLowerCase())) {
    return NextResponse.next();
  }

  /**
   * 5. Prevent double rewrite
   */
  if (pathname.startsWith(`/${subdomain}`)) {
    return NextResponse.next();
  }

  /**
   * 6. Rewrite subdomain → /[username]
   */
  url.pathname = `/${subdomain}${pathname === "/" ? "" : pathname}`;

  return NextResponse.rewrite(url);
}