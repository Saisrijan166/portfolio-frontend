"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { normalizeTheme, normalizeWallpaperSettings } from "@/lib/appearanceSettings";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function PortfolioAppearanceSync() {
  const { data, loaded } = usePortfolio();
  const { hydrateTheme } = useSystemTheme();
  const hydrateWallpaper = useSettingsStore((state) => state.hydrateWallpaper);
  const savedTheme = data?.appearance?.theme;
  const savedWallpaper = data?.appearance?.wallpaper;
  const lastAppliedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!loaded) {
      return;
    }

    const nextSignature = JSON.stringify({
      theme: savedTheme ?? null,
      wallpaper: savedWallpaper ?? null,
    });

    if (lastAppliedRef.current === nextSignature) {
      return;
    }

    lastAppliedRef.current = nextSignature;
    hydrateTheme(normalizeTheme(savedTheme));
    hydrateWallpaper(normalizeWallpaperSettings(savedWallpaper));
  }, [loaded, savedTheme, savedWallpaper]);

  return null;
}
