// src/lib/windowManager.ts
import { create } from "zustand";
import { windowRegistry } from "./windowRegistry";
import { windowSizeMap } from "@/data/windowSize";

export type WindowInstance = {
  id: string;
  appId: string;

  x: number;
  y: number;
  width: number;
  height: number;

  // REQUIRED for restore
  prev?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };

  zIndex: number;
  minimized: boolean;
  maximized: boolean;
};

type Store = {
  windows: Record<string, WindowInstance>;
  topZ: number;

  open: (appId: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  maximize: (id: string) => void;
  move: (id: string, x: number, y: number) => void;
  resize: (id: string, w: number, h: number) => void;
};

const clamp = (val: number, min: number, max: number) =>
  Math.min(Math.max(val, min), max);

export const useWindowManager = create<Store>((set, get) => ({
  windows: {},
  topZ: 10,

  open: (appId) =>
    set((s) => {
      if (!windowRegistry[appId]) return s;

      const id = `win-${appId}`;
      if (s.windows[id]) {
        const win = s.windows[id];
        win.minimized = false;
        get().focus(id);
        return { windows: { ...s.windows } };
      }

      const z = s.topZ + 1;
      const isMobile = typeof window !== "undefined" && window.innerWidth <= 640;
      const isTablet = typeof window !== "undefined" && window.innerWidth <= 1024;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const sizeConfig = windowSizeMap[appId];

      const width = sizeConfig
        ? Math.max(sizeConfig.defaultSize.width * vw, sizeConfig.minSize?.width ?? 360)
        : Math.min(vw * 0.7, 800);

      const height = sizeConfig
        ? Math.max(sizeConfig.defaultSize.height * vh, sizeConfig.minSize?.height ?? 300)
        : Math.min(vh * 0.6, 500);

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
            maximized: isMobile
          }
        }
      };
    }),

  minimize: (id) =>
    set((s) => {
      const w = { ...s.windows };
      if (!w[id]) return s;

      w[id].minimized = true;
      // w[id].maximized = false;

      return { windows: w };
    }),

  maximize: (id) =>
    set((s) => {
      const w = { ...s.windows };
      const win = w[id];
      if (!win) return s;

      if (!win.maximized) {
        // ENTER MAXIMIZE
        win.prev = {
          x: win.x,
          y: win.y,
          width: win.width,
          height: win.height
        };

        win.maximized = true;
        win.minimized = false;
      } else {
        // RESTORE
        if (win.prev) {
          win.x = win.prev.x;
          win.y = win.prev.y;
          win.width = win.prev.width;
          win.height = win.prev.height;
        }

        win.maximized = false;
      }

      return { windows: w };
    }),

  close: (id) =>
    set((s) => {
      const w = { ...s.windows };
      delete w[id];
      return { windows: w };
    }),

  focus: (id) =>
    set((s) => {
      const z = s.topZ + 1;
      const w = { ...s.windows };
      if (w[id]) w[id].zIndex = z;
      return { windows: w, topZ: z };
    }),

  move: (id, x, y) =>
    set((s) => {
      const w = { ...s.windows };
      const win = w[id];
      if (!win) return s;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      win.x = clamp(x, 0, vw - 120);
      win.y = clamp(y, 0, vh - 80);

      return { windows: w };
    }),


  resize: (id, width, height) =>
    set((s) => {
      const w = { ...s.windows };
      if (w[id]) Object.assign(w[id], { width, height });
      return { windows: w };
    })
}));
