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
      <div className="flex items-center justify-between px-5 py-2 border-b border-[var(--os-border)] bg-[var(--os-border)]/40">
        <button
          onClick={onClose}
          data-tooltip="CLOSE_POP_UP"
          className="text-xs px-2 py-1 rounded-md hover:bg-[var(--os-hover)] bg-[var(--os-hover)]/50 transition cursor-pointer"
        >
          Close
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6  no-scrollbar">
        <WallpaperSection showInfo={false} />
      </div>
    </div>
  );
}
