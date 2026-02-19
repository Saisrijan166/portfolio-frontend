// src/store/useTipActivityStore.ts

import { create } from "zustand";

const MAX_TIPS = 50;

interface TipActivity {
  id: string;
  message: string;
  timestamp: number;
}

interface TipActivityState {
  tips: TipActivity[];
  unread: number;
  addTip: (tip: TipActivity) => void;
  markAllRead: () => void;
  clear: () => void;
}

export const useTipActivityStore = create<TipActivityState>((set) => ({
  tips: [],
  unread: 0,

  addTip: (tip) =>
    set((state) => {
      const updated = [tip, ...state.tips].slice(0, MAX_TIPS);

      return {
        tips: updated,
        unread: state.unread + 1,
      };
    }),

  markAllRead: () =>
    set({ unread: 0 }),

  clear: () =>
    set({
      tips: [],
      unread: 0,
    }),
}));


export function timeAgo(timestamp: number) {
  const diff = Math.floor((Date.now() - timestamp) / 1000);

  if (diff < 60) return `${diff}s ago`;

  if (diff < 3600)
    return `${Math.floor(diff / 60)}m ago`;

  if (diff < 86400)
    return `${Math.floor(diff / 3600)}h ago`;

  return `${Math.floor(diff / 86400)}d ago`;
}
