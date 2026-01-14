"use client";

import { useState, useEffect, lazy, memo } from "react";
import { useDeviceType } from "@/hooks";
import Image from "next/image";

const ThemeSidebar = lazy(() => import("./popups/ThemeSidebar"));
const ChatPopup = lazy(() => import("./popups/ChatPopup"));

const MemoThemeSidebar = memo(ThemeSidebar);
const MemoChatPopup = memo(ChatPopup);

export default function DesktopQuickActions() {
  const { isMobile } = useDeviceType();

  const [showTheme, setShowTheme] = useState(false);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    Promise.all([
      import("./popups/ThemeSidebar"),
      import("./popups/ChatPopup"),
    ]);
  }, []);

  return (
    <>
      {/* RIGHT EDGE TOGGLE (Desktop only) */}
      {!isMobile && (
        <button
          onClick={() => setShowTheme(true)}
          className="
          fixed top-2/3 right-0 z-30
          -translate-y-1/2
          px-1 py-6
          rounded-l-2xl
          bg-[color:var(--os-bg,#ffffff)]
          border-l-3 border-[var(--os-border)]
          border-r-0
          border-t-1
          border-b-1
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
            src="/themes.png"
            alt="Theme"
            width={35}
            height={40}
            className="object-contain"
          />

        </button>
      )}

      {/* CHAT (unchanged floating button) */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setShowChat(v => !v)}
          className="
            w-12 h-12 rounded-full
            bg-[var(--os-dock-bg)] backdrop-blur-md
            border border-[var(--os-border)]
            text-[var(--os-text)]
            hover:bg-[var(--os-hover)] transition
          "
        >
          💬
        </button>
      </div>

      {/* THEME SIDEBAR */}
      <MemoThemeSidebar
        open={showTheme}
        onClose={() => setShowTheme(false)}
      />

      {/* CHAT POPUP */}
      {showChat && <MemoChatPopup onClose={() => setShowChat(false)} />}
    </>
  );
}
