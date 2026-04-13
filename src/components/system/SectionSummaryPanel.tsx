"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Sparkles, RefreshCw, Bot, ChevronDown, X } from "lucide-react";

type SectionSummaryPanelProps = {
  sectionLabel: string;
  summary: string;
  loading: boolean;
  streaming: boolean;
  error: string | null;
  copied: boolean;
  onSummarize: () => void;
  onRetry: () => void;
  onCopy: () => void;
  className?: string;
};

export function SectionSummaryPanel({
  sectionLabel,
  summary,
  loading,
  streaming,
  error,
  copied,
  onSummarize,
  onRetry,
  onCopy,
  className,
}: SectionSummaryPanelProps) {
  const hasSummary = summary.trim().length > 0;
  const [expanded, setExpanded] = useState(false);

  // Auto-expand if loading starts
  useEffect(() => {
    if (loading || streaming) {
      setExpanded(true);
    }
  }, [loading, streaming]);

  const handleToggle = () => {
    if (!expanded && !hasSummary && !loading && !streaming && !error) {
      onSummarize();
    }
    setExpanded(!expanded);
  };

  return (
    <div className={`relative ${className ?? ""}`.trim()}>
      <AnimatePresence>
        {!expanded && (
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleToggle}
            className="cursor-pointer group relative flex items-center gap-3 rounded-full border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 px-5 py-2.5 shadow-[0_0_15px_rgba(249,115,22,0.15)] backdrop-blur-md transition-all hover:border-orange-500/60 hover:shadow-[0_0_20px_rgba(249,115,22,0.25)]"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer" />

            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-600 text-white shadow-inner">
              <Bot size={15} />
            </div>

            <span className="bg-gradient-to-r from-orange-200 to-amber-200 bg-clip-text text-sm font-semibold tracking-wide text-orange-400">
              {sectionLabel} AI Summary
            </span>

            <ChevronDown size={16} className="ml-1 text-orange-300/70 transition-transform group-hover:translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="relative mt-2 overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-b from-[#1c140d]/90 to-[#0f0a05]/95 p-5 backdrop-blur-xl">
              <div className="relative flex flex-col gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/20 border border-orange-500/30 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                      <Sparkles size={18} className={(loading || streaming) ? "animate-pulse" : ""} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-widest text-orange-200/90">AI Analysis</h3>
                      <p className="text-xs text-orange-200/50">Curated insights on {sectionLabel}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {hasSummary && (
                      <button
                        type="button"
                        onClick={onCopy}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-[var(--os-border)]/50 bg-[var(--os-bg)]/40 px-3 py-1.5 text-xs font-medium text-[var(--os-text)]/80 transition hover:bg-[var(--os-bg)]/80"
                      >
                        {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={error ? onRetry : onSummarize}
                      disabled={loading || streaming}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-300 transition hover:bg-orange-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {error ? <RefreshCw size={14} /> : <RefreshCw size={14} />}
                      {error ? "Retry" : "Regenerate"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpanded(false)}
                      className="cursor-pointer inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--os-border)]/50 bg-[var(--os-bg)]/40 text-[var(--os-text)]/70 transition hover:bg-red-500/20 hover:text-red-400"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <div className="relative mt-2 min-h-[80px] rounded-xl border border-white/5 bg-black/40 px-5 py-4 text-[14px] leading-relaxed text-white/90 shadow-inner">
                  {error ? (
                    <div className="flex items-center gap-2 text-red-400">
                      <RefreshCw size={16} />
                      <p>{error}</p>
                    </div>
                  ) : hasSummary || loading || streaming ? (
                    <div className="prose prose-sm prose-invert max-w-none prose-ul:my-1 prose-li:my-0.5 whitespace-pre-wrap break-words format-summary">
                      {summary}
                      {(loading || streaming) && (
                        <span className="ml-[2px] mt-1 inline-block h-[14px] w-[6px] animate-[pulse_1s_ease-in-out_infinite] bg-orange-400 align-middle" />
                      )}
                    </div>
                  ) : (
                    <p className="animate-pulse text-[var(--os-text)]/40">
                      Analyzing portfolio data...
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
