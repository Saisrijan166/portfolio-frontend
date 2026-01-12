"use client";

import { useSystemTheme } from "@/context/SystemThemeContext";
import { THEMES, SystemTheme } from "@/lib/themes";
import { useOutsideClick } from "@/hooks";

import { useRef } from "react";

export default function ThemePopup({ onClose }: { onClose: () => void }) {
    const { theme, setTheme } = useSystemTheme();
    const popupRef = useRef<HTMLDivElement>(null);
    useOutsideClick(popupRef, onClose);

    const themeList: SystemTheme[] = [
        // Light
        "light",
        "softBlue",
        "Mint",
        "Lavender",
        "Peach",

        // Dark
        "dark",

        // Color
        "blue",
        "purple",
        "emerald",
        "rose",
        "amber",
        "sunset",

        // Special
        "cyber",
        "matrix"
    ];

    return (
        <div
            ref={popupRef}
            className="absolute bottom-16 right-0 w-72 rounded-xl
                 bg-[var(--os-bg)] text-[var(--os-text)]
                 border border-[var(--os-border)]
                 backdrop-blur-xl p-4 shadow-xl"
        >
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium opacity-80">Theme</span>
                <button onClick={onClose} className="opacity-60 hover:opacity-100">
                    ✕
                </button>
            </div>

            {/* Theme Grid */}
            <div className="grid grid-cols-3 gap-2">
                {themeList.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={`
                            flex items-center gap-2 px-2 py-2 rounded-lg
                            border transition
                            hover:bg-[var(--os-hover)]
                            ${theme === t
                                              ? "border-[var(--os-text)]"
                                              : "border-transparent"
                                          }
                          `}
                    >
                        {/* Color Preview */}
                        <div
                            className="w-4 h-4 rounded-full shrink-0"
                            style={{ background: THEMES[t]["--os-text"] }}
                        />

                        {/* Label */}
                        <span className="text-xs capitalize truncate">
                            {t.replace(/([A-Z])/g, " $1")}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
