// src/components/system/SystemVisualEffects.tsx
"use client";

import { useEffect } from "react";
import { useSystemControlsStore } from "@/store/useSystemControlsStore";
import { useSystemTheme } from "@/context/SystemThemeContext";

export default function SystemVisualEffects() {
  const brightness = useSystemControlsStore(s => s.brightness);
  const nightLight = useSystemControlsStore(s => s.nightLight);
  const { theme } = useSystemTheme();

  useEffect(() => {
    const isLight = theme === "light";

    const brightnessValue = brightness / 100;

    const nightLightFilter = nightLight
      ? `
        sepia(${isLight ? 0.35 : 0.4})
        saturate(${isLight ? 0.95 : 0.9})
        hue-rotate(-10deg)
      `
      : "";

    document.documentElement.style.transition =
      "filter 180ms ease-out";

    document.documentElement.style.filter = `
      brightness(${brightnessValue})
      contrast(${isLight ? 1.04 : 1.02})
      ${nightLightFilter}
    `;
  }, [brightness, nightLight, theme]);

  return null;
}
