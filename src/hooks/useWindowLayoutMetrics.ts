// src/hooks/useWindowLayoutMetrics.ts

"use client";

import { useWindowManager } from "@/lib/windowManager";
import { resolveWindowLayout } from "@/lib/WindowLayoutMetrics";
import { useDeviceType } from "@/hooks";

export function useWindowLayoutMetrics(appId: string) {
  const { isMobile } = useDeviceType();

  const win = useWindowManager(
    (s) => Object.values(s.windows).find(w => w.appId === appId)
  );

  if (!win) return null;

  const maximized = win.maximized || isMobile;

  const { style, metrics } = resolveWindowLayout({
    win,
    isMobile,
    maximized
  });

  return {
    win,
    style,
    metrics,
    maximized
  };
}
