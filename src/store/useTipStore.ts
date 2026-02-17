// src/store/useTipStore.ts

"use client";

import { create } from "zustand";

interface TipState {
  seen: Record<string, boolean>;
  markSeen: (id: string) => void;
  hasSeen: (id: string) => boolean;
  reset: () => void;
}

export const useTipStore = create<TipState>((set, get) => ({
  seen: {},

  markSeen: (id) =>
    set((state) => ({
      seen: { ...state.seen, [id]: true },
    })),

  hasSeen: (id) => !!get().seen[id],

  reset: () => set({ seen: {} }),
}));
