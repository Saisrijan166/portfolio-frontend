// src/components/settings/sections/appearance/ThemeSection.tsx
"use client";

import { useSystemTheme } from "@/context/SystemThemeContext";
import { THEMES, SystemTheme } from "@/lib/themes";
import { Check } from "lucide-react";
import { THEME_TOOLTIP } from "@/lib/tooltips";

const THEME_CATEGORIES: {
    label: string;
    themes: SystemTheme[];
}[] = [
        { label: "System", themes: ["light", "dark"] },
        { label: "Colorful", themes: ["Peach", "Mint", "Lavender", "softBlue"] },
        { label: "Dark", themes: ["blue", "rose", "sunset", "emerald", "amber", "purple"] },
        { label: "Terminal", themes: ["cyber", "matrix"] },
    ];

export default function ThemeSection() {
    const { theme, setTheme } = useSystemTheme();

    return (
        <section className="space-y-2 text-[var(--os-text)]">
            <h3 className="text-[13px] font-semibold uppercase tracking-wide text-[var(--os-text)]/80">
                Theme
            </h3>

            <div className="space-y-6">
                {THEME_CATEGORIES.map((category) => (
                    <div key={category.label}>
                        <div className="mb-2 text-xs text-[var(--os-text)]/70">
                            {category.label}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {category.themes.map((t) => {
                                const isActive = theme === t;

                                return (
                                    <button
                                        key={t}
                                        data-tooltip="THEME_ITEM"
                                        data-tooltip-title={THEME_TOOLTIP[t]}
                                        onClick={() => setTheme(t)}
                                        className={`
                                            group
                                            relative
                                            rounded-xl
                                            border
                                            p-3
                                            text-left
                                            text-[var(--os-text)]
                                            transition
                                            cursor-pointer
                                            ${isActive
                                                ? "border-orange-500 border-2"
                                                : "border-[var(--os-border)] hover:border-[var(--os-text)] border hover:bg-[var(--os-hover)]/40"
                                            }
                                            `}
                                    >
                                        {/* Preview */}
                                        <div
                                            className="h-14 rounded-lg mb-2 border"
                                            style={{
                                                background:
                                                    t === "dark"
                                                        ? "#2b2b2b"
                                                        : THEMES[t]["--os-border"],
                                                borderColor: THEMES[t]["--os-border"],
                                            }}
                                        />

                                        {/* Label */}
                                        <div className="text-xs capitalize truncate text-[var(--os-text)]">
                                            {t.replace(/([A-Z])/g, " $1")}
                                        </div>

                                        {/* Active */}
                                        {isActive && (
                                            <span className="absolute top-4 right-2">
                                                <Check
                                                    size={22}
                                                    strokeWidth={3}
                                                    className="absolute  right-2 text-orange-500"
                                                />
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
