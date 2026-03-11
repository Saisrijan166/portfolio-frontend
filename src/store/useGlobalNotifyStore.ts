// src/store/useGlobalNotifyStore.ts

"use client";

import { create } from "zustand";
import { useSettingsStore } from "@/store/useSettingsStore";
import { generateId } from "@/lib/uuid";

export type NotifyVariant = "info" | "success" | "warning" | "error";
export type NotifyType = "system" | "tip" | "general" | "show";
export type NotifyPriority = "low" | "normal" | "high";

export interface NotifyOptions {
  id?: string;
  message: string;
  duration?: number;
  variant?: NotifyVariant;
  type?: NotifyType;
  priority?: NotifyPriority;
}

interface PriorityBuckets {
  high: NotifyOptions[];
  normal: NotifyOptions[];
  low: NotifyOptions[];
}

interface GlobalNotifyState {
  buckets: PriorityBuckets;
  current?: NotifyOptions;
  activeTimeout?: NodeJS.Timeout;
  show: (options: NotifyOptions) => void;
  showDelayed: (options: NotifyOptions, delay: number) => void;
  dismiss: () => void;
  processNext: () => void;
}

function resolvePriority(options: NotifyOptions): NotifyPriority {
  if (options.priority) return options.priority;
  if (
    options.variant === "error" ||
    options.variant === "warning" ||
    options.variant === "success"
  ) {
    return "high";
  }
  if (options.type === "system") return "normal";
  if (options.type === "tip") return "low";
  return "normal";
}

export const useGlobalNotifyStore = create<GlobalNotifyState>((set, get) => ({
  buckets: { high: [], normal: [], low: [] },
  current: undefined,
  activeTimeout: undefined,

  show: (options) => {
    const settings = useSettingsStore.getState();

    if (options.type === "system" && !settings.systemActivityNotifier) return;
    if (options.type === "tip" && (!settings.tipsEnabled || !settings.notificationsEnabled)) return;

    const id = options.id ?? generateId();
    const priority = resolvePriority(options);
    const notification = { ...options, id, priority };

    const current = get().current;

    if (current) {
      const currentPriority = resolvePriority(current);

      const shouldInterrupt =
        priority === "high" ||
        (priority === "normal" && currentPriority === "low");

      if (shouldInterrupt) {
        // Clear existing timeout
        if (get().activeTimeout) {
          clearTimeout(get().activeTimeout);
        }

        // Push interrupted back to bucket
        set((state) => ({
          buckets: {
            ...state.buckets,
            [currentPriority]: [
              current,
              ...state.buckets[currentPriority],
            ],
          },
          current: undefined,
          activeTimeout: undefined,
        }));
      }
    }

    // Add new notification
    set((state) => ({
      buckets: {
        ...state.buckets,
        [priority]: [...state.buckets[priority], notification],
      },
    }));

    if (!get().current) {
      get().processNext();
    }
  },

  showDelayed: (options, delay) => {
    setTimeout(() => {
      get().show(options);
    }, delay);
  },

  dismiss: () => {
    // Clear timeout before dismissing
    if (get().activeTimeout) {
      clearTimeout(get().activeTimeout);
    }

    set({
      current: undefined,
      activeTimeout: undefined,
    });

    setTimeout(() => {
      get().processNext();
    }, 150);
  },

  processNext: () => {
    const { buckets } = get();

    let next: NotifyOptions | undefined;
    let bucketKey: NotifyPriority | undefined;

    if (buckets.high.length) {
      next = buckets.high[0];
      bucketKey = "high";
    } else if (buckets.normal.length) {
      next = buckets.normal[0];
      bucketKey = "normal";
    } else if (buckets.low.length) {
      next = buckets.low[0];
      bucketKey = "low";
    }

    if (!next || !bucketKey) return;

    set((state) => ({
      current: next,
      buckets: {
        ...state.buckets,
        [bucketKey]: state.buckets[bucketKey].slice(1),
      },
    }));

    let duration = next.duration;
    if (duration == null) {
      duration = next.type === "tip" ? 3000 : 1200;
    }

    if (duration !== 0) {
      const timeout = setTimeout(() => {
        get().dismiss();
      }, duration);

      set({ activeTimeout: timeout });
    }
  },
}));

export const notify = {
  success: (message: string) =>
    useGlobalNotifyStore.getState().show({
      message,
      variant: "success",
      duration: 3000,
    }),

  error: (message: string) =>
    useGlobalNotifyStore.getState().show({
      message,
      variant: "error",
      duration: 3000,
    }),

  warning: (message: string) =>
    useGlobalNotifyStore.getState().show({
      message,
      variant: "warning",
      duration: 3000,
    }),

  info: (message: string) =>
    useGlobalNotifyStore.getState().show({
      message,
      variant: "info",
    }),
};
