"use client";

export type SharePortfolioVariant = "portfolio" | "admin";

export type SharePortfolioContent = {
  title: string;
  subject: string;
  text: string;
  primaryUrl: string;
};

export type ShareChannel =
  | "linkedin"
  | "x"
  | "instagram"
  | "whatsapp"
  | "telegram"
  | "facebook"
  | "email";

type BuildSharePortfolioContentOptions = {
  variant: SharePortfolioVariant;
  portfolioUrl?: string;
  adminLoginUrl?: string;
};

function resolveShareUrl(url?: string): string {
  if (url?.trim()) {
    return url.trim();
  }

  if (typeof window !== "undefined") {
    return window.location.href;
  }

  return "";
}

export function buildSharePortfolioContent({
  variant,
  portfolioUrl,
  adminLoginUrl,
}: BuildSharePortfolioContentOptions): SharePortfolioContent {
  const resolvedPortfolioUrl = resolveShareUrl(portfolioUrl);
  const resolvedAdminLoginUrl = resolveShareUrl(adminLoginUrl);
  const landingUrl = resolvedAdminLoginUrl.replace(/\/login\/?$/, "");

  if (variant === "admin") {
    const text = [
      "Hello,",
      "",
      "Please have a look at my portfolio 👇",
      "",
      `Portfolio: ${resolvedPortfolioUrl}`,
      "",
      `For more details Check 👉 ${landingUrl}`,
      "",
      "Thanks!",
    ].join("\n");

    return {
      title: "Shared Links",
      subject: "Shared Links",
      text,
      primaryUrl: resolvedPortfolioUrl,
    };
  }

  const text = [
    "Hello,",
    "",
    "Please have a look at my portfolio 👇",
    "",
    `Portfolio: ${resolvedPortfolioUrl}`,
    "",
    `For more details feel free to explore 👉 ${landingUrl}`,
    "",
    "Thanks!",
  ].join("\n");

  return {
    title: "Shared Portfolio",
    subject: "Shared Portfolio",
    text,
    primaryUrl: resolvedPortfolioUrl,
  };
}

export function buildShareChannelUrl(
  channel: ShareChannel,
  content: SharePortfolioContent
): string {
  const encodedText = encodeURIComponent(content.text);
  const encodedUrl = encodeURIComponent(content.primaryUrl);
  const encodedSubject = encodeURIComponent(content.subject);

  switch (channel) {
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    case "x":
      return `https://twitter.com/intent/tweet?text=${encodedText}`;
    case "instagram":
      return `https://www.instagram.com/`;
    case "whatsapp":
      return `https://wa.me/?text=${encodedText}`;
    case "telegram":
      return `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    case "email":
      return `mailto:?subject=${encodedSubject}&body=${encodedText}`;
  }
}
