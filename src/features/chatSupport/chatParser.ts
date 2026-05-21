"use client";

import type { ChatEntity, ChatIntent, ChatParsedIntent } from "@/features/chatSupport/chatResponses";

const ENTITY_KEYWORDS: Array<{ entity: ChatEntity; keywords: string[] }> = [
  { entity: "portfolio", keywords: ["portfolio", "portfolio os", "portfoliooss", "platform", "desktop os", "interactive portfolio", "how this portfolio works", "use case", "use cases", "what is this", "about portfolio", "create portfolio", "create your own portfolio", "build portfolio", "make portfolio", "own portfolio", "why create this portfolio", "portfolio benefits", "benefits of this portfolio", "how to create this portfolio"] },
  { entity: "projects", keywords: ["project", "projects", "portfolio work", "case study", "case studies", "work samples", "builds", "apps built", "showcase", "work"] },
  { entity: "skills", keywords: ["skill", "skills", "stack", "tech stack", "technology", "technologies", "tools", "expertise", "competencies"] },
  { entity: "experience", keywords: ["experience", "career", "work history", "timeline", "background", "employment", "journey"] },
  { entity: "contact", keywords: ["contact", "email", "reach", "hire", "connect", "message", "phone", "mail", "linkedin", "social", "get in touch"] },
  { entity: "resume", keywords: ["resume", "cv", "download resume", "download cv", "curriculum vitae", "pdf"] },
  { entity: "profile", keywords: ["profile", "identity", "account", "role", "presence", "user profile", "personal info"] },
  { entity: "about", keywords: ["about", "tell me about", "who are you", "bio", "introduction", "overview", "summary"] },
  { entity: "settings", keywords: ["settings", "preferences", "config", "configuration", "controls", "system settings", "system control"] },
  { entity: "appearance", keywords: ["appearance", "theme", "wallpaper", "look", "visual", "design", "ui", "customize", "customise"] },
  { entity: "widgets", keywords: ["widget", "widgets", "desktop widget", "dashboard widget"] },
  { entity: "feedback", keywords: ["feedback", "rating", "review", "testimonial", "rate this portfolio"] },
  { entity: "certifications", keywords: ["certification", "certifications", "achievement", "achievements", "award", "badge", "certificate", "certificates", "credential", "credentials", "recognition", "recognitions", "milestone", "milestones", "verified learning"] },
  { entity: "github", keywords: ["github", "repo", "repositories", "source link", "source code"] },
  { entity: "resume_ai", keywords: ["resume ai", "parse resume", "resume parser", "bulk insert", "extract resume"] },
  { entity: "help", keywords: ["help", "guide", "support", "assist", "how this works", "instructions", "manual"] },
  { entity: "analytics", keywords: ["analytics", "insights", "stats", "traffic", "visitors"] },
  { entity: "activities", keywords: ["activities", "activity", "running apps", "recent apps", "task view", "multitasking"] },
  { entity: "show_apps", keywords: ["show apps", "all apps", "other apps", "app grid", "apps grid", "apps list"] },
  { entity: "document_viewer", keywords: ["document viewer", "pdf viewer", "document preview", "open document", "preview document"] },
];

const NAVIGATION_KEYWORDS = ["open", "show", "go to", "take me to", "navigate", "launch", "view", "bring up", "take me", "display"];
const ACTION_KEYWORDS = ["update", "edit", "add", "create", "upload", "change", "fix", "save", "manage", "modify", "configure"];
const HELP_KEYWORDS = ["how", "how do", "how to", "why", "where", "what should i do", "can you help", "issue", "problem", "not showing", "not working"];
const CONTACT_KEYWORDS = ["contact", "email", "connect", "reach out", "hire"];
const DOWNLOAD_KEYWORDS = ["download", "resume", "cv", "pdf"];
const GREETING_KEYWORDS = ["hello", "hi", "hey", "good morning", "good evening"];
const INFO_KEYWORDS = ["what", "which", "tell me", "about", "who", "summary", "details", "info", "information", "explain"];

function normalizeMessage(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ");
}

function includesAny(source: string, keywords: string[]): string[] {
  return keywords.filter((keyword) => source.includes(keyword));
}

function detectEntity(source: string): { entity: ChatEntity; keywords: string[] } {
  let best: { entity: ChatEntity; keywords: string[] } = {
    entity: "general",
    keywords: [],
  };

  for (const entry of ENTITY_KEYWORDS) {
    const matches = includesAny(source, entry.keywords);
    if (matches.length > best.keywords.length) {
      best = { entity: entry.entity, keywords: matches };
    }
  }

  return best;
}

function detectIntent(source: string): { intent: ChatIntent; keywords: string[] } {
  const matchers: Array<{ intent: ChatIntent; keywords: string[] }> = [
    { intent: "navigation", keywords: NAVIGATION_KEYWORDS },
    { intent: "action", keywords: ACTION_KEYWORDS },
    { intent: "help", keywords: HELP_KEYWORDS },
    { intent: "contact", keywords: CONTACT_KEYWORDS },
    { intent: "download", keywords: DOWNLOAD_KEYWORDS },
    { intent: "greeting", keywords: GREETING_KEYWORDS },
    { intent: "info", keywords: INFO_KEYWORDS },
  ];

  let best: { intent: ChatIntent; keywords: string[] } = {
    intent: "unknown",
    keywords: [],
  };

  for (const entry of matchers) {
    const matches = includesAny(source, entry.keywords);
    if (matches.length > best.keywords.length) {
      best = { intent: entry.intent, keywords: matches };
    }
  }

  return best;
}

export function parseChatMessage(message: string): ChatParsedIntent {
  const normalized = normalizeMessage(message);

  if (!normalized) {
    return {
      intent: "unknown",
      entity: "general",
      confidence: 0,
      keywords: [],
    };
  }

  const entityResult = detectEntity(normalized);
  const intentResult = detectIntent(normalized);

  if (intentResult.intent === "unknown" && entityResult.entity !== "general") {
    return {
      intent: "info",
      entity: entityResult.entity,
      confidence: entityResult.keywords.length > 0 ? 0.72 : 0.5,
      keywords: entityResult.keywords,
    };
  }

  if (intentResult.intent !== "unknown" && entityResult.entity === "general") {
    return {
      intent: intentResult.intent,
      entity:
        normalized.includes("portfolio") || normalized.includes("section")
          ? "about"
          : "general",
      confidence: 0.45,
      keywords: intentResult.keywords,
    };
  }

  const matchCount = intentResult.keywords.length + entityResult.keywords.length;

  return {
    intent: intentResult.intent,
    entity: entityResult.entity,
    confidence: Math.min(0.98, matchCount / 4),
    keywords: [...intentResult.keywords, ...entityResult.keywords],
  };
}
