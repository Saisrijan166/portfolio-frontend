"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useActivitiesStore } from "@/store/useActivitiesStore";
import { useConfirmationDialogStore } from "@/store/useConfirmationDialogStore";
import { useWindowManager } from "@/lib/windowManager";
import {
  getAdminPromptInsights,
  getPortfolioPromptConfig,
  isPortfolioPromptTrackableApp,
  type PortfolioPromptTrigger,
} from "@/lib/portfolioModal";
import { usePortfolioPromptStore } from "@/store/usePortfolioModalStore";

const PROMPT_RETRY_DELAY_MS = 3000;

export default function PortfolioPromptEngine() {
  const { mode, username, loaded, exists, data } = usePortfolio();
  const { openPrompt, closePrompt } = usePortfolioPromptStore();

  const config = useMemo(() => getPortfolioPromptConfig(mode), [mode]);
  const adminInsights = useMemo(() => getAdminPromptInsights(data), [data]);

  const shownRef = useRef(false);
  const trackedAppsRef = useRef<Set<string>>(new Set());
  const retryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    closePrompt();
    shownRef.current = false;
    trackedAppsRef.current = new Set();

    if (retryTimerRef.current) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, [closePrompt, mode, username]);

  useEffect(() => {
    if (!loaded) {
      return;
    }

    if (mode === "public" && !exists) {
      return;
    }

    if (mode === "admin" && !adminInsights.shouldPrompt) {
      return;
    }

    const isBlocked = () => {
      if (useConfirmationDialogStore.getState().current) {
        return true;
      }

      if (useActivitiesStore.getState().open) {
        return true;
      }

      if (usePortfolioPromptStore.getState().activePrompt) {
        return true;
      }

      return false;
    };

    const scheduleRetry = (trigger: PortfolioPromptTrigger) => {
      if (retryTimerRef.current) {
        window.clearTimeout(retryTimerRef.current);
      }

      retryTimerRef.current = window.setTimeout(() => {
        retryTimerRef.current = null;
        maybeOpenPrompt(trigger);
      }, PROMPT_RETRY_DELAY_MS);
    };

    const maybeOpenPrompt = (trigger: PortfolioPromptTrigger) => {
      if (shownRef.current) {
        return;
      }

      if (isBlocked()) {
        scheduleRetry(trigger);
        return;
      }

      shownRef.current = true;
      openPrompt({ mode, trigger });
    };

    const handleWindowState = (state: ReturnType<typeof useWindowManager.getState>) => {
      Object.values(state.windows).forEach((win) => {
        if (isPortfolioPromptTrackableApp(win.appId)) {
          trackedAppsRef.current.add(win.appId);
        }
      });

      if (trackedAppsRef.current.size >= config.appOpenThreshold) {
        setTimeout(() => {
          maybeOpenPrompt("app");
        }, 5000);
      }
    };

    const timeTrigger = window.setTimeout(() => {
      maybeOpenPrompt("time");
    }, config.timeDelayMs);

    const unsubscribe = useWindowManager.subscribe(handleWindowState);
    handleWindowState(useWindowManager.getState());

    return () => {
      unsubscribe();
      window.clearTimeout(timeTrigger);

      if (retryTimerRef.current) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, [
    adminInsights.shouldPrompt,
    config.appOpenThreshold,
    config.timeDelayMs,
    exists,
    loaded,
    mode,
    openPrompt,
  ]);

  return null;
}
