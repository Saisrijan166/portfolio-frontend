"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Brush, FileUser, FolderKanban, LayoutGrid, Sparkles, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useCallback } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useWindowManager } from "@/lib/windowManager";
import { useAuthStore } from "@/store/useAuthStore";
import { usePortfolioPromptStore } from "@/store/usePortfolioModalStore";
import { buildPortfolioPageUrl } from "@/lib/publicUrls";
import { getAdminPromptContent, getPublicPromptContent } from "@/data/portfolioModalContent";
import { getAdminPromptInsights } from "@/lib/portfolioModal";
import ModalRoot from "@/components/system/modal/ModalRoot";
import { useBodyScrollLock } from "@/components/system/modal/useBodyScrollLock";
import { useDeviceType } from "@/hooks";
import { TOPBAR_HEIGHT, DOCK_WIDTH, M_TOPBAR_HEIGHT, M_DOCK_HEIGHT } from "@/lib/constants";

const accentStyles = {
  sky: "from-sky-400/30 via-sky-300/10 to-transparent",
  amber: "from-amber-400/30 via-amber-300/10 to-transparent",
  emerald: "from-emerald-400/30 via-emerald-300/10 to-transparent",
};

export default function PortfolioPromptModal() {
  const router = useRouter();
  const { activePrompt, closePrompt } = usePortfolioPromptStore();
  const { mode, username, data } = usePortfolio();
  const authUser = useAuthStore((state) => state.user);
  const openWindow = useWindowManager((state) => state.open);
  const { isMobile } = useDeviceType();

  const handleClose = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("portfolio_prompt_closed", "true");
    }
    closePrompt();
  }, [closePrompt]);

  const adminInsights = useMemo(() => getAdminPromptInsights(data), [data]);
  const publicContent = useMemo(() => getPublicPromptContent(), []);
  const adminContent = useMemo(() => getAdminPromptContent(adminInsights), [adminInsights]);

  const handlePublicPrimary = () => {
    handleClose();

    window.open("/register", "_blank", "noopener,noreferrer");
  };

  const handlePublicSecondary = () => {
    handleClose();

    window.open("/login", "_blank", "noopener,noreferrer");
  };

  const handleAdminPrimary = () => {
    handleClose();
    openWindow(adminInsights.primaryAppId);
  };

  const handleAdminSecondary = () => {
    handleClose();

    if (!username) {
      return;
    }

    window.open(buildPortfolioPageUrl(username), "_blank", "noopener,noreferrer");
  };

  const isOpen = Boolean(activePrompt && activePrompt.mode === mode);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleClose, isOpen]);

  const desktopInset = {
    top: isMobile ? M_TOPBAR_HEIGHT : TOPBAR_HEIGHT,
    left: isMobile ? 0 : DOCK_WIDTH,
    right: 0,
    bottom: isMobile ? M_DOCK_HEIGHT : 0,
  };

  return (
    <ModalRoot>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Layer 1: Full-screen invisible click blocker */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[1400]"
              aria-hidden="true"
            />

            {/* Layer 2: Desktop-area-only overlay with effects + modal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed z-[1401] isolate"
              style={{
                top: desktopInset.top,
                left: desktopInset.left,
                right: desktopInset.right,
                bottom: desktopInset.bottom,
              }}
              aria-modal="true"
              role="dialog"
            >
              {/* Blurred backdrop inside desktop area */}
              <motion.button
                type="button"
                aria-label="Close modal"
                className="absolute inset-0 block h-full w-full cursor-default bg-black/50 backdrop-blur-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              {/* Creative background effects — desktop area only */}
              <motion.div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >

                {/* Directional focus lines — left side */}
                <motion.div
                  className="absolute left-0 top-1/3 h-[2px] w-1/4 bg-gradient-to-r from-sky-400/70 to-transparent"
                  animate={{ opacity: [0, 1, 0], scaleX: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "left" }}
                />
                <motion.div
                  className="absolute left-0 top-1/2 h-[2px] w-[30%] -translate-y-1/2 bg-gradient-to-r from-violet-400/60 to-transparent"
                  animate={{ opacity: [0, 1, 0], scaleX: [0.4, 1, 0.4] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  style={{ transformOrigin: "left" }}
                />
                <motion.div
                  className="absolute left-0 top-2/3 h-[2px] w-1/5 bg-gradient-to-r from-emerald-400/55 to-transparent"
                  animate={{ opacity: [0, 1, 0], scaleX: [0.6, 1, 0.6] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                  style={{ transformOrigin: "left" }}
                />

                {/* Directional focus lines — right side */}
                <motion.div
                  className="absolute right-0 top-1/3 h-[2px] w-1/4 bg-gradient-to-l from-amber-400/70 to-transparent"
                  animate={{ opacity: [0, 1, 0], scaleX: [0.5, 1, 0.5] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  style={{ transformOrigin: "right" }}
                />
                <motion.div
                  className="absolute right-0 top-1/2 h-[2px] w-[30%] -translate-y-1/2 bg-gradient-to-l from-sky-300/55 to-transparent"
                  animate={{ opacity: [0, 1, 0], scaleX: [0.4, 1, 0.4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  style={{ transformOrigin: "right" }}
                />
                <motion.div
                  className="absolute right-0 top-2/3 h-[2px] w-1/5 bg-gradient-to-l from-rose-400/50 to-transparent"
                  animate={{ opacity: [0, 1, 0], scaleX: [0.6, 1, 0.6] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  style={{ transformOrigin: "right" }}
                />

                {/* Top / bottom focus lines */}
                <motion.div
                  className="absolute left-1/2 top-0 h-1/4 w-[100%] -translate-x-1/2 bg-gradient-to-b from-emerald-400/60 to-transparent"
                  animate={{ opacity: [0, 0.7, 0], scaleY: [0.5, 1, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  style={{ transformOrigin: "top" }}
                />
                <motion.div
                  className="absolute bottom-0 left-1/2 h-1/4 w-[100%] -translate-x-1/2 bg-gradient-to-t from-violet-400/60 to-transparent"
                  animate={{ opacity: [0, 0.7, 0], scaleY: [0.5, 1, 0.5] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  style={{ transformOrigin: "bottom" }}
                />
              </motion.div>

              {/* Modal card centered in desktop area */}
              <div className="relative z-[1] flex h-full items-center justify-center overflow-y-auto p-3 sm:p-6">
                <motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.2, 0.9, 0.2, 1] }}
                  onClick={(event) => event.stopPropagation()}
                  className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-[1.7rem] border border-white/12 bg-[var(--os-bg)]/92 text-[var(--os-text)] shadow-[0_32px_120px_rgba(0,0,0,0.55)] max-h-[min(920px,calc(100%-24px))]"
                >
                  {/* Modal border glow effects */}
                  <div className="pointer-events-none absolute -inset-[3px] z-0">
                    {/* Rotating conic border glow — visible outer rim */}
                    <motion.div
                      className="absolute inset-0 rounded-[calc(2rem+3px)]"
                      style={{
                        background: "conic-gradient(from 220deg at 50% 50%, rgba(255,255,255,0.03), rgba(56,189,248,0.5), rgba(251,191,36,0.45), rgba(16,185,129,0.45), rgba(139,92,246,0.4), rgba(255,255,255,0.03))",
                      }}
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    />
                    {/* Outer glow shadow layer */}
                    <motion.div
                      className="absolute inset-0 rounded-[calc(2rem+3px)] blur-[6px]"
                      style={{
                        background: "conic-gradient(from 220deg at 50% 50%, transparent, rgba(56,189,248,0.3), rgba(251,191,36,0.25), rgba(16,185,129,0.25), rgba(139,92,246,0.2), transparent)",
                      }}
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    />
                    {/* Inner fill to mask the gradient inside the card */}
                    <div className="absolute inset-[3px] rounded-[2rem] bg-[var(--os-bg)]/92" />
                  </div>

                  {/* Scanning light line */}
                  {/* <div className="pointer-events-none absolute inset-0 z-[1]">
                    <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_24%)]" />
                    <motion.div
                      className="absolute left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-[var(--os-text)]/50 to-transparent blur-[1px]"
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div> */}

                  {/* Modal interior */}
                  <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
                    {/* Header */}
                    <div className="flex shrink-0 items-center justify-between border-b border-[var(--os-border)] bg-[var(--os-hover)]/22 px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/35">
                          <Sparkles size={18} />
                          <motion.div
                            className="absolute inset-0 rounded-2xl border border-sky-400/40"
                            animate={{ opacity: [0, 0.6, 0], scale: [1, 1.15, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </div>
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--os-text)]/55">
                            {mode === "admin" ? adminContent.badge : publicContent.badge}
                          </div>
                          <div className="text-sm text-[var(--os-text)]/72">
                            {mode === "admin"
                              ? activePrompt?.trigger === "app"
                                ? adminContent.triggerLabels.app
                                : adminContent.triggerLabels.time
                              : activePrompt?.trigger === "app"
                                ? publicContent.triggerLabels.app
                                : publicContent.triggerLabels.time}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={handleClose}
                          data-tooltip="MODAL_CLOSE"
                          className="cursor-pointer rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/18 p-2 transition hover:bg-red-500/70 hover:text-white"
                          aria-label="Close modal"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>

                    {mode === "admin" ? (
                      <>
                        <div className="relative min-h-0 flex-1 overflow-y-auto no-scrollbar overscroll-contain p-5 sm:p-6">
                          <div className="grid gap-5 lg:grid-cols-[1.18fr_0.82fr]">
                            <section className="space-y-5">
                              <div>
                                <h2 className="max-w-3xl text-2xl font-semibold leading-tight sm:text-[1.7rem] tracking-wide uppercase">
                                  {adminContent.title}
                                </h2>
                                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--os-text)]/72 sm:text-[15px]">
                                  {adminContent.description}
                                </p>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[var(--os-hover)]/18 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">🎯</span>
                                  {adminContent.purpose.title}
                                </div>
                                <div className="mt-4 grid gap-3">
                                  {adminContent.purpose.items.map((item) => (
                                    <div key={item} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/56 px-4 py-3 text-sm leading-6 text-[var(--os-text)]/76">
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[var(--os-hover)]/18 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">🤖</span>
                                  {adminContent.aiFeatures.title}
                                </div>
                                <div className="mt-4 grid gap-3">
                                  {adminContent.aiFeatures.items.map((item) => (
                                    <div key={item} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/56 px-4 py-3 text-sm leading-6 text-[var(--os-text)]/76">
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[var(--os-bg)]/60 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">🚀</span>
                                  {adminContent.recommendationTitle}
                                </div>
                                {adminContent.suggestions.length > 0 && (
                                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                                    {adminContent.suggestions.map((suggestion) => {
                                      const Icon =
                                        suggestion.appId === "projects"
                                          ? FolderKanban
                                          : suggestion.appId === "experience"
                                            ? BriefcaseBusiness
                                            : suggestion.appId === "widgets"
                                              ? LayoutGrid
                                              : FileUser;

                                      return (
                                        <div key={suggestion.appId} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/16 p-4 transition hover:bg-[var(--os-hover)]/26">
                                          <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--os-hover)]/38">
                                              <Icon size={18} />
                                            </div>
                                            <div className="text-sm font-semibold">{suggestion.label}</div>
                                          </div>
                                          <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/72">
                                            {suggestion.description}
                                          </p>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                                {
                                  adminContent.suggestions.length === 0 && (
                                    <div className="mt-4 text-sm text-[var(--os-text)]/72">
                                      Review all the sections and complete the incomplete sections one by one.
                                    </div>
                                  )
                                }
                              </div>
                            </section>

                            <aside className="space-y-4">
                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-black/10 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">⚡</span>
                                  {adminContent.howItWorks.title}
                                </div>
                                <p className="mt-3 text-sm leading-7 text-[var(--os-text)]/72">
                                  {adminContent.howItWorks.description}
                                </p>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-black/10 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">⚡</span>
                                  {adminContent.whereToUse.title}
                                </div>
                                <p className="mt-3 text-sm leading-7 text-[var(--os-text)]/72">
                                  {adminContent.whereToUse.description1}
                                  <br />
                                  {adminContent.whereToUse.description2}
                                </p>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5">
                                <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-300">
                                  {adminContent.focusCard.label}
                                </div>
                                <div className="mt-3 text-4xl font-semibold">
                                  {Math.round(adminInsights.completionRatio * 100)}%
                                </div>
                                <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/72">
                                  {adminContent.focusCard.description}
                                </p>
                              </div>
                            </aside>
                          </div>
                        </div>

                        <div className="shrink-0 border-t border-[var(--os-border)] px-5 py-5 sm:px-6">
                          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <button
                              type="button"
                              onClick={handleAdminPrimary}
                              className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--os-text)] px-5 py-3 text-sm font-semibold text-[var(--os-bg)] transition hover:opacity-92"
                            >
                              {adminContent.ctas.primary}
                              <ArrowRight size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={handleAdminSecondary}
                              data-tooltip="MODAL_CTA_PREVIEW"
                              className="cursor-pointer inline-flex items-center justify-center rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/16 px-5 py-3 text-sm font-medium transition hover:bg-[var(--os-hover)]/30"
                            >
                              {adminContent.ctas.secondary}
                            </button>
                            <button
                              type="button"
                              onClick={handleClose}
                              className="cursor-pointer inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium text-[var(--os-text)]/68 transition hover:bg-[var(--os-hover)]/12 hover:text-[var(--os-text)]"
                            >
                              {adminContent.ctas.dismiss}
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="relative min-h-0 flex-1 overflow-y-auto no-scrollbar overscroll-contain p-5 sm:p-6">
                          <div className="grid gap-5 lg:grid-cols-[1.18fr_0.82fr]">
                            <section className="space-y-5">
                              <div>
                                <h2 className="max-w-3xl text-2xl font-semibold leading-tight sm:text-[1.7rem] uppercase">
                                  {publicContent.title}
                                </h2>
                                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--os-text)]/72 sm:text-[15px]">
                                  {publicContent.description}
                                </p>
                              </div>

                              <div className="border border-[var(--os-border)] p-4 rounded-2xl -mt-1">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">✨</span>
                                  {publicContent.howToCreate.title}
                                </div>
                                <div className="mt-2 flex flex-wrap items-center gap-y-2 gap-x-2">
                                  {publicContent.howToCreate.steps.map((step, index) => (
                                    <div key={step} className="flex items-center gap-2">
                                      <div className="rounded-xl border border-[var(--os-border)] bg-[var(--os-bg)]/56 px-2 py-1.5 text-[13px] font-medium leading-relaxed text-[var(--os-text)]/76">
                                        {step}
                                      </div>
                                      {index < publicContent.howToCreate.steps.length - 1 && (
                                        <ArrowRight size={14} className="text-[var(--os-text)]/30" />
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[var(--os-hover)]/18 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">💡</span>
                                  {publicContent.purpose.title}
                                </div>
                                <div className="mt-4 grid gap-3">
                                  {publicContent.purpose.items.map((item) => (
                                    <div key={item} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/56 px-4 py-3 text-sm leading-6 text-[var(--os-text)]/76">
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[var(--os-hover)]/18 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">🤖</span>
                                  {publicContent.aiFeatures.title}
                                </div>
                                <div className="mt-4 grid gap-3">
                                  {publicContent.aiFeatures.items.map((item) => (
                                    <div key={item} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/56 px-4 py-3 text-sm leading-6 text-[var(--os-text)]/76">
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[var(--os-bg)]/60 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">🎯</span>
                                  {publicContent.whereToUse.title}
                                </div>
                                <div className="mt-4 grid gap-3 md:grid-cols-3">
                                  {publicContent.whereToUse.cards.map((card) => {
                                    const Icon =
                                      card.title === "Developer portfolio"
                                        ? FolderKanban
                                        : card.title === "Designer showcase"
                                          ? Brush
                                          : FileUser;

                                    return (
                                      <div key={card.title} className="relative overflow-hidden rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/16 p-4 transition hover:bg-[var(--os-hover)]/26">
                                        <div className={`absolute inset-0 bg-gradient-to-br ${accentStyles[card.accent]} opacity-70`} />
                                        <div className="relative">
                                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--os-bg)]/70">
                                            <Icon size={18} />
                                          </div>
                                          <div className="mt-4 text-sm font-semibold">{card.title}</div>
                                          <p className="mt-3 text-sm leading-6 text-[var(--os-text)]/74">
                                            {card.description}
                                          </p>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </section>

                            <aside className="space-y-4">
                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-black/10 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">🚀</span>
                                  {publicContent.whyUse.title}
                                </div>
                                <div className="mt-4 grid gap-3">
                                  {publicContent.whyUse.items.map((item) => (
                                    <div key={item} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/14 px-4 py-3 text-sm leading-6 text-[var(--os-text)]/74">
                                      {item}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">⚡</span>
                                  {publicContent.bridge.title}
                                </div>
                                <p className="mt-3 text-sm leading-7 text-[var(--os-text)]/72">
                                  {publicContent.bridge.description}
                                </p>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-[linear-gradient(180deg,rgba(56,189,248,0.06),rgba(16,185,129,0.04))] p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">🔗</span>
                                  {publicContent.embed.title}
                                </div>
                                <p className="mt-3 text-sm leading-7 text-[var(--os-text)]/72">
                                  {publicContent.embed.description}
                                </p>
                              </div>

                              <div className="rounded-[1.6rem] border border-[var(--os-border)] bg-black/10 p-5">
                                <div className="flex items-center gap-2 text-base font-semibold">
                                  <span className="text-base">⚡</span>
                                  {publicContent.howItWorksPublic.title}
                                </div>
                                <p className="mt-3 text-sm leading-7 text-[var(--os-text)]/72">
                                  {publicContent.howItWorksPublic.description}
                                </p>
                              </div>
                            </aside>
                          </div>
                        </div>

                        <div className="shrink-0 border-t border-[var(--os-border)] px-5 py-5 sm:px-6">
                          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <button
                              type="button"
                              onClick={handlePublicPrimary}
                              data-tooltip="MODAL_CTA_CREATE"
                              className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--os-text)] px-5 py-3 text-sm font-semibold text-[var(--os-bg)] transition hover:opacity-92"
                            >
                              {publicContent.ctas.primary}
                              <ArrowRight size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={handlePublicSecondary}
                              data-tooltip="MODAL_CTA_GET_STARTED"
                              className="cursor-pointer inline-flex items-center justify-center rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/16 px-5 py-3 text-sm font-medium transition hover:bg-[var(--os-hover)]/30"
                            >
                              {publicContent.ctas.secondary}
                            </button>
                            <button
                              type="button"
                              onClick={handleClose}
                              className="cursor-pointer inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium text-[var(--os-text)]/68 transition hover:bg-[var(--os-hover)]/12 hover:text-[var(--os-text)]"
                            >
                              {publicContent.ctas.dismiss}
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </ModalRoot>
  );
}
