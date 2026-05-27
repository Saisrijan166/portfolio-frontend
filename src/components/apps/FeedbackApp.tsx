"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { LoaderCircle, MessageSquareText, Send } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { getUsername } from "@/lib/username";
import { publicFeedbackApi, getApiErrorMessage } from "@/lib/api";
import type { FeedbackTarget, StoredFeedbackState } from "@/lib/feedback";
import {
  getDefaultFeedbackState,
  getStoredFeedbackState,
  getVisitorFeedbackToken,
  markFeedbackRated,
} from "@/lib/feedback";
import StarRating from "@/components/system/StarRating";
import FeedbackAdminApp from "@/components/apps/admin/FeedbackAdminApp";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";
import { notify } from "@/store/useGlobalNotifyStore";
import { feedbackContent } from "@/data/portfolioContent/feedbackContent";

const tabClass = "rounded-full border px-4 py-2 text-sm font-medium transition";
const SAVE_DEBOUNCE_MS = 1200;

const FeedbackApp = memo(function FeedbackApp() {
  const portfolio = usePortfolio();
  const username = portfolio.username ?? getUsername();

  if (portfolio.mode === "admin") {
    return <FeedbackAdminApp />;
  }

  return <PublicFeedbackWorkspace username={username} />;
});

export default FeedbackApp;

function PublicFeedbackWorkspace({ username }: { username: string }) {
  const portfolio = usePortfolio();
  const visitorToken = useMemo(() => getVisitorFeedbackToken(), []);
  const saveTimersRef = useRef<Partial<Record<FeedbackTarget, number>>>({});

  const [target, setTarget] = useState<FeedbackTarget>("portfolio");
  const [, setStoredState] = useState<StoredFeedbackState>(getDefaultFeedbackState());
  const [draftRatings, setDraftRatings] = useState<Record<FeedbackTarget, number | null>>({
    portfolio: null,
    platform: null,
  });
  const [messages, setMessages] = useState<Record<FeedbackTarget, string>>({
    portfolio: "",
    platform: "",
  });
  const [names, setNames] = useState<Record<FeedbackTarget, string>>({
    portfolio: "",
    platform: "",
  });
  const [ratingPending, setRatingPending] = useState<Record<FeedbackTarget, boolean>>({
    portfolio: false,
    platform: false,
  });
  const [messagePending, setMessagePending] = useState<Record<FeedbackTarget, boolean>>({
    portfolio: false,
    platform: false,
  });
  const [portfolioRating, setPortfolioRating] = useState<number | null>(portfolio.data?.portfolioRating ?? null);

  useEffect(() => {
    const current = getStoredFeedbackState(username);
    setStoredState(current);
    setDraftRatings({
      portfolio: current.portfolio.rating,
      platform: current.platform.rating,
    });
  }, [username]);

  useEffect(() => {
    const timers = saveTimersRef.current;
    return () => {
      Object.values(timers).forEach((timer) => {
        if (timer) {
          window.clearTimeout(timer);
        }
      });
    };
  }, []);

  const currentRating = draftRatings[target];
  const currentMessage = messages[target];
  const currentName = names[target];
  const currentContent = feedbackContent.publicView.targets[target];

  function scheduleRatingSave(nextTarget: FeedbackTarget, nextRating: number) {
    const existing = saveTimersRef.current[nextTarget];
    if (existing) {
      window.clearTimeout(existing);
    }

    setRatingPending((current) => ({ ...current, [nextTarget]: true }));
    saveTimersRef.current[nextTarget] = window.setTimeout(() => {
      void persistRating(nextTarget, nextRating);
    }, SAVE_DEBOUNCE_MS);
  }

  async function persistRating(nextTarget: FeedbackTarget, nextRating: number) {
    try {
      if (nextTarget === "portfolio") {
        const response = await publicFeedbackApi.submitPortfolioFeedback(username, { rating: nextRating }, visitorToken);
        if (response.portfolioRating != null) {
          setPortfolioRating(response.portfolioRating);
        }
      } else {
        await publicFeedbackApi.submitPlatformFeedback(username, { rating: nextRating }, visitorToken);
      }

      markFeedbackRated(username, nextTarget, nextRating);
      setStoredState(getStoredFeedbackState(username));
      notify.success(feedbackContent.publicView.targets[nextTarget].ratingSaved);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to save feedback"));
    } finally {
      setRatingPending((current) => ({ ...current, [nextTarget]: false }));
    }
  }

  function handleRate(nextRating: number) {
    setDraftRatings((current) => ({ ...current, [target]: nextRating }));
    scheduleRatingSave(target, nextRating);
  }

  async function handleSendMessage() {
    if (!currentMessage.trim()) {
      notify.warning("Write a message before sending.");
      return;
    }

    setMessagePending((current) => ({ ...current, [target]: true }));

    try {
      const payload = {
        message: currentMessage.trim(),
        name: currentName.trim() || undefined,
      };

      if (target === "portfolio") {
        const response = await publicFeedbackApi.submitPortfolioFeedback(username, payload, visitorToken);
        if (response.portfolioRating != null) {
          setPortfolioRating(response.portfolioRating);
        }
      } else {
        await publicFeedbackApi.submitPlatformFeedback(username, payload, visitorToken);
      }

      setMessages((current) => ({ ...current, [target]: "" }));
      setNames((current) => ({ ...current, [target]: "" }));
      notify.success(currentContent.messageSent);
    } catch (error: unknown) {
      const message = getApiErrorMessage(error, "Failed to send feedback");
      if (message.toLowerCase().includes("provide at least a rating or a message")) {
        notify.warning("Give star rating or message.");
      } else {
        notify.error(message);
      }
    } finally {
      setMessagePending((current) => ({ ...current, [target]: false }));
    }
  }

  return (
    <div className="p-2 lg:p-7 lg:mt-1 max-w-5xl space-y-8 mx-auto mt-3 bg-[var(--os-bg)] text-[var(--os-text)]">
      <header className="space-y-1">
        <h2 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">
          {feedbackContent.publicView.header.title}
        </h2>
        <div className="text-xs lg:text-sm text-[var(--os-text)]/60">
          {feedbackContent.publicView.header.subtitle}
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <section className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/12 p-5">
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[var(--os-hover)]/18 p-1">
            <button
              type="button"
              onClick={() => setTarget("portfolio")}
              className={`${tabClass} ${target === "portfolio"
                ? "border-[var(--os-text)] bg-[var(--os-text)] text-[var(--os-bg)]"
                : "border-transparent bg-transparent text-[var(--os-text)]/65"
                }`}
            >
              {feedbackContent.publicView.targets.portfolio.label}
            </button>
            <button
              type="button"
              onClick={() => setTarget("platform")}
              className={`${tabClass} ${target === "platform"
                ? "border-[var(--os-text)] bg-[var(--os-text)] text-[var(--os-bg)]"
                : "border-transparent bg-transparent text-[var(--os-text)]/65"
                }`}
            >
              {feedbackContent.publicView.targets.platform.label}
            </button>
          </div>

          <div className="mt-5 rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/65 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm lg:text-[16px] font-medium opacity-80">
                {currentContent.ratingTitle}
              </div>
              {target === "portfolio" && portfolioRating !== null && portfolioRating > 0 && (
                <div className="flex items-center gap-1 text-xs font-medium bg-[var(--os-text)]/10 text-[var(--os-text)] px-2.5 py-1 rounded-full whitespace-nowrap">
                  <span className="text-orange-500 text-sm">★</span> {portfolioRating.toFixed(1)} / 5.0
                </div>
              )}
            </div>
            <p className="mt-2 text-xs lg:text-sm leading-6 text-[var(--os-text)]/60">
              {target === "portfolio"
                ? `${currentContent.ratingDescription} . . . @${username}`
                : currentContent.ratingDescription}
            </p>
            <div className="mt-5">
              <StarRating
                value={currentRating}
                disabled={ratingPending[target]}
                onChange={handleRate}
                size={42}
                label={ratingPending[target] ? "Saving rating..." : "Star rating stays editable and updates your latest preference"}
              />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/12 p-5">
          <div className="flex items-center gap-2 text-sm lg:text-[16px] font-medium opacity-80 text-[var(--os-text)]">
            <MessageSquareText size={16} />
            {currentContent.messageTitle}
          </div>
          <p className="mt-2 text-xs lg:text-sm whitespace-pre-line text-[var(--os-text)]/60">
            {currentContent.messageDescription}
          </p>

          <textarea
            value={currentMessage}
            onChange={(event) => setMessages((current) => ({ ...current, [target]: event.target.value }))}
            maxLength={500}
            placeholder={currentContent.messagePlaceholder}
            className="no-scrollbar mt-4 h-40 w-full resize-none rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/70 p-3 text-sm outline-none transition focus:border-orange-500"
          />
          <AdminCharacterCount value={currentMessage} max={500} className="mt-1" />

          <input
            type="text"
            value={currentName}
            onChange={(event) => setNames((current) => ({ ...current, [target]: event.target.value }))}
            maxLength={50}
            placeholder={feedbackContent.shared.namePlaceholder}
            className="mt-3 h-11 w-full rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/70 px-3 text-sm outline-none transition focus:border-orange-500"
          />
          <AdminCharacterCount value={currentName} max={50} className="mt-1" />

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="text-xs text-[var(--os-text)]/52">
              Every submit sends a fresh message.
              {target === "platform" ? (
                <>
                  <br />
                  Optional: Developer will get back to you soon. If you'd like us to follow up, feel free to leave your email address.
                </>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => void handleSendMessage()}
              disabled={!currentMessage.trim() || messagePending[target]}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--os-text)] px-4 py-2 text-sm font-medium text-[var(--os-bg)] transition hover:opacity-88 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {messagePending[target] ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />}
              Send
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
