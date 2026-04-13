"use client";

import { useEffect, useRef, useState } from "react";
import { streamSectionSummary } from "@/services/summarizeService";
import { notify } from "@/store/useGlobalNotifyStore";

const CLICK_DEBOUNCE_MS = 900;

interface UseStreamedSummaryOptions {
  sectionType: string;
  content: string | (() => string | Promise<string>);
}

export function useStreamedSummary({
  sectionType,
  content,
}: UseStreamedSummaryOptions) {
  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef(0);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [streamStarted, setStreamStarted] = useState(false);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  async function summarize(force = false) {
    let resolvedContent = "";
    try {
      if (typeof content === "function") {
        setLoading(true);
        const result = await content();
        resolvedContent = typeof result === "string" ? result : String(result);
      } else {
        resolvedContent = typeof content === "string" ? content : String(content);
      }
    } catch (e) {
      console.error("[useStreamedSummary] Content gathering failed:", e);
      setError("Failed to gather content for summarization.");
      setLoading(false);
      return;
    }

    const trimmedContent = resolvedContent.trim();
    if (!trimmedContent) {
      setError("No section content available to summarize.");
      setLoading(false);
      return;
    }

    const now = Date.now();
    if (!force && now - debounceRef.current < CLICK_DEBOUNCE_MS) {
      return;
    }
    debounceRef.current = now;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSummary("");
    setError(null);
    setLoading(true);
    setStreaming(true);
    setStreamStarted(false);

    try {
      await streamSectionSummary(
        {
          sectionType: String(sectionType),
          content: String(trimmedContent),
          forceRefresh: Boolean(force),
        },
        {
          signal: controller.signal,
          onChunk: (chunk) => {
            setStreamStarted(true);
            setSummary((current) => current + chunk);
          },
        }
      );
    } catch (err) {
      if (controller.signal.aborted) {
        return;
      }
      console.error("[useStreamedSummary] Summarization failed:", err);

      const message = err instanceof Error ? err.message : "Unable to summarize this section.";

      if (message.includes("cyclic") || message.includes("structure")) {
        setError("A circular reference error occurred while processing the content. Please try again.");
      } else if (message.includes("DEBUG_ERROR_CAPTURE") || message.includes("JpaSystemException") || message.includes("HibernateException")) {
        setError("AI Summarization is temporarily unavailable due to a technical issue. Please try again shortly.");
      } else {
        setError(message || "Unable to summarize this section at this time.");
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
      setStreaming(false);
    }
  }

  async function copySummary() {
    if (!summary.trim()) {
      return;
    }

    try {
      await navigator.clipboard.writeText(summary.trim());
      setCopied(true);
      notify.success("Summary copied");
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      notify.error("Unable to copy the summary.");
    }
  }

  return {
    summary,
    loading,
    streaming,
    error,
    copied,
    hasSummary: summary.trim().length > 0 || streamStarted,
    summarize,
    retry: () => summarize(true),
    copySummary,
  };
}
