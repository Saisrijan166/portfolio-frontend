"use client";

import { useState, useEffect, lazy, memo } from "react";
import { useDeviceType, useTooltip } from "@/hooks";
import Image from "next/image";

const ThemeSidebar = lazy(() => import("./popups/ThemeSidebar"));
const ChatSidebar = lazy(() => import("./popups/ChatSidebar"));

const MemoThemeSidebar = memo(ThemeSidebar);
const MemoChatSidebar = memo(ChatSidebar);

export default function DesktopQuickActions() {
  const { isMobile } = useDeviceType();

  const [showTheme, setShowTheme] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const { showTooltip, hideTooltip } = useTooltip();

  useEffect(() => {
    Promise.all([
      import("./popups/ThemeSidebar"),
      import("./popups/ChatSidebar"),
    ]);
  }, []);

  return (
    <>
      {/* RIGHT EDGE TOGGLE (Desktop only) */}
      {!isMobile && (
        <button
          onClick={() => setShowTheme(true)}
          onMouseEnter={(e) => {
            showTooltip({
              content: "Themes",
              mode: "mouse",
              mouseX: e.clientX,
              mouseY: e.clientY
            });
          }}
          onMouseMove={(e) => {
            showTooltip({
              content: "Themes",
              mode: "mouse",
              mouseX: e.clientX,
              mouseY: e.clientY
            });
          }}
          onMouseLeave={hideTooltip}
          className="
          group
          fixed top-4/6 right-0 z-30
          -translate-y-1/2
          px-0.5 py-4
          rounded-l-2xl
          bg-[color:var(--os-bg,#ffffff)]
          border-l-3 border-[var(--os-border)]
          border-r-0
          border-t
          border-b
          backdrop-blur-lg
          text-[var(--os-text)]
          shadow-lg
          hover:bg-[color:color-mix(in_srgb,var(--os-bg,#ffffff)_90%,var(--os-text,#000000))]
          hover:px-3
          hover:py-8
          transition-all
        "
        >
          <Image
            src="/icons/themes_icon.png"
            alt="Theme"
            width={35}
            height={40}
            className="
            object-contain
            transition-transform duration-300 ease-out
            group-hover:scale-160
            group-hover:rotate-89
            will-change-transform
          "
          />

        </button>
      )}

      {!isMobile && (
        <button
          onClick={() => setShowChat(v => !v)}
          onMouseEnter={(e) => {
            showTooltip({
              content: "Chat",
              mode: "mouse",
              mouseX: e.clientX,
              mouseY: e.clientY
            });
          }}
          onMouseMove={(e) => {
            showTooltip({
              content: "Chat",
              mode: "mouse",
              mouseX: e.clientX,
              mouseY: e.clientY
            });
          }}
          onMouseLeave={hideTooltip}
          className="
          group
          fixed top-5/6 right-0 z-30
          -translate-y-1/2
          px-0.5 py-6
          rounded-l-2xl
          bg-[color:var(--os-bg,#ffffff)]
          border-l-3 border-[var(--os-border)]
          border-r-0
          border-t
          border-b
          backdrop-blur-lg
          text-[var(--os-text)]
          shadow-lg
          hover:bg-[color:color-mix(in_srgb,var(--os-bg,#ffffff)_90%,var(--os-text,#000000))]
          hover:px-3
          hover:py-10
          transition-all
        "
        >
          <Image
            src="/icons/chat_icon.png"
            alt="Chat"
            width={35}
            height={40}
            className="
            object-contain
            transition-transform duration-300 ease-out
            group-hover:scale-170
            group-hover:rotate-75
            will-change-transform
          "
          />

        </button>
      )}

      {/* THEME SIDEBAR */}
      <MemoThemeSidebar
        open={showTheme}
        onClose={() => setShowTheme(false)}
      />

      {/* CHAT SIDEBAR */}
      <MemoChatSidebar
        open={showChat}
        onClose={() => setShowChat(false)}
      />
    </>
  );
}
