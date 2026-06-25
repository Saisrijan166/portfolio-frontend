// src/lib/windowManager.ts

import { create } from "zustand";
import { windowRegistry } from "./windowRegistry";
import { windowSizeMap } from "@/data/windowSize";
import { WindowInstance, WindowManagerFns } from "./types";
import { DOCK_WIDTH, TOPBAR_HEIGHT } from "@/lib/constants";
import { useWindowUIState } from "@/store/useWindowUIState";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";
import { showFirstTimeTip } from "@/lib/notifyHelpers";

type Store = {
  windows: Record<string, WindowInstance>;
  topZ: number;
} & WindowManagerFns;

const clamp = (val: number, min: number, max: number) =>
  Math.min(Math.max(val, min), max);

export const useWindowManager = create<Store>((set, get) => ({
  windows: {},
  topZ: 10,

  open: (appId) =>
    set((s) => {
      const id = `win-${appId}`;
      const entry = windowRegistry[appId];

      if (s.windows[id]) {
        const z = s.topZ + 1;

        useGlobalNotifyStore.getState().show({
          message: `Switching to ${entry?.title ?? appId}`,
          type: "system",
        });
        showFirstTimeTip(
          "shortcuts-win-switch",
          "Tip: Shift + Enter to switch windows",
          { duration: 2000, delay: 3000 }
        );

        return {
          topZ: z,
          windows: {
            ...s.windows,
            [id]: { ...s.windows[id], minimized: false, zIndex: z },
          },
        };
      }

      const z = s.topZ + 1;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw <= 640;

      const sizeConfig = windowSizeMap[appId];

      const width = sizeConfig
        ? Math.max(
          sizeConfig.defaultSize.width * vw,
          sizeConfig.minSize?.width ?? 360
        )
        : Math.min(vw * 0.7, 800);

      const height = sizeConfig
        ? Math.max(
          sizeConfig.defaultSize.height * vh,
          sizeConfig.minSize?.height ?? 300
        )
        : Math.min(vh * 0.6, 500);

      useGlobalNotifyStore.getState().show({
        message: `Opening ${entry?.title ?? appId}`,
        type: "system",
      });

      return {
        topZ: z,
        windows: {
          ...s.windows,
          [id]: {
            id,
            appId,
            x: (vw - width) / 3,
            y: (vh - height) / 2,
            width,
            height,
            zIndex: z,
            minimized: false,
            maximized: isMobile || appId === "settings" || appId === "superadmin_users",
          },
        },
      };
    }),


  minimize: (id) =>
    set((s) => {
      const win = s.windows[id];
      if (!win) return s;

      useGlobalNotifyStore.getState().show({
        message: "Window minimized to dock",
        type: "system",
      });

      showFirstTimeTip(
        "minimize-info",
        "Minimized apps remain active.",
        { duration: 3000, delay: 3000 }
      );

      return {
        windows: {
          ...s.windows,
          [id]: { ...win, minimized: true },
        },
      };
    }),

  maximize: (id) =>
    set((s) => {
      const win = s.windows[id];
      if (!win) return s;

      showFirstTimeTip(
        "shortcuts-res",
        "Tip: Shift + ↓ restore",
        { duration: 2000, delay: 3000 }
      );

      return {
        windows: {
          ...s.windows,
          [id]: {
            ...win,
            maximized: true,
            minimized: false,
            x: DOCK_WIDTH,
            y: TOPBAR_HEIGHT,
          },
        },
      };
    }),

  restoreDown: (id: string) =>
    set((s) => {
      if (typeof window === "undefined") return s;

      const win = s.windows[id];
      if (!win) return s;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      return {
        windows: {
          ...s.windows,
          [id]: {
            ...win,
            maximized: false,
            x: (vw - win.width) / 3,
            y: (vh - win.height) / 2,
          },
        },
      };
    }),

  close: (id) =>
    set((s) => {
      const w = { ...s.windows };
      const win = w[id];

      if (win) {
        useWindowUIState
          .getState()
          .resetUI(`app:${win.appId}`);

        const entry = windowRegistry[win.appId];
        useGlobalNotifyStore.getState().show({
          message: `${entry?.title ?? win.appId} Closed`,
          type: "system",
        });

      }

      delete w[id];

      const oneAppLeft = Object.values(get().windows);
      if (oneAppLeft.length === 2) {
        useGlobalNotifyStore.getState().showDelayed(
          {
            message: "Multitasking disabled",
            type: "system",
            duration: 2000
          },
          1000
        );
      }

      return { windows: w };
    }),

  focus: (id) =>
    set((s) => {
      const win = s.windows[id];
      if (!win) return s;

      // Skip if already the top window — avoids unnecessary re-renders
      if (win.zIndex === s.topZ) return s;

      const z = s.topZ + 1;

      return {
        topZ: z,
        windows: {
          ...s.windows,
          [id]: { ...win, zIndex: z },
        },
      };
    }),

  move: (id, x, y) =>
    set((s) => {
      if (typeof window === "undefined") return s;

      const win = s.windows[id];
      if (!win || win.maximized) return s;

      const leftOffset = DOCK_WIDTH;
      const topOffset = TOPBAR_HEIGHT;

      const maxX = window.innerWidth - win.width;
      const maxY = window.innerHeight - win.height;

      return {
        windows: {
          ...s.windows,
          [id]: {
            ...win,
            x: clamp(x, leftOffset, maxX),
            y: clamp(y, topOffset, maxY),
          },
        },
      };
    }),

  getRunningApps: () => {
    const windows = get().windows;
    return Object.values(windows);
  },

  getActiveApps: () => {
    return Object.values(get().windows).filter(w => !w.minimized);
  },

  minimizeAll: () =>
    set((s) => {
      const updated: Record<string, typeof s.windows[string]> = {};
      for (const [id, win] of Object.entries(s.windows)) {
        updated[id] = win.minimized ? win : { ...win, minimized: true };
      }
      return { windows: updated };
    }),

  closeAll: () =>
    set((s) => {
      const w = { ...s.windows };

      Object.values(w).forEach((win) => {
        useWindowUIState
          .getState()
          .resetUI(`app:${win.appId}`);
      });

      useGlobalNotifyStore.getState().show({
        message: "All running windows closed",
        type: "system",
      });

      return { windows: {} };
    }),

  getOpenAppIds: () =>
    Object.values(get().windows).map(w => w.appId)

}));
