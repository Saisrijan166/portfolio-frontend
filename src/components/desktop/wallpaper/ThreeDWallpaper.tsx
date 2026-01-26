// src/components/desktop/wallpaper/ThreeDWallpaper.tsx

"use client";

import Desktop3DLayer from "../Desktop3DLayer";
import DesktopVoxelScene from "./3dwallpapers/DesktopVoxelScenebkp";
import NebulaBackground from "./3dwallpapers/NebulaBackgroundwhite";

export default function ThreeDWallpaper({
  id,
}: {
  id: "default" | "voxel" | "nebula";
}) {
  return (
    <div className="absolute inset-0 z-[0]">
      {id === "default" && <Desktop3DLayer />}
      {id === "voxel" && <DesktopVoxelScene />}
      {id === "nebula" && <NebulaBackground />}
    </div>
  );
}
