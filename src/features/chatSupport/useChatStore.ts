"use client";

import { create } from "zustand";
import { generateChatReply } from "@/features/chatSupport/chatEngine";
import { buildChatContext } from "@/features/chatSupport/chatContext";
import type { ChatActionExecutor } from "@/features/chatSupport/chatActions";
import {
  buildWelcomeReply,
  toAssistantMessage,
  toUserMessage,
  type ChatMessage,
  type ChatUserType,
} from "@/features/chatSupport/chatResponses";

type ChatStoreState = {
  messages: ChatMessage[];
  isTyping: boolean;
  mode: ChatUserType;
  history: string[];
  suggestions: string[];
  initializedFor: string | null;
  initialize: () => void;
  sendMessage: (text: string, executor: ChatActionExecutor) => Promise<void>;
  applyAssistantReply: (text: string) => void;
  reset: () => void;
};

export const useChatStore = create<ChatStoreState>((set, get) => ({
  messages: [],
  isTyping: false,
  mode: "public",
  history: [],
  suggestions: [],
  initializedFor: null,

  initialize: () => {
    const context = buildChatContext();
    const sessionKey = `${context.userType}:${context.username}:${context.route}`;

    if (get().initializedFor === sessionKey) {
      set({
        mode: context.userType,
        suggestions: context.suggestions,
      });
      return;
    }

    set({
      messages: [toAssistantMessage(buildWelcomeReply(context), context.userType)],
      isTyping: false,
      mode: context.userType,
      history: [],
      suggestions: context.suggestions,
      initializedFor: sessionKey,
    });
  },

  sendMessage: async (text, executor) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const context = buildChatContext();
    const nextMessages = [...get().messages, toUserMessage(trimmed, context.userType)];

    set({
      messages: nextMessages,
      isTyping: true,
      mode: context.userType,
      history: [...get().history, trimmed],
    });

    await new Promise((resolve) => {
      window.setTimeout(resolve, 220);
    });

    try {
      const result = await generateChatReply(trimmed, executor);

      set({
        messages: [
          ...nextMessages,
          toAssistantMessage(result.reply, result.context.userType),
        ],
        isTyping: false,
        mode: result.context.userType,
        suggestions: result.reply.suggestions ?? result.context.suggestions,
        initializedFor: `${result.context.userType}:${result.context.username}:${result.context.route}`,
      });
    } catch (error) {
      console.error("Chat Error:", error);
      set({
        isTyping: false,
        messages: [
          ...nextMessages,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            text: "I encountered an error while processing your request. Please try again later.",
            createdAt: Date.now(),
            mode: context.userType,
          },
        ],
      });
    }
  },

  applyAssistantReply: (text) => {
    const context = buildChatContext();
    set((state) => ({
      messages: [
        ...state.messages,
        toAssistantMessage(
          {
            message: text,
            suggestions: context.suggestions,
          },
          context.userType
        ),
      ],
      suggestions: context.suggestions,
    }));
  },

  reset: () =>
    set({
      messages: [],
      isTyping: false,
      history: [],
      suggestions: [],
      initializedFor: null,
    }),
}));
