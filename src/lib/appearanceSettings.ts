"use client";

import type { AppearanceSettingsDto, WallpaperSettingsDto } from "@/lib/portfolio.types";
import { THEMES, type SystemTheme } from "@/lib/themes";
import type { WallpaperType } from "@/store/useSettingsStore";

const VALID_THREE_D_WALLPAPERS = new Set(["default", "blocks", "cosmic-mist", "nebulon"]);

export function isSystemTheme(value: string | null | undefined): value is SystemTheme {
  return !!value && value in THEMES;
}

export function normalizeTheme(value: string | null | undefined): SystemTheme {
  return isSystemTheme(value) ? value : "light";
}

export function normalizeWallpaperSettings(
  wallpaper: WallpaperSettingsDto | null | undefined
): WallpaperType {
  if (wallpaper?.kind === "image" && wallpaper.src?.trim()) {
    return {
      kind: "image",
      src: wallpaper.src.trim(),
      isLight: wallpaper.isLight ?? false,
    };
  }

  if (
    wallpaper?.kind === "3d" &&
    wallpaper.id &&
    VALID_THREE_D_WALLPAPERS.has(wallpaper.id)
  ) {
    return {
      kind: "3d",
      id: wallpaper.id,
      isLight: wallpaper.isLight ?? (wallpaper.id === "cosmic-mist"),
    };
  }

  return {
    kind: "3d",
    id: "default",
    isLight: false,
  };
}

function wallpaperToDto(wallpaper: WallpaperType): {
  kind: string;
  src?: string;
  id?: string;
  isLight: boolean;
} {
  return wallpaper.kind === "image"
    ? {
      kind: "image",
      src: wallpaper.src,
      isLight: wallpaper.isLight ?? false,
    }
    : {
      kind: "3d",
      id: wallpaper.id,
      isLight: wallpaper.isLight ?? false,
    };
}

export function buildAppearancePayload(
  theme: SystemTheme,
  desktopWallpaper: WallpaperType,
  mobileWallpaper: WallpaperType
): AppearanceSettingsDto {
  return {
    theme,
    wallpaper: wallpaperToDto(desktopWallpaper) as AppearanceSettingsDto["wallpaper"],
    mobileWallpaper: wallpaperToDto(mobileWallpaper) as AppearanceSettingsDto["mobileWallpaper"],
  };
}
