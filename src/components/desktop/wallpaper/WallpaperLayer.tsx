// src/components/desktop/wallpaper/WallpaperLayer.tsx

"use client";

import { useSettingsStore } from "@/store/useSettingsStore";
import ImageWallpaper from "./ImageWallpaper";
import ThreeDWallpaper from "./ThreeDWallpaper";

export default function WallpaperLayer() {
  const { wallpaper } = useSettingsStore();

  if (wallpaper.kind === "image") {
    return (
      <ImageWallpaper
        src={wallpaper.src}
      />
    );
  }

  if (wallpaper.kind === "3d") {
    return <ThreeDWallpaper id={wallpaper.id} />;
  }

  return null;
}
