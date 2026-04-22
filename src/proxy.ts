import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ROOT_DOMAINS = (
  process.env.NEXT_PUBLIC_ROOT_DOMAINS ??
  process.env.NEXT_PUBLIC_ROOT_DOMAIN ??
  "portfoliooss.vercel.app"
)
  .split(",")
  .map((domain) => domain.trim().toLowerCase())
  .filter(Boolean);

const RESERVED_ROUTES = new Set(
  [
    "",
    "login",
    "register",
    "privacy-policy",
    "terms-of-service",
    "dashboard",
    "home",
    "api",
    "_next",
    "_vercel",
    "sites",
    "portfolio",
    "favicon.ico",
    "robots.txt",
    "sitemap.xml",
    "icons",
    "images",
    "wallpapers",
    "gif",
    "static",
    "logos",
    "assets",
    "admin",
    "auth",
    "www",
  ].map((route) => route.toLowerCase())
);

const TENANT_PATTERN = /^[a-z0-9][a-z0-9-]{2,30}$/;

export const config = {
  matcher: [
    "/((?!_next/|_static/|_vercel|api/|favicon\\.ico|robots\\.txt|sitemap\\.xml|icons/|images/|logos/|wallpapers/|gif/).*)",
  ],
};

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const pathname = url.pathname;
  const hostname = req.headers.get("host") || "";
  const hostWithoutPort = hostname.split(":")[0].toLowerCase();

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0]?.toLowerCase();

  let tenant: string | null = null;
  let tenantFromPath = false;

  if (pathname.startsWith("/sites/")) {
    const [, , legacyTenant, ...rest] = pathname.split("/");
    if (legacyTenant && TENANT_PATTERN.test(legacyTenant) && !RESERVED_ROUTES.has(legacyTenant.toLowerCase())) {
      const redirectUrl = req.nextUrl.clone();
      const suffix = rest.length ? `/${rest.join("/")}` : "";
      redirectUrl.pathname = `/${legacyTenant}${suffix}`;
      return NextResponse.redirect(redirectUrl);
    }
  }

  for (const rootDomain of ROOT_DOMAINS) {
    if (!rootDomain) {
      continue;
    }

    if (hostWithoutPort === rootDomain) {
      break;
    }

    if (hostWithoutPort.endsWith(`.${rootDomain}`)) {
      const subdomain = hostWithoutPort.slice(
        0,
        hostWithoutPort.length - rootDomain.length - 1
      );

      if (
        subdomain &&
        TENANT_PATTERN.test(subdomain) &&
        !RESERVED_ROUTES.has(subdomain)
      ) {
        tenant = subdomain;
      }

      break;
    }
  }

  if (
    !tenant &&
    firstSegment &&
    TENANT_PATTERN.test(firstSegment) &&
    !RESERVED_ROUTES.has(firstSegment)
  ) {
    tenant = firstSegment;
    tenantFromPath = true;
  }

  if (!tenant) {
    return NextResponse.next();
  }

  const suffix = tenantFromPath
    ? pathname.slice(tenant.length + 1)
    : pathname;

  const normalizedSuffix =
    suffix === "/" || suffix === "" ? "" : suffix.startsWith("/") ? suffix : `/${suffix}`;

  url.pathname = `/sites/${tenant}${normalizedSuffix}`;

  return NextResponse.rewrite(url);
}
