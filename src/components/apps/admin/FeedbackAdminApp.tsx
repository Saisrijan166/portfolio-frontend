"use client";

import { memo, useEffect, useRef, useState, useCallback } from "react";
import { LoaderCircle, MessageSquareText, RefreshCw, Send, Star as StarIcon } from "lucide-react";
import { adminFeedbackApi, getApiErrorMessage } from "@/lib/api";
import type { AdminFeedbackDashboardDto, FeedbackSubmissionResponse, ReceivedFeedbackPageDto } from "@/lib/portfolio.types";
import StarRating from "@/components/system/StarRating";
import { notify } from "@/store/useGlobalNotifyStore";
import { feedbackContent } from "@/data/portfolioContent/feedbackContent";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import { Skeleton } from "@/components/ui/Skeleton";
import AdminCharacterCount from "@/components/apps/admin/AdminCharacterCount";

type AdminTab = "received" | "send";

const tabButtonClass = "rounded-full border px-4 py-2 text-sm font-medium transition";
const SAVE_DEBOUNCE_MS = 1200;

const FeedbackAdminApp = memo(function FeedbackAdminApp() {
  const initKeyRef = useRef<number | null>(null);
  const ratingTimerRef = useRef<number | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>("received");
  const [received, setReceived] = useState<ReceivedFeedbackPageDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);

  const [rating, setRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [submittingRating, setSubmittingRating] = useState(false);
  const [submittingMessage, setSubmittingMessage] = useState(false);

  const loadDashboard = useCallback(async (nextPage: number, silent: boolean) => {
    try {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const data = await adminFeedbackApi.getDashboard(nextPage, 10);
      hydrateDashboard(data);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to load feedback"));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const key = page;
    if (initKeyRef.current === key && received) {
      return;
    }
    initKeyRef.current = key;
    void loadDashboard(page, false);
  }, [page, received, loadDashboard]);

  useEffect(() => {
    return () => {
      if (ratingTimerRef.current) {
        window.clearTimeout(ratingTimerRef.current);
      }
    };
  }, []);

  function hydrateDashboard(data: AdminFeedbackDashboardDto) {
    setReceived(data.received);
    setRating(data.platform?.rating ?? null);
  }

  async function submitPlatformFeedback(payload: { rating?: number; message?: string; name?: string }): Promise<FeedbackSubmissionResponse | null> {
    try {
      return await adminFeedbackApi.submitPlatformFeedback(payload);
    } catch (error: unknown) {
      notify.error(getApiErrorMessage(error, "Failed to send feedback"));
      return null;
    }
  }

  function handleRate(nextRating: number) {
    setRating(nextRating);
    if (ratingTimerRef.current) {
      window.clearTimeout(ratingTimerRef.current);
    }
    setSubmittingRating(true);
    ratingTimerRef.current = window.setTimeout(() => {
      void persistRating(nextRating);
    }, SAVE_DEBOUNCE_MS);
  }

  async function persistRating(nextRating: number) {
    const response = await submitPlatformFeedback({ rating: nextRating });
    setSubmittingRating(false);

    if (!response) {
      return;
    }

    setRating(response.rating ?? nextRating);
    notify.success("Platform rating saved");
  }

  async function handleSendMessage() {
    if (!message.trim()) {
      notify.warning("Write a message before sending.");
      return;
    }

    setSubmittingMessage(true);
    const response = await submitPlatformFeedback({ message: message.trim(), name: name.trim() || undefined });
    setSubmittingMessage(false);

    if (!response) {
      return;
    }

    setMessage("");
    setName("");
    notify.success("Feedback sent to the platform developer");
  }

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<FeedbackAdminSkeleton />}>
      <div className="p-2 lg:p-7 lg:mt-1 max-w-4xl space-y-8 mx-auto mt-3 bg-[var(--os-bg)] text-[var(--os-text)]">
        <header className="space-y-1">
          <h2 className="text-base lg:text-[18px] font-semibold tracking-wide opacity-80">
            {feedbackContent.adminView.header.title}
          </h2>
          <div className="text-xs lg:text-sm text-[var(--os-text)]/60">
            {feedbackContent.adminView.header.subtitle}
          </div>
        </header>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("received")}
            className={`${tabButtonClass} ${activeTab === "received"
              ? "border-[var(--os-text)] bg-[var(--os-text)] text-[var(--os-bg)]"
              : "border-[var(--os-border)] bg-[var(--os-hover)]/20 text-[var(--os-text)]/72 hover:bg-[var(--os-hover)]/35"
              }`}
          >
            {feedbackContent.adminView.tabs.received}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("send")}
            className={`${tabButtonClass} ${activeTab === "send"
              ? "border-[var(--os-text)] bg-[var(--os-text)] text-[var(--os-bg)]"
              : "border-[var(--os-border)] bg-[var(--os-hover)]/20 text-[var(--os-text)]/72 hover:bg-[var(--os-hover)]/35"
              }`}
          >
            {feedbackContent.adminView.tabs.send}
          </button>
        </div>

        {activeTab === "received" ? (
          <section className="space-y-4">
            <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/12 p-5">
                <div className="text-sm text-[var(--os-text)]/56">{feedbackContent.adminView.received.averageLabel}</div>
                <div className="mt-2 flex items-end gap-3">
                  <span className="text-4xl font-semibold text-[var(--os-text)]">
                    {received?.averageRating?.toFixed(2) ?? "0.00"}
                  </span>
                  <span className="pb-1 text-sm text-[var(--os-text)]/56">
                    from {received?.feedbackCount ?? 0} visitor entries
                  </span>
                </div>
                <div className="mt-4">
                  <StarRating value={Math.round(received?.averageRating ?? 0)} readonly label={feedbackContent.adminView.received.roundedAverageLabel} />
                </div>
              </div>

              <div className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/12 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-[var(--os-text)]">{feedbackContent.adminView.received.inboxLabel}</div>
                    <div className="mt-1 text-sm text-[var(--os-text)]/58">
                      Page {received?.page ?? page} of {received?.totalPages || 1}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void loadDashboard(page, true)}
                    disabled={refreshing}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--os-border)] px-3.5 py-2 text-sm text-[var(--os-text)]/78 transition hover:bg-[var(--os-hover)]/35 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
                    Refresh
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/10 p-4">
              {!received || received.items.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--os-text)]/58">
                  {feedbackContent.adminView.received.empty}
                </div>
              ) : (
                <div className="space-y-3">
                  {received.items.map((item) => (
                    <article key={item.id} className="rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/70 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-medium text-[var(--os-text)]/84">
                            {item.submitterName}
                          </div>
                          <StarRating value={item.rating} readonly size={22} label={item.rating == null ? "No star rating" : undefined} />
                          <div className="mt-2 text-xs text-[var(--os-text)]/48">
                            {formatFeedbackDate(item.updatedAt)}
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[var(--os-text)]/78">
                        {item.message?.trim() ? item.message : feedbackContent.adminView.received.noMessage}
                      </p>
                    </article>
                  ))}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setPage((current) => Math.max(current - 1, 1))}
                      disabled={page <= 1}
                      className="rounded-full border border-[var(--os-border)] px-4 py-2 text-sm text-[var(--os-text)]/72 transition hover:bg-[var(--os-hover)]/35 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => setPage((current) => current + 1)}
                      disabled={!received || page >= received.totalPages}
                      className="rounded-full border border-[var(--os-border)] px-4 py-2 text-sm text-[var(--os-text)]/72 transition hover:bg-[var(--os-hover)]/35 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
            <div className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/12 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--os-text)]">
                <StarIcon size={16} />
                {feedbackContent.adminView.send.ratingTitle}
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--os-text)]/60">
                {feedbackContent.adminView.send.ratingDescription}
              </p>
              <div className="mt-5">
                <StarRating
                  value={rating}
                  disabled={submittingRating}
                  onChange={handleRate}
                  size={42}
                  label={submittingRating ? "Saving rating..." : "Star rating stays editable and updates your latest preference"}
                />
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--os-border)] bg-[var(--os-hover)]/12 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--os-text)]">
                <MessageSquareText size={16} />
                {feedbackContent.adminView.send.messageTitle}
              </div>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                maxLength={500}
                placeholder={feedbackContent.adminView.send.messagePlaceholder}
                className="no-scrollbar mt-4 h-36 w-full resize-none rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/70 p-3 text-sm outline-none transition focus:border-orange-500"
              />
              <AdminCharacterCount value={message} max={500} className="mt-1" />
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={50}
                placeholder={feedbackContent.shared.namePlaceholder}
                className="mt-3 h-11 w-full rounded-2xl border border-[var(--os-border)] bg-[var(--os-bg)]/70 px-3 text-sm outline-none transition focus:border-orange-500"
              />
              <AdminCharacterCount value={name} max={50} className="mt-1" />
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="text-xs text-[var(--os-text)]/52">
                  Every submit sends a fresh message.<br />Optional: Developer will get back to you soon. If you'd like us to follow up, feel free to leave your email address.
                </div>
                <button
                  type="button"
                  onClick={() => void handleSendMessage()}
                  disabled={!message.trim() || submittingMessage}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--os-text)] px-4 py-2 text-sm font-medium text-[var(--os-bg)] transition hover:opacity-88 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submittingMessage ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={15} />}
                  Send
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </SkeletonWrapper>
  );
});

export default FeedbackAdminApp;

function formatFeedbackDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function FeedbackAdminSkeleton() {
  return (
    <div className="p-2 lg:p-7 lg:mt-1 max-w-4xl space-y-8 mx-auto mt-3 pointer-events-none select-none">
      <header className="space-y-2">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-72" />
      </header>
      <div className="flex gap-3">
        <Skeleton className="h-10 w-24 rounded-full" />
        <Skeleton className="h-10 w-24 rounded-full" />
      </div>
      <section className="space-y-4">
        <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
        </div>
        <Skeleton className="h-64 rounded-3xl" />
      </section>
    </div>
  );
}
