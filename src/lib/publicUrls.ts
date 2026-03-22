"use client";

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

export function buildLandingPageUrl(username: string): string {
  return buildAbsolutePath(`/${encodeURIComponent(username)}`);
}

export function buildPortfolioPageUrl(username: string): string {
  return buildAbsolutePath(`/portfolio/${encodeURIComponent(username)}`);
}
