// src/store/useDesktopUIStore.ts

import { create } from "zustand";

type DesktopUIState = {
  pcZoomed: boolean;
  setPCZoomed: (v: boolean) => void;
};

export const useDesktopUIStore = create<DesktopUIState>((set) => ({
  pcZoomed: false,
  setPCZoomed: (v) => set({ pcZoomed: v }),
}));
