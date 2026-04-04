"use client";

import type { PortfolioResponse } from "@/lib/portfolio.types";
import type { PortfolioMode } from "@/store/usePortfolioBootstrapStore";

export type PortfolioPromptTrigger = "time" | "app";

export type PortfolioPromptConfig = {
  timeDelayMs: number;
  appOpenThreshold: number;
};

export type AdminPromptSuggestion = {
  appId: string;
  label: string;
  description: string;
};

export type AdminPromptInsights = {
  shouldPrompt: boolean;
  completionRatio: number;
  headline: string;
  description: string;
  primaryAppId: string;
  primaryCtaLabel: string;
  suggestions: AdminPromptSuggestion[];
};

const PUBLIC_PROMPT_CONFIG: PortfolioPromptConfig = {
  timeDelayMs: 75000,
  appOpenThreshold: 2,
};

const ADMIN_PROMPT_CONFIG: PortfolioPromptConfig = {
  timeDelayMs: 75000,
  appOpenThreshold: 2,
};

export function getPortfolioPromptConfig(mode: PortfolioMode): PortfolioPromptConfig {
  return mode === "admin" ? ADMIN_PROMPT_CONFIG : PUBLIC_PROMPT_CONFIG;
}

export function isPortfolioPromptTrackableApp(appId: string) {
  return appId !== "home";
}

export function getAdminPromptInsights(
  portfolio: PortfolioResponse | null | undefined
): AdminPromptInsights {
  const hasProfile = Boolean(
    portfolio?.profile?.name || portfolio?.about?.name || portfolio?.about?.roleTitle
  );
  const hasProjects = (portfolio?.projects?.length ?? portfolio?.projectCount ?? 0) > 0;
  const hasExperience = (portfolio?.experiences?.length ?? portfolio?.experienceCount ?? 0) > 0;
  const widgetCount =
    (portfolio?.widgets?.bottomLeftPrimary?.length ?? 0) +
    (portfolio?.widgets?.bottomLeftSecondary?.length ?? 0) +
    (portfolio?.widgets?.topRight?.length ?? 0);
  const hasWidgets = widgetCount > 0;

  const checks = [hasProfile, hasProjects, hasExperience, hasWidgets];
  const completedCount = checks.filter(Boolean).length;
  const completionRatio = completedCount / checks.length;

  const suggestions: AdminPromptSuggestion[] = [];

  if (!hasProfile) {
    suggestions.push({
      appId: "profile",
      label: "Complete your profile",
      description: "Add your identity, role, and story so visitors instantly understand who you are.",
    });
  }

  if (!hasProjects) {
    suggestions.push({
      appId: "projects",
      label: "Add projects",
      description: "Show real work so your public portfolio feels credible and conversion-ready.",
    });
  }

  if (!hasExperience) {
    suggestions.push({
      appId: "experience",
      label: "Add experience",
      description: "Turn your portfolio into a stronger resume alternative with practical timeline context.",
    });
  }

  if (!hasWidgets) {
    suggestions.push({
      appId: "widgets",
      label: "Add widgets",
      description: "Use desktop widgets to make the public portfolio feel richer and more personalized.",
    });
  }

  if (suggestions.length === 0) {
    return {
      shouldPrompt: true,
      completionRatio,
      headline: "Your portfolio is in strong shape keep it going",
      description: "You're all set. Your public portfolio is ready to share with the world. Keep it going by adding more projects, experiences, and much more to make it even more impressive and up to date.",
      primaryAppId: "about",
      primaryCtaLabel: "Review your About section",
      suggestions: [],
    };
  }

  const [primarySuggestion] = suggestions;
  const headline =
    completionRatio >= 0.5
      ? "A few more updates will make your public portfolio feel complete"
      : "Your public portfolio needs a few essentials before using it";

  return {
    shouldPrompt: true,
    completionRatio,
    headline,
    description:
      "Your dashboard powers the public portfolio ( visitors see ). Completing the sections will help you make your portfolio more polished, searchable, and ready to share.",
    primaryAppId: primarySuggestion.appId,
    primaryCtaLabel: primarySuggestion.label,
    suggestions,
  };
}
