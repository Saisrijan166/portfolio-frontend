// src/components/desktop/widgets/RotatingValuesWidget.tsx

"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, PencilLine, TrendingUp } from "lucide-react";
import { useDeviceType } from "@/hooks";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { useDesktopUIStore } from "@/store/useDesktopUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { usePortfolio } from "@/context/PortfolioContext";
import { useWidgetAdminStore } from "@/store/useWidgetAdminStore";
import { useWindowManager } from "@/lib/windowManager";

type Props = {
  interval?: number;
};

export default function RotatingValuesWidget({
  interval = 10000,
}: Props) {
  const { isMobile } = useDeviceType();
  const [index, setIndex] = useState(0);
  const { theme } = useSystemTheme();
  const { wallpaper } = useSettingsStore();
  const { data, mode, loaded } = usePortfolio();
  const openWindow = useWindowManager((state) => state.open);
  const setActiveTab = useWidgetAdminStore((state) => state.setActiveTab);
  const isLightWP = wallpaper.isLight ?? false;

  const primary = data?.widgets?.bottomLeftPrimary ?? [];
  const secondary = data?.widgets?.bottomLeftSecondary ?? [];
  const hasContent = primary.length > 0 || secondary.length > 0;

  const rotatingSets = useMemo(() => {
    if (!hasContent && mode === "admin") {
      return [
        {
          title: "Add 1st section",
          points: ["Add widget content from Edit and tell about what you care about."],
        },
        {
          title: "Add 2nd section",
          points: ["Add widget content from Edit and tell about how you think."],
        },
      ];
    }

    return [
      {
        title: "I Care About",
        points: primary,
      },
      {
        title: "How I Think",
        points: secondary,
      },
    ].filter((set) => set.points.length > 0);
  }, [hasContent, mode, primary, secondary]);

  const total = rotatingSets.length;

  useEffect(() => {
    if (total <= 1) {
      return;
    }

    const id = setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, interval);

    return () => clearInterval(id);
  }, [interval, total]);

  useEffect(() => {
    setIndex(0);
  }, [total]);

  const pcZoomed = useDesktopUIStore((s) => s.pcZoomed);
  if (pcZoomed) return null;
  if (!loaded) return null;
  if (!hasContent && mode !== "admin") return null;

  const active = rotatingSets[index] ?? rotatingSets[0];
  const prev = () => setIndex((current) => (current - 1 + total) % total);
  const next = () => setIndex((current) => (current + 1) % total);

  return (
    <>
      <div
        className="relative pointer-events-auto"
        style={{
          width: isMobile ? 180 : 210,
          minHeight: isMobile ? 100 : 160,
        }}
      >
        {mode === "admin" && (
          <button
            type="button"
            data-tooltip="WIDGET_EDIT"
            onClick={() => {
              setActiveTab("bottom-left");
              openWindow("widgets");
            }}
            className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-full border border-[var(--os-border)] bg-[var(--os-bg)]/90 px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--os-text)]/85 transition hover:bg-[var(--os-bg)]/75 cursor-pointer"
          >
            <PencilLine size={12} />
            Edit
          </button>
        )}

        <div className={`relative overflow-hidden rounded-2xl pb-3 ${isLightWP ? "bg-[var(--os-text)]/30 " : "bg-[var(--os-bg)]/20"} backdrop-blur-xl border border-[var(--os-border)] shadow-lg`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active?.title}-${index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="p-3 lg:p-4"
            >
              <h3
                className={`font-semibold ${theme === "light" ? "text-[var(--os-bg)]/50" : "text-[var(--os-text)]/70"}`}
                style={{
                  fontSize: isMobile ? 12 : 14,
                  marginBottom: isMobile ? 3 : 6,
                }}
              >
                {active?.title}
              </h3>

              <div
                className="overflow-y-auto overscroll-contain"
                style={{
                  maxHeight: isMobile ? 46 : 63,
                }}
              >
                <ul className="space-y-0.5 pr-1">
                  {active?.points.map((point) => (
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

        {total > 1 && (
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
        )}
      </div>

    </>
  );
}
