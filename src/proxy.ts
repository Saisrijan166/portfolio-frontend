import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const REFRESH_COOKIE_NAME = "portfolio_refresh_token";

/**
 * Routes that should only be accessible to **unauthenticated** visitors.
 * If the refresh cookie is present, the user is redirected to `/dashboard`.
 */
const GUEST_ONLY_ROUTES = new Set(["/login", "/register"]);

/**
 * Route prefix that requires authentication.
 * If the refresh cookie is absent, the user is redirected to `/login`.
 */
const PROTECTED_PREFIX = "/dashboard";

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
    "templates",
    "dock_icons",
    "documents",
    "file.svg",
    "globe.svg",
    "next.svg",
    "vercel.svg",
    "window.svg",
  ].map((route) => route.toLowerCase())
);

const TENANT_PATTERN = /^[a-z0-9][a-z0-9-]{2,30}$/;

export const config = {
  matcher: [
    "/((?!_next/|_static/|_vercel|api/|favicon\\.ico|robots\\.txt|sitemap\\.xml|icons/|images/|logos/|wallpapers/|gif/|templates/|dock_icons/|documents/|file\\.svg|globe\\.svg|next\\.svg|vercel\\.svg|window\\.svg).*)",
  ],
};

function hasRefreshCookie(req: NextRequest): boolean {
  return req.cookies.has(REFRESH_COOKIE_NAME);
}

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const pathname = url.pathname;

  // ── Auth guard: guest-only routes (/login, /register) ──────────────
  // If the user already has a refresh cookie, redirect them to the dashboard
  // instead of showing the login/register form.
  if (GUEST_ONLY_ROUTES.has(pathname)) {
    // Allow through if there's an authError param — the user needs to see
    // the error message even if a stale cookie exists.
    const hasAuthError = req.nextUrl.searchParams.has("authError");

    if (!hasAuthError && hasRefreshCookie(req)) {
      const dashboardUrl = req.nextUrl.clone();
      dashboardUrl.pathname = "/dashboard";
      dashboardUrl.search = "";
      return NextResponse.redirect(dashboardUrl);
    }

    return NextResponse.next();
  }

  // ── Auth guard: protected routes (/dashboard, /dashboard/*) ────────
  // If the user does not have a refresh cookie, redirect to login.
  if (pathname === PROTECTED_PREFIX || pathname.startsWith(`${PROTECTED_PREFIX}/`)) {
    if (!hasRefreshCookie(req)) {
      const loginUrl = req.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.search = "";
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // ── Tenant proxy ──────────────────────────────────────────────────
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
