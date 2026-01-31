// src/components/desktop/widgets/SystemUpdateWidget.tsx

"use client";

// import { useSettingsStore } from "@/store/useSettingsStore";
import { useSystemTheme } from "@/context/SystemThemeContext";

export default function SystemUpdateWidget() {
  //   const { lastUpdatedAt } = useSettingsStore();
  const { theme } = useSystemTheme();

  //   if (!lastUpdatedAt) return null;

  return (
    <div
      className=
      {`pointer-events-auto
        select-none
        text-[11px]
        px-2 py-1.5
        rounded-lg
        ${theme === "light" ? "text-[var(--os-bg)]" : "text-[var(--os-text)]"}
      `}
    >
      {/* <div className="flex items-center gap-2"> */}
      {/* <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" /> */}
      <span>Last Updated: null</span>
      {/* </div> */}
    </div>
  );
}
