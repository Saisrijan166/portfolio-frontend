// src/store/useActivitiesStore.ts
import { create } from "zustand";
import { useWindowManager } from "@/lib/windowManager";
import { ActivitiesState } from "@/lib/types";

export const useActivitiesStore = create<ActivitiesState>((set) => ({
  open: false,

  openActivities: () => set({ open: true }),
  closeActivities: () => set({ open: false }),
  toggleActivities: () => set((s) => ({ open: !s.open })),

  openApp(appId) {
    const wm = useWindowManager.getState();
    wm.open(appId);
    set({ open: false });
  },

  closeApp(appId) {
    const wm = useWindowManager.getState();
    wm.close(`win-${appId}`);
  },

  closeAll() {
    set({ open: false });
  },
}));
