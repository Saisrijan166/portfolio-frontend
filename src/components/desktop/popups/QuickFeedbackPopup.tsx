"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { publicFeedbackApi, getApiErrorMessage } from "@/lib/api";
import StarRating from "@/components/system/StarRating";
import {
  FeedbackTarget,
  getVisitorFeedbackToken,
  hasAnySubmittedFeedback,
  hasSeenQuickFeedbackPopup,
  markFeedbackRated,
  markQuickFeedbackPopupSeen,
} from "@/lib/feedback";
import { notify } from "@/store/useGlobalNotifyStore";
import { feedbackContent } from "@/data/portfolioContent/feedbackContent";

type QuickFeedbackPopupProps = {
  username: string;
};

export default function QuickFeedbackPopup({ username }: QuickFeedbackPopupProps) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<FeedbackTarget>("portfolio");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!username || hasSeenQuickFeedbackPopup(username) || hasAnySubmittedFeedback(username)) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
      markQuickFeedbackPopupSeen(username);
    }, 60000);

    return () => window.clearTimeout(timer);
  }, [username]);

  async function handleRate(rating: number) {
    setSubmitting(true);

    try {
      const visitorToken = getVisitorFeedbackToken();
      if (target === "portfolio") {
        await publicFeedbackApi.submitPortfolioFeedback(username, { rating }, visitorToken);
      } else {
        await publicFeedbackApi.submitPlatformFeedback(username, { rating }, visitorToken);
      }

      markFeedbackRated(username, target, rating);
      notify.success(target === "portfolio" ? "Thanks for rating this portfolio" : "Thanks for rating the platform");
      setOpen(false);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to save feedback"));
    } finally {
      setSubmitting(false);
    }
  }

  function closePopup() {
    markQuickFeedbackPopupSeen(username);
    setOpen(false);
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className="absolute bottom-5 right-5 z-[85] w-[min(92vw,380px)] rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)]/95 p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--os-text)]/48">
                {feedbackContent.quickPopup.eyebrow}
              </div>
              <h3 className="mt-1 text-lg font-semibold text-[var(--os-text)]">{feedbackContent.quickPopup.title}</h3>
            </div>
            <button
              type="button"
              onClick={closePopup}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--os-border)] bg-[var(--os-hover)]/25 text-[var(--os-text)]/70 transition hover:bg-[var(--os-hover)]/45"
              aria-label="Close feedback popup"
            >
              <X size={14} />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[var(--os-hover)]/16 p-1">
            <button
              type="button"
              onClick={() => setTarget("portfolio")}
              className={`rounded-2xl px-3 py-2 text-sm transition ${
                target === "portfolio"
                  ? "bg-[var(--os-text)] text-[var(--os-bg)]"
                  : "text-[var(--os-text)]/68"
              }`}
            >
              {feedbackContent.publicView.targets.portfolio.label}
            </button>
            <button
              type="button"
              onClick={() => setTarget("platform")}
              className={`rounded-2xl px-3 py-2 text-sm transition ${
                target === "platform"
                  ? "bg-[var(--os-text)] text-[var(--os-bg)]"
                  : "text-[var(--os-text)]/68"
              }`}
            >
              {feedbackContent.publicView.targets.platform.label}
            </button>
          </div>

          <div className="mt-4 rounded-2xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-3">
            <StarRating
              disabled={submitting}
              onChange={(rating) => void handleRate(rating)}
              size={32}
              label={feedbackContent.quickPopup.label}
            />
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
