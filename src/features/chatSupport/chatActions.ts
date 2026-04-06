"use client";

import { adminAppRegistry, publicAppRegistry } from "@/lib/appRegistry";
import type {
  ChatAction,
  ChatReply,
  ChatSupportContext,
  ChatUserType,
} from "@/features/chatSupport/chatResponses";

export interface ChatActionExecutor {
  openApp: (appId: string) => void;
  openLink: (href: string) => void;
  openPrompt: (target: string) => void;
}

export interface ChatActionResult {
  ok: boolean;
  feedback?: ChatReply;
}

export function isValidNavigationTarget(
  target: string,
  userType: ChatUserType
): boolean {
  const registry = userType === "admin" ? adminAppRegistry : publicAppRegistry;
  return target in registry;
}

export function executeChatAction(
  action: ChatAction,
  context: ChatSupportContext,
  executor: ChatActionExecutor
): ChatActionResult {
  if (action.type === "navigate") {
    if (!isValidNavigationTarget(action.target, context.userType)) {
      return {
        ok: false,
        feedback: {
          message:
            "That action is not available in this mode yet, so I left your workspace unchanged.",
          suggestions: context.suggestions,
        },
      };
    }

    executor.openApp(action.target);
    return { ok: true };
  }

  if (action.type === "link") {
    executor.openLink(action.target);
    return { ok: true };
  }

  if (action.type === "prompt") {
    executor.openPrompt(action.target);
    return { ok: true };
  }

  return { ok: false };
}
