// src/lib/WindowLayoutMetrics.ts

import {
  DOCK_WIDTH,
  TOPBAR_HEIGHT,
  M_TOPBAR_HEIGHT,
  M_DOCK_HEIGHT
} from "@/lib/constants";

import { WindowInstance, WindowLayoutMetrics } from "@/lib/types";

type Args = {
  win: WindowInstance;
  isMobile: boolean;
  maximized: boolean;
};

export function resolveWindowLayout({ win, isMobile, maximized }: Args) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 0;
  const vh = typeof window !== "undefined" ? window.innerHeight : 0;

  const leftOffset = isMobile ? 0 : DOCK_WIDTH;
  const topOffset = isMobile ? M_TOPBAR_HEIGHT : TOPBAR_HEIGHT;
  const bottomOffset = isMobile ? M_DOCK_HEIGHT : 0;

  const availableWidth = vw - leftOffset;
  const availableHeight = vh - topOffset - bottomOffset;

  const metrics: WindowLayoutMetrics = {
    leftOffset,
    topOffset,
    bottomOffset,
    availableWidth,
    availableHeight,
    isMobile,
    maximized
  };

  const style = maximized
    ? {
      left: leftOffset,
      top: topOffset,
      bottom: isMobile ? bottomOffset : undefined,
      width: availableWidth,
      height: isMobile ? undefined : availableHeight
    }
    : {
      left: win.x,
      top: win.y,
      width: win.width,
      height: win.height
    };

  return { style, metrics };
}
