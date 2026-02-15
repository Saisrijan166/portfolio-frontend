// src/components/desktop/wallpaper/WallpaperLayer.tsx

"use client";

import { Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSettingsStore } from "@/store/useSettingsStore";
import ImageWallpaper from "./ImageWallpaper";
import ThreeDWallpaper from "./ThreeDWallpaper";
import LoaderOverlay from "@/components/system/LoaderOverlay";

export default function WallpaperLayer() {
  const { wallpaper } = useSettingsStore();

  return (
    <div className="absolute inset-0 z-[0] overflow-hidden bg-[var(--os-bg)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={JSON.stringify(wallpaper)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Suspense
            fallback={
              <LoaderOverlay show={true} size="lg" label="Loading wallpaper..." />
            }
          >
            {wallpaper.kind === "image" && (
              <ImageWallpaper src={wallpaper.src} />
            )}

            {wallpaper.kind === "3d" && (
              <ThreeDWallpaper id={wallpaper.id} />
            )}
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
