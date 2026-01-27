// src/components/desktop/popups/WallpaperPopup.tsx

"use client";

import { useRef } from "react";
import { useOutsideClick } from "@/hooks";
import WallpaperSection from "@/components/settings/sections/appearance/WallpaperSection";

export default function WallpaperPopup({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClick(ref, onClose);

  return (
    <div
      ref={ref}
      className="h-full w-full flex flex-col text-[var(--os-text)] bg-[var(--os-bg)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--os-border)]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500" />
          <span className="text-sm font-semibold opacity-90">
            Wallpapers
          </span>
        </div>

        <button
          onClick={onClose}
          data-tooltip="CLOSE"
          className="text-xs px-2 py-1 rounded-md hover:bg-[var(--os-hover)] transition"
        >
          Close
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <WallpaperSection />
      </div>
    </div>
  );
}
