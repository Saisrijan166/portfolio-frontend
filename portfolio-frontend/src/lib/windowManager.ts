// src/lib/windowManager.ts
import { create } from 'zustand';

export type WindowState = {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isOpen: boolean;
  isMinimized?: boolean;
};

type WindowManager = {
  windows: Record<string, WindowState>;
  topZ: number;
  openWindow: (w: WindowState) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  toggleMinimize: (id: string) => void;
  setWindowPosition: (id: string, x: number, y: number) => void;
  setWindowSize: (id: string, width: number, height: number) => void;
};

export const useWindowManager = create<WindowManager>((set, get) => ({
  windows: {},
  topZ: 100,
  openWindow: (w) =>
    set((s) => {
      const z = s.topZ + 1;
      return {
        windows: { ...s.windows, [w.id]: { ...w, zIndex: z, isOpen: true } },
        topZ: z
      };
    }),
  closeWindow: (id) =>
    set((s) => {
      const next = { ...s.windows };
      if (next[id]) next[id].isOpen = false;
      return { windows: next };
    }),
  focusWindow: (id) =>
    set((s) => {
      const z = s.topZ + 1;
      const next = { ...s.windows };
      if (next[id]) next[id].zIndex = z;
      return { windows: next, topZ: z };
    }),
  toggleMinimize: (id) =>
    set((s) => {
      const next = { ...s.windows };
      if (next[id]) next[id].isMinimized = !next[id].isMinimized;
      return { windows: next };
    }),
  setWindowPosition: (id, x, y) =>
    set((s) => {
      const next = { ...s.windows };
      if (next[id]) {
        next[id].x = x;
        next[id].y = y;
      }
      return { windows: next };
    }),
  setWindowSize: (id, width, height) =>
    set((s) => {
      const next = { ...s.windows };
      if (next[id]) {
        next[id].width = width;
        next[id].height = height;
      }
      return { windows: next };
    })
}));
