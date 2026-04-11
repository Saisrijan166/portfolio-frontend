"use client";

import { useEffect, useMemo, useRef } from "react";
import { buildChatContext } from "@/features/chatSupport/chatContext";
import { executeChatAction } from "@/features/chatSupport/chatActions";
import { useChatStore } from "@/features/chatSupport/useChatStore";
import type { ChatAction } from "@/features/chatSupport/chatResponses";
import { useWindowManager } from "@/lib/windowManager";
import { usePortfolioPromptStore } from "@/store/usePortfolioModalStore";

export default function ChatMessages() {
  const containerRef = useRef<HTMLDivElement>(null);
  const messages = useChatStore((state) => state.messages);
  const isTyping = useChatStore((state) => state.isTyping);
  const applyAssistantReply = useChatStore((state) => state.applyAssistantReply);
  const open = useWindowManager((state) => state.open);
  const openPrompt = usePortfolioPromptStore((state) => state.openPrompt);

  const context = useMemo(() => buildChatContext(), [messages.length, isTyping]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const scrollNode = node.parentElement;
    if (!scrollNode) {
      return;
    }

    scrollNode.scrollTo({
      top: scrollNode.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  function handleActionClick(action: ChatAction) {
    const result = executeChatAction(action, context, {
      openApp: (appId) => open(appId),
      openLink: (href) => window.open(href, "_blank", "noopener,noreferrer"),
      openPrompt: () =>
        openPrompt({
          mode: "public",
          trigger: "app",
        }),
    });

    if (!result.ok && result.feedback?.message) {
      applyAssistantReply(result.feedback.message);
    }
  }

  return (
    <div ref={containerRef} className="space-y-3 text-sm">
      {messages.map((entry) => (
        <div
          key={entry.id}
          className={
            entry.role === "user"
              ? "ml-auto max-w-[88%] rounded-2xl px-3 py-2.5 bg-[var(--os-text)] text-[var(--os-bg)] shadow-sm"
              : "max-w-[92%] rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/80 px-3 py-3"
          }
        >
          {entry.role === "assistant" && (
            <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] opacity-55">
              <div className="h-2 w-2 rounded-full bg-blue-700 animate-pulse" />
            </div>
          )}

          <p className="leading-6 whitespace-pre-wrap">{entry.text}</p>

          {entry.bullets && entry.bullets.length > 0 && (
            <div className="mt-3 space-y-2">
              {entry.bullets.map((bullet, idx) => (
                <div key={idx} className="rounded-xl bg-[var(--os-bg)]/60 px-3 py-2 text-[12px] opacity-85">
                  {bullet}
                </div>
              ))}
            </div>
          )}

          {entry.actions && entry.actions.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {entry.actions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => handleActionClick(action)}
                  className="rounded-full border border-[var(--os-border)] bg-[var(--os-bg)] px-3 py-1.5 text-[11px] transition hover:bg-[var(--os-text)] hover:text-[var(--os-bg)] cursor-pointer"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}

      {isTyping && (
        <div className="max-w-[70%] rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/70 px-3 py-3">
          <div className="mb-2 text-[11px] uppercase tracking-[0.18em] opacity-55">
            Thinking
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--os-text)]/55 [animation-delay:-0.2s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--os-text)]/55 [animation-delay:-0.1s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--os-text)]/55" />
          </div>
        </div>
      )}
    </div>
  );
}
