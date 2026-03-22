"use client";

import { useEffect, useState } from "react";
import { PencilLine } from "lucide-react";
import { useDesktopUIStore } from "@/store/useDesktopUIStore";
import { usePortfolio } from "@/context/PortfolioContext";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useWidgetAdminStore } from "@/store/useWidgetAdminStore";
import { useWindowManager } from "@/lib/windowManager";

export default function PersonalStatusWidget() {
  const pcZoomed = useDesktopUIStore((s) => s.pcZoomed);
  const { data, mode, loaded } = usePortfolio();
  const { wallpaper } = useSettingsStore();
  const [index, setIndex] = useState(0);
  const openWindow = useWindowManager((state) => state.open);
  const setActiveTab = useWidgetAdminStore((state) => state.setActiveTab);
  const isLightWP = wallpaper.isLight ?? false;
  const items = data?.widgets?.topRight ?? [];
  const hasContent = items.length > 0;

  useEffect(() => {
    if (items.length <= 1) {
      return;
    }

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 4000);

    return () => window.clearInterval(id);
  }, [items]);

  if (pcZoomed) {
    return null;
  }

  if (!loaded) {
    return null;
  }

  if (!hasContent && mode !== "admin") {
    return null;
  }

  const currentLabel = items[index] ?? "Add your status";

  return (
    <>
      <div className="pointer-events-auto select-none relative">
        {mode === "admin" && (
          <button
            type="button"
            data-tooltip="WIDGET_EDIT"
            onClick={() => {
              setActiveTab("top-right");
              openWindow("widgets");
            }}
            className={`absolute top-9 right-0 z-20 flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.14em] transition ${isLightWP
              ? "border-emerald-500/25 bg-white/35 text-emerald-700 hover:bg-white/55"
              : "border-emerald-400/28 bg-black/25 text-emerald-200 hover:bg-black/40"
              }`}
          >
            <PencilLine size={12} />
            Edit
          </button>
        )}

        <span
          className="
            absolute inset-0
            rounded-full
            bg-emerald-400/30
            blur-xl
            animate-pulse
          "
        />

        <div
          className="
            relative
            flex items-center gap-2
            px-2 lg:px-4 py-1 lg:py-1.5
            rounded-full
            backdrop-blur-lg
            bg-black/30
            border border-emerald-400/40
            shadow-[0_0_20px_rgba(52,211,153,0.25)]
          "
        >
          <span className="relative flex h-1.5 w-1.5 lg:h-2.5 lg:w-2.5 items-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-90 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 lg:h-2 lg:w-2 rounded-full bg-emerald-400" />
          </span>

          <span
            className="
              text-[10px] lg:text-[12px]
              font-semibold
              tracking-wide
              text-emerald-300
            "
          >
            {currentLabel}
          </span>
        </div>
      </div>
    </>
  );
}
