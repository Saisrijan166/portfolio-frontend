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
