// src/components/desktop/widgets/RotatingValuesWidget.tsx

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react";
import { useDeviceType } from "@/hooks";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { useDesktopUIStore } from "@/store/useDesktopUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";

const ROTATING_SETS = [
    {
        title: "I Care About",
        points: [
            "Performance",
            "Accessibility",
            "Architecture"
        ],
    },
    {
        title: "How I Think",
        points: [
            "Systems over shortcuts",
            "Clarity beats cleverness",
            "Build once, scale forever",
        ],
    },
];

type Props = {
    interval?: number;
};

export default function RotatingValuesWidget({
    interval = 10000,
}: Props) {
    const { isMobile } = useDeviceType();
    const [index, setIndex] = useState(0);
    const total = ROTATING_SETS.length;
    const { theme } = useSystemTheme();
    const { wallpaper } = useSettingsStore();
    const isLightWP = wallpaper.isLight ?? false;

    useEffect(() => {
        const id = setInterval(() => {
            setIndex((i) => (i + 1) % total);
        }, interval);

        return () => clearInterval(id);
    }, [interval, total]);

    const prev = () => setIndex((i) => (i - 1 + total) % total);
    const next = () => setIndex((i) => (i + 1) % total);

    const active = ROTATING_SETS[index];

    const pcZoomed = useDesktopUIStore((s) => s.pcZoomed);
    if (pcZoomed) return null;

    return (
        <div
            className="relative pointer-events-auto"
            style={{
                width: isMobile ? 180 : 210,
                minHeight: isMobile ? 100 : 160,
            }}
        >
            {/* Card */}
            <div className={`relative overflow-hidden rounded-2xl pb-3 ${isLightWP ? "bg-[var(--os-text)]/30 " : "bg-[var(--os-bg)]/20"} backdrop-blur-xl border border-[var(--os-border)] shadow-lg`}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="p-3 lg:p-4"
                    >
                        {/* Title */}
                        <h3
                            className={`font-semibold ${theme === "light" ? "text-[var(--os-bg)]/50" : "text-[var(--os-text)]/70"}`}
                            style={{
                                fontSize: isMobile ? 12 : 14,
                                marginBottom: isMobile ? 3 : 6,
                            }}
                        >
                            {active.title}
                        </h3>

                        <div
                            className="overflow-y-auto overscroll-contain"
                            style={{
                                maxHeight: isMobile ? 46 : 63,
                            }}
                        >
                            {/* Points */}
                            <ul className="space-y-0.5 pr-1">
                                {active.points.map((point) => (
                                    <li
                                        key={point}
                                        className={`flex items-center gap-2 ${theme === "light" ? "text-[var(--os-bg)]/50" : "text-[var(--os-text)]/50"}`}
                                        style={{
                                            fontSize: isMobile ? 11 : 13,
                                        }}
                                    >
                                        <TrendingUp
                                            size={isMobile ? 11 : 13}
                                            className={`${theme === "light" ? "text-[var(--os-bg)]" : "text-[var(--os-text)]"} shrink-0 opacity-60`}
                                        />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Arrows */}
            <div className="absolute -mb-6 lg:mb-0 bottom-13 left-0 right-0 flex justify-center ">
                <button
                    onClick={prev}
                    className={`absolute p-1 rounded-full left-1 lg:left-2.5 hover:bg-[var(--os-text)]/20 transition ${theme === "light" ? "text-[var(--os-bg)]" : "text-[var(--os-text)]"}`}
                >
                    <ChevronLeft size={14} />
                </button>
                <button
                    onClick={next}
                    className={`absolute p-1 rounded-full right-1 lg:right-2.5 hover:bg-[var(--os-text)]/20 transition ${theme === "light" ? "text-[var(--os-bg)]" : "text-[var(--os-text)]"}`}
                >
                    <ChevronRight size={14} />
                </button>
            </div>
        </div>
    );
}
