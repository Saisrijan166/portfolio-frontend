"use client";

import { useDeferredValue, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import ChatMessages from "./ChatMessages";
import { useWindowManager } from "@/lib/windowManager";
import { useChatStore } from "@/features/chatSupport/useChatStore";
import { usePortfolioPromptStore } from "@/store/usePortfolioModalStore";

export default function ChatPopup({ onClose }: { onClose: () => void }) {
  const popupRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const deferredMessage = useDeferredValue(message);
  const initialize = useChatStore((state) => state.initialize);
  const sendMessage = useChatStore((state) => state.sendMessage);
  const suggestions = useChatStore((state) => state.suggestions);
  const mode = useChatStore((state) => state.mode);
  const isTyping = useChatStore((state) => state.isTyping);
  const open = useWindowManager((state) => state.open);
  const openPrompt = usePortfolioPromptStore((state) => state.openPrompt);
  const pathname = usePathname();

  useEffect(() => {
    initialize();
  }, [initialize, pathname]);

  const canSend = deferredMessage.trim().length > 0 && !isTyping;

  async function handleSend(rawMessage: string) {
    const trimmed = rawMessage.trim();
    if (!trimmed) {
      return;
    }

    await sendMessage(trimmed, {
      openApp: (appId) => open(appId),
      openLink: (href) => window.open(href, "_blank", "noopener,noreferrer"),
      openPrompt: () =>
        openPrompt({
          mode: "public",
          trigger: "app",
        }),
    });
    setMessage("");
  }

  return (
    <div
      ref={popupRef}
      className="
        h-full w-full
        flex flex-col
        bg-[var(--os-bg)]
        text-[var(--os-text)]
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--os-border)]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm font-semibold opacity-90">
              Chat Assistant
            </span>
            <span className="text-[11px] opacity-60">
              {mode === "admin" ? "Dashboard Assistant" : "Portfolio Guide"}
            </span>
        </div>

        <button
          onClick={onClose}
          data-tooltip="CLOSE_POP_UP"
          className="
            text-xs px-2 py-1 rounded-md
            hover:bg-[var(--os-hover)]
            transition
            cursor-pointer
          "
        >
          Close
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 no-scrollbar">
        <ChatMessages />
      </div>

      {/* Input */}
      <div className="border-t border-[var(--os-border)] px-3 py-5">
        {suggestions.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  void handleSend(suggestion);
                }}
                className="rounded-full border border-[var(--os-border)] px-3 py-1.5 text-[11px] opacity-80 transition hover:bg-[var(--os-hover)] cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSend(message);
          }}
          className="flex items-center gap-3"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="
              flex-1
              rounded-lg px-3 py-2 text-sm
              bg-[var(--os-hover)]/70
              outline-none
              focus:ring-1 focus:ring-[var(--os-border)]
            "
          />

          <button
            type="submit"
            disabled={!canSend}
            className="
              px-3 py-2 rounded-lg
              bg-[var(--os-text)]
              text-[var(--os-bg)]
              text-sm
              hover:opacity-50
              disabled:opacity-40
              transition
              cursor-pointer
            "
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
