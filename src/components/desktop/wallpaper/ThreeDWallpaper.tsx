// src/components/desktop/wallpaper/ThreeDWallpaper.tsx

"use client";

import { lazy, Suspense } from "react";
import LoaderOverlay from "@/components/system/LoaderOverlay";

const Desktop3DLayer = lazy(() => import("../Desktop3DLayer"));
const DesktopVoxelScene = lazy(() => import("./3dwallpapers/DesktopVoxelScenebkp"));
const NebulaBackground = lazy(() => import("./3dwallpapers/NebulaBackgroundwhite"));

export default function ThreeDWallpaper({
  id,
}: {
  id: "default" | "voxel" | "nebula";
}) {

  return (
    <Suspense fallback={<LoaderOverlay show={true} label="Loading wallpaper..." />}>
      <div className="absolute inset-0 z-[0]">
        {id === "default" && <Desktop3DLayer />}
        {id === "voxel" && <DesktopVoxelScene />}
        {id === "nebula" && <NebulaBackground />}
      </div>
    </Suspense>

  );
}
