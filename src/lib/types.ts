// src/lib/types.ts

export interface DockItem {
  id: string;
  title: string;
  icon: string;
  appWindowId?: string;
};

export interface DockShowApps {
  id: string;
  title: string;
  icon: string;
  appWindowId?: string;
};

export type WindowInstance = {
  id: string;
  appId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
};

export type WindowManagerFns = {
  open: (appId: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  maximize: (id: string) => void;
  restoreDown: (id: string) => void;
  move: (id: string, x: number, y: number) => void;
  getRunningApps: () => void;
  getActiveApps: () => void;
  minimizeAll: () => void;
};

export type WindowSizeConfig = {
  defaultSize: {
    width: number;
    height: number;
  };
  minSize?: {
    width: number;
    height: number;
  };
};

export type WindowLayoutMetrics = {
  leftOffset: number;
  topOffset: number;
  bottomOffset?: number;
  availableWidth: number;
  availableHeight: number;
  isMobile: boolean;
  maximized: boolean;
};
