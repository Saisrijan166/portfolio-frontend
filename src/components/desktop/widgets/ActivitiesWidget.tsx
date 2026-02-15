// src/components/desktop/widgets/ActivitiesWidget.tsx

"use client";

import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useWindowManager } from "@/lib/windowManager";
import { useDeviceType } from "@/hooks";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { useDesktopUIStore } from "@/store/useDesktopUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function ActivitiesWidget() {
    const { isMobile } = useDeviceType();
    const toggleActivities = useActivitiesStore(s => s.toggleActivities);
    const runningCount = useWindowManager(
        s => Object.values(s.windows).length
    );
    const { theme } = useSystemTheme();
    const { wallpaper } = useSettingsStore();
    const isLightWP = wallpaper.isLight ?? false;

    const pcZoomed = useDesktopUIStore((s) => s.pcZoomed);

    if (pcZoomed) return null;

    return (
        <div className="relative pointer-events-auto">
            <button
                onClick={toggleActivities}
                data-tooltip="ACTIVITIES"
                className={`font-bold 
                        ${theme === "light"
                        ? "text-[var(--os-bg)]/50 hover:bg-[var(--os-bg)]/30"
                        : "text-[var(--os-text)]/70 hover:bg-[var(--os-hover)]/80 "}
                        ${isLightWP ? "bg-[var(--os-text)]/30 " : "bg-[var(--os-bg)]/20 "}
                        backdrop-blur-xl
                        border border-[var(--os-border)]
                        shadow-lg
                        px-4 py-3
                        rounded-2xl
                        tracking-wider
                        transition
                        cursor-pointer
            `}
                style={{
                    fontSize: isMobile ? 12 : 20,
                    width: isMobile ? 60 : 90,
                }}
            >
                {runningCount || "0"}
            </button>

        </div>
    );
}
