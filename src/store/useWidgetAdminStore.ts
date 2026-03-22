"use client";

import { create } from "zustand";

export type WidgetAdminTab = "top-right" | "bottom-left";

type WidgetAdminState = {
  activeTab: WidgetAdminTab;
  setActiveTab: (tab: WidgetAdminTab) => void;
};

export const useWidgetAdminStore = create<WidgetAdminState>((set) => ({
  activeTab: "top-right",
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
