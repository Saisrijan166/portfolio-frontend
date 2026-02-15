"use client";

import { useRef, useState } from "react";
import { useOutsideClick } from "@/hooks";
import ChatMessages from "./ChatMessages";

export default function ChatPopup({ onClose }: { onClose: () => void }) {
  const popupRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");

  useOutsideClick(popupRef, onClose);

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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("");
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
            className="
              px-3 py-2 rounded-lg
              bg-[var(--os-text)]
              text-[var(--os-bg)]
              text-sm
              hover:opacity-50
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
