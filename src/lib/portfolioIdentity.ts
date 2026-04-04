"use client";

import type { PortfolioResponse } from "@/lib/portfolio.types";

function clean(value: string | null | undefined): string {
  return value?.trim() ?? "";
}

export function getPortfolioDisplayName(
  portfolio: PortfolioResponse | null | undefined
): string {
  return (
    clean(portfolio?.about?.name) ||
    clean(portfolio?.profile?.name) ||
    clean(portfolio?.username)
  );
}

export function getProfileDisplayName(
  portfolio: PortfolioResponse | null | undefined
): string {
  return clean(portfolio?.profile?.name) || clean(portfolio?.username);
}

export function getAboutDisplayName(
  portfolio: PortfolioResponse | null | undefined
): string {
  return (
    clean(portfolio?.about?.name) ||
    clean(portfolio?.profile?.name) ||
    clean(portfolio?.username)
  );
}

export function getPortfolioDisplayRole(
  portfolio: PortfolioResponse | null | undefined
): string {
  return (
    clean(portfolio?.about?.roleTitle) ||
    clean(portfolio?.profile?.roleTitle)
  );
}

export function getProfileDisplayRole(
  portfolio: PortfolioResponse | null | undefined
): string {
  return clean(portfolio?.profile?.roleTitle);
}

export function getAboutDisplayRole(
  portfolio: PortfolioResponse | null | undefined
): string {
  return (
    clean(portfolio?.about?.roleTitle) ||
    clean(portfolio?.profile?.roleTitle)
  );
}
