// src/components/desktop/DesktopQuickActions.tsx

"use client";

import { useState, useEffect, lazy, memo } from "react";
import { useDeviceType } from "@/hooks";
import Image from "next/image";
import { useWindowManager } from "@/lib/windowManager";
import { resolveAssetUrl } from "@/lib/publicUrls";

const ThemeSidebar = lazy(() => import("./popups/ThemeSidebar"));
const ChatSidebar = lazy(() => import("./popups/ChatSidebar"));
const WallpaperSidebar = lazy(() => import("./popups/WallpaperSidebar"));

const MemoThemeSidebar = memo(ThemeSidebar);
const MemoChatSidebar = memo(ChatSidebar);
const MemoWallpaperSidebar = memo(WallpaperSidebar);

export default function DesktopQuickActions() {
  const { isMobile } = useDeviceType();

  const [showTheme, setShowTheme] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showWallpaper, setShowWallpaper] = useState(false);

  useEffect(() => {
    Promise.all([
      import("./popups/ThemeSidebar"),
      import("./popups/ChatSidebar"),
      import("./popups/WallpaperSidebar"),
    ]);
  }, []);

  const activeWindows = useWindowManager(
    (state) => {
      let count = 0;
      for (const key in state.windows) {
        if (!state.windows[key].minimized) count++;
      }
      return count;
    }
  );

  if (isMobile && activeWindows > 0) return null;

  return (
    <>
      {/* WALLPAPER */}
      {(
        <button
          onClick={() => setShowWallpaper(v => !v)}
          data-tooltip="WALLPAPER"
          data-spotlight-id="wallpaper-action"
          className="group fixed top-[58%] 
            right-0 z-50 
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
            cursor-pointer"
        >
          <Image
            src={resolveAssetUrl("/icons/wallpaper_icon.png")}
            alt="Theme"
            width={isMobile ? 32 : 35}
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

      {/* RIGHT EDGE TOGGLE (Desktop only) */}
      {(
        <button
          onClick={() => setShowTheme(true)}
          data-tooltip="THEMES"
          data-spotlight-id="theme-action"
          className="top-[70%]
          group
          fixed  right-0 z-50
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
          cursor-pointer
        "
        >
          <Image
            src={resolveAssetUrl("/icons/themess_icon.png")}
            alt="Theme"
            width={isMobile ? 32 : 35}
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

      {(
        <button
          onClick={() => setShowChat(v => !v)}
          data-tooltip="CHAT"
          data-spotlight-id="chat-action"
          className=" top-[82%]
          group
          fixed  right-0 z-50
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
          cursor-pointer
        "
        >
          <Image
            src={resolveAssetUrl("/icons/chat_icon.png")}
            alt="Chat"
            width={isMobile ? 32 : 35}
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

      <MemoWallpaperSidebar
        open={showWallpaper}
        onClose={() => setShowWallpaper(false)}
      />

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
