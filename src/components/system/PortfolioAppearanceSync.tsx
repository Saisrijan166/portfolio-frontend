"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useSystemTheme } from "@/context/SystemThemeContext";
import { normalizeTheme, normalizeWallpaperSettings } from "@/lib/appearanceSettings";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useDeviceType } from "@/hooks";

export default function PortfolioAppearanceSync() {
  const { data, loaded } = usePortfolio();
  const { hydrateTheme } = useSystemTheme();
  const hydrateWallpapers = useSettingsStore((state) => state.hydrateWallpapers);
  const savedTheme = data?.appearance?.theme;
  const savedWallpaper = data?.appearance?.wallpaper;
  const savedMobileWallpaper = data?.appearance?.mobileWallpaper;
  const lastAppliedRef = useRef<string | null>(null);
  const { isMobile } = useDeviceType();

  useEffect(() => {
    if (!loaded) {
      return;
    }

    const nextSignature = JSON.stringify({
      theme: savedTheme ?? null,
      wallpaper: savedWallpaper ?? null,
      mobileWallpaper: savedMobileWallpaper ?? null,
    });

    if (lastAppliedRef.current === nextSignature) {
      return;
    }

    lastAppliedRef.current = nextSignature;
    hydrateTheme(normalizeTheme(savedTheme));

    const desktopWp = normalizeWallpaperSettings(savedWallpaper);
    const mobileWp = normalizeWallpaperSettings(savedMobileWallpaper);
    hydrateWallpapers(desktopWp, mobileWp);
  }, [loaded, savedTheme, savedWallpaper, savedMobileWallpaper]);

  // Keep the active `wallpaper` in sync with the current device type.
  // No guard needed — setting the same value is a no-op in Zustand.
  const activeWallpaper = useSettingsStore((state) =>
    isMobile ? state.mobileWallpaper : state.desktopWallpaper
  );

  useEffect(() => {
    useSettingsStore.setState({ wallpaper: activeWallpaper });
  }, [isMobile, activeWallpaper]);

  return null;
}
