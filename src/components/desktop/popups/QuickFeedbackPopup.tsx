"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { publicFeedbackApi, getApiErrorMessage } from "@/lib/api";
import StarRating from "@/components/system/StarRating";
import {
  getVisitorFeedbackToken,
  hasAnySubmittedFeedback,
  markFeedbackRated,
} from "@/lib/feedback";
import { notify } from "@/store/useGlobalNotifyStore";
import { feedbackContent } from "@/data/portfolioContent/feedbackContent";
import { useDeviceType } from "@/hooks";

type QuickFeedbackPopupProps = {
  username: string;
};

export default function QuickFeedbackPopup({ username }: QuickFeedbackPopupProps) {
  const { isMobile } = useDeviceType();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!username || hasAnySubmittedFeedback(username)) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 90000);

    return () => window.clearTimeout(timer);
  }, [username]);

  async function handleRate(rating: number) {
    setSubmitting(true);

    try {
      const visitorToken = getVisitorFeedbackToken();
      await publicFeedbackApi.submitPortfolioFeedback(username, { rating }, visitorToken);

      markFeedbackRated(username, "portfolio", rating);
      notify.success("Thanks for rating this portfolio");
      setOpen(false);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to save feedback"));
    } finally {
      setSubmitting(false);
    }
  }

  function closePopup() {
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
          className={`absolute ${isMobile ? "bottom-[80px]" : "bottom-5"} right-5 z-[85] w-[min(92vw,380px)] rounded-3xl border border-[var(--os-border)] bg-[var(--os-bg)]/95 p-5 shadow-2xl backdrop-blur-xl`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--os-text)]/48">
                {feedbackContent.quickPopup.eyebrow}
              </div>
              <h3 className="mt-1 text-lg font-semibold text-[var(--os-text)]">{feedbackContent.quickPopup.title}</h3>
              <p className="mt-1 text-sm text-[var(--os-text)]/70">Please rate, your feedback will help me to improve</p>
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
