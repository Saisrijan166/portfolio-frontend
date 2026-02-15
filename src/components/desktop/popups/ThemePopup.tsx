"use client";

import { useSystemTheme } from "@/context/SystemThemeContext";
import { THEMES, SystemTheme } from "@/lib/themes";
import { useOutsideClick } from "@/hooks";
import { THEME_TOOLTIP } from "@/lib/tooltips";

import { useRef } from "react";

export default function ThemePopup({ onClose }: { onClose: () => void }) {
    const { theme, setTheme } = useSystemTheme();
    const popupRef = useRef<HTMLDivElement>(null);
    useOutsideClick(popupRef, onClose);

    const THEME_CATEGORIES: {
        label: string;
        themes: SystemTheme[];
    }[] =
        [
            {
                label: "System",
                themes: ["light", "dark"],
            },
            {
                label: "Colorful",
                themes: ["Peach", "Mint", "Lavender", "softBlue"],
            },
            {
                label: "Dark",
                themes: ["blue", "rose", "sunset", "emerald", "amber", "purple"],
            },
            {
                label: "Terminal",
                themes: ["cyber", "matrix"],
            },
        ];

    return (
        <div
            ref={popupRef}
            className="
            h-full w-full
            flex flex-col
            text-[var(--os-text)]
            bg-[var(--os-bg)]
          "
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--os-border)]">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm font-semibold opacity-90">
                        Themes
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

            {/* Theme Categories */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 lg:space-y-8 no-scrollbar">
                {THEME_CATEGORIES.map((category) => (
                    <div key={category.label}>
                        {/* Category Title */}
                        <div className="mb-2 text-[11px] uppercase tracking-wide opacity-60">
                            {category.label}
                        </div>

                        {/* Theme Buttons */}
                        <div className="grid grid-cols-3 gap-2">
                            {category.themes.map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setTheme(t)}
                                    data-tooltip="THEME_ITEM"
                                    data-tooltip-title={THEME_TOOLTIP[t]}
                                    className={`
                                        flex items-center gap-2 pl-1.5 py-2 pr-0.5 rounded-lg
                                        border transition
                                        hover:bg-[var(--os-hover)]
                                        ${theme === t
                                            ? "border-[var(--os-text)]"
                                            : "border-transparent"
                                        }
                                        cursor-pointer
                                    `}
                                >
                                    {/* Color Preview */}
                                    <div
                                        className="w-4 h-4 rounded-full shrink-0 border"
                                        style={{ background: t === "dark" ? "#5d5d5d" : THEMES[t]["--os-border"], borderColor: THEMES[t]["--os-border"] }}
                                    />

                                    {/* Label */}
                                    <span className="text-xs capitalize truncate">
                                        {t.replace(/([A-Z])/g, " $1")}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
