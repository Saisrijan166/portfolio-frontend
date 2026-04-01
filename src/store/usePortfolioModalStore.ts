"use client";

import { create } from "zustand";
import type { PortfolioMode } from "@/store/usePortfolioBootstrapStore";
import type { PortfolioPromptTrigger } from "@/lib/portfolioModal";

export type ActivePortfolioPrompt = {
  mode: PortfolioMode;
  trigger: PortfolioPromptTrigger;
};

type PortfolioPromptState = {
  activePrompt: ActivePortfolioPrompt | null;
  openPrompt: (prompt: ActivePortfolioPrompt) => void;
  closePrompt: () => void;
};

export const usePortfolioPromptStore = create<PortfolioPromptState>((set) => ({
  activePrompt: null,
  openPrompt: (prompt) => set({ activePrompt: prompt }),
  closePrompt: () => set({ activePrompt: null }),
}));
