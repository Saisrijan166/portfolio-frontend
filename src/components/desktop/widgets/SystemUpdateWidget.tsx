// src/components/desktop/widgets/SystemUpdateWidget.tsx

"use client";

import { Clock3 } from "lucide-react";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { useSettingsStore } from "@/store/useSettingsStore";
import { usePortfolio } from "@/context/PortfolioContext";
import { formatPortfolioTimestamp } from "@/lib/portfolioDates";

export default function SystemUpdateWidget() {
  const { theme } = useSystemTheme();
  const { wallpaper } = useSettingsStore();
  const { data, mode, loaded } = usePortfolio();
  const isLightWP = wallpaper.isLight ?? false;
  const formatted = formatPortfolioTimestamp(data?.lastUpdated);

  if (!loaded) {
    return null;
  }

  if (!formatted && mode !== "admin") {
    return null;
  }

  return (
    <div
      className=
      {`pointer-events-auto
        select-none
        text-[11px]
        px-2 py-1.5
        rounded-lg
        ${isLightWP ? ((theme === "light" ? "text-[var(--os-text)]" : "text-[var(--os-text)]")) : (theme === "light" ? "text-[var(--os-bg)]" : "text-[var(--os-text)]")}
      `}
    >
      <div className="flex items-center gap-1" data-tooltip="WIDGET_LAST_UPDATED">
        <Clock3 size={12} className="mt-0.5" />
        <span className="text-xs font-medium">
          Last Updated: {formatted ?? "No updates yet"}
        </span>
      </div>
    </div>
  );
}
