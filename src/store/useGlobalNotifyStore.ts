// src/store/useGlobalNotifyStore.ts

"use client";

import { create } from "zustand";
import { useSettingsStore } from "@/store/useSettingsStore";

export type NotifyVariant = "info" | "success" | "warning" | "error";

export interface NotifyOptions {
  id?: string;
  message: string;
  duration?: number; // ms
  variant?: NotifyVariant;
  type?: "system" | "tip" | "general";
}

interface GlobalNotifyState {
  queue: NotifyOptions[];
  current?: NotifyOptions;
  show: (options: NotifyOptions) => void;
  showDelayed: (options: NotifyOptions, delay: number) => void;
  dismiss: () => void;
  processNext: () => void;
}

export const useGlobalNotifyStore = create<GlobalNotifyState>((set, get) => ({
  queue: [],
  current: undefined,

  show: (options) => {

    const settings = useSettingsStore.getState();

    // if (!settings.notificationsEnabled) return;
    // if (settings.doNotDisturb) return;

    if (
      options.type === "system" &&
      !settings.systemActivityNotifier
    )
      return;

    if (
      options.type === "tip" &&
      !settings.tipsEnabled
    )
      return;


    const id = options.id || crypto.randomUUID();

    set((state) => ({
      queue: [...state.queue, { ...options, id }],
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
    set({ current: undefined });
    setTimeout(() => {
      get().processNext();
    }, 150);
  },

  processNext: () => {
    const { queue } = get();
    if (queue.length === 0) return;

    const next = queue[0];

    set({
      current: next,
      queue: queue.slice(1),
    });

    let duration = next.duration;

    if (next.type === "tip" && duration == null) {
      duration = 3000;
    }

    if (duration !== 0) {
      setTimeout(() => {
        get().dismiss();
      }, duration ?? 1200);
    }
  },
}));
