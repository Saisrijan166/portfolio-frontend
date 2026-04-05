function resolveOrigin(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return process.env.NEXT_PUBLIC_APP_ORIGIN ?? "";
}

function buildAbsolutePath(pathname: string): string {
  const origin = resolveOrigin();

  if (!origin) {
    return pathname;
  }

  return new URL(pathname, origin).toString();
}

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/+$/, "");
}

export function resolveAssetUrl(pathname: string): string {
  if (!pathname) {
    return pathname;
  }

  if (/^(?:https?:)?\/\//.test(pathname) || pathname.startsWith("data:")) {
    return pathname;
  }

  if (!pathname.startsWith("/")) {
    return pathname;
  }

  const assetBaseUrl = normalizeBaseUrl(
    process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? ""
  );

  if (!assetBaseUrl) {
    return pathname;
  }

  return `${assetBaseUrl}${pathname}`;
}

export function buildLandingPageUrl(username: string): string {
  return buildAbsolutePath(`/${encodeURIComponent(username)}`);
}

export function buildPortfolioPageUrl(username: string): string {
  return buildAbsolutePath(`/portfolio/${encodeURIComponent(username)}`);
}

export function buildLoginUrl(): string {
  return buildAbsolutePath("/login");
}
