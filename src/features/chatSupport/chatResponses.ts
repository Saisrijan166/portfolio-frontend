"use client";

export type ChatUserType = "admin" | "public";

export type ChatIntent =
  | "navigation"
  | "info"
  | "action"
  | "help"
  | "contact"
  | "download"
  | "greeting"
  | "unknown";

export type ChatEntity =
  | "portfolio"
  | "about"
  | "profile"
  | "projects"
  | "skills"
  | "experience"
  | "contact"
  | "resume"
  | "settings"
  | "appearance"
  | "widgets"
  | "feedback"
  | "certifications"
  | "github"
  | "resume_ai"
  | "help"
  | "analytics"
  | "activities"
  | "show_apps"
  | "document_viewer"
  | "general";

export type ChatActionType = "navigate" | "link" | "prompt" | "suggestion";

export interface ChatAction {
  id: string;
  label: string;
  type: ChatActionType;
  target: string;
  description?: string;
}

export interface ChatParsedIntent {
  intent: ChatIntent;
  entity: ChatEntity;
  confidence: number;
  keywords: string[];
}

export interface ChatKnowledgeSummary {
  profileName: string;
  roleTitle: string;
  location: string;
  availability: string;
  bio: string;
  aboutParagraphs: string[];
  principles: string[];
  projectCount: number;
  projectNames: string[];
  skillDomains: string[];
  highlightedSkills: string[];
  experienceCount: number;
  certificationCount: number;
  contactEmail: string | null;
  contactLinks: Array<{ label: string; url: string }>;
  resumeLabel: string;
  resumeAvailable: boolean;
  sections: Record<
    string,
    {
      title: string;
      availability: "public" | "admin" | "both";
      visitorSummary: string;
      adminSummary?: string;
      visitorHints?: string[];
      adminHints?: string[];
    }
  >;
}

export interface ChatSupportContext {
  userType: ChatUserType;
  username: string;
  route: string;
  modeLabel: string;
  apps: Array<{ id: string; title: string }>;
  suggestions: string[];
  knowledge: ChatKnowledgeSummary;
}

export interface ChatReply {
  message: string;
  bullets?: string[];
  actions?: ChatAction[];
  suggestions?: string[];
  autoAction?: ChatAction | null;
}

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  bullets?: string[];
  actions?: ChatAction[];
  suggestions?: string[];
  createdAt: number;
  mode: ChatUserType;
}

const makeActionId = (label: string, target: string) =>
  `${label.toLowerCase().replace(/\s+/g, "-")}::${target}`;

export function createNavigateAction(
  label: string,
  target: string,
  description?: string
): ChatAction {
  return {
    id: makeActionId(label, target),
    label,
    type: "navigate",
    target,
    description,
  };
}

export function createLinkAction(
  label: string,
  target: string,
  description?: string
): ChatAction {
  return {
    id: makeActionId(label, target),
    label,
    type: "link",
    target,
    description,
  };
}

export function createPromptAction(
  label: string,
  target: string,
  description?: string
): ChatAction {
  return {
    id: makeActionId(label, target),
    label,
    type: "prompt",
    target,
    description,
  };
}

export function toAssistantMessage(
  reply: ChatReply,
  mode: ChatUserType
): ChatMessage {
  return {
    id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: "assistant",
    text: reply.message,
    bullets: reply.bullets,
    actions: reply.actions,
    suggestions: reply.suggestions,
    createdAt: Date.now(),
    mode,
  };
}

export function toUserMessage(text: string, mode: ChatUserType): ChatMessage {
  return {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: "user",
    text,
    createdAt: Date.now(),
    mode,
  };
}

export function buildWelcomeReply(context: ChatSupportContext): ChatReply {
  if (context.userType === "admin") {
    return {
      message: `Portfolio Support is ready for ${context.username}. I can help you manage content, jump into dashboard modules, and troubleshoot common setup issues.`,
      bullets: [
        "Ask me how to update your portfolio, add projects, upload a resume, fix missing links or anything else.",
        "I can open the right dashboard app for you and suggest the next step inside it.",
      ],
      suggestions: context.suggestions,
    };
  }

  return {
    message: `Hi\nI’m the portfolio guide for ${context.knowledge.profileName}. \nI can help you explore the full portfolio experience.`,
    bullets: [
      "Ask for a summary, open a portfolio section, or request the best way to get in touch.",
      "I adapt what I show based on the portfolio data already available in this session.",
    ],
    suggestions: context.suggestions,
  };
}

export function buildUnknownReply(context: ChatSupportContext): ChatReply {
  const modeText =
    context.userType === "admin"
      ? "profile updates, projects, resume, contact settings, widgets, or dashboard navigation"
      : "the profile, projects, skills, experience, resume, contact or anything related to portfolio";

  return {
    message: `I couldn’t confidently map that request yet, but I can still help with ${modeText}.`,
    bullets: [
      `Try one of these: ${context.suggestions.slice(0, 7).join(" || ")}.`,
      "Ask like “open projects” or a question like “how do I update my profile?” or try with any keywords (e.g. projects, settings, etc.)",
    ],
    suggestions: context.suggestions,
  };
}
