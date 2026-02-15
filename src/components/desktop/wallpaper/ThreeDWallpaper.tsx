// src/components/desktop/wallpaper/ThreeDWallpaper.tsx

"use client";

import { lazy, Suspense } from "react";
import LoaderOverlay from "@/components/system/LoaderOverlay";

const Desktop3DLayer = lazy(() => import("../Desktop3DLayer"));
const BlocksBG = lazy(() => import("./3dwallpapers/BlocksBG"));
const CosmicMistBG = lazy(() => import("./3dwallpapers/CosmicMistBG"));
const NebulonBG = lazy(() => import("./3dwallpapers/NebulonBG"));

export default function ThreeDWallpaper({
  id,
}: {
  id: "default" | "blocks" | "cosmic-mist" | "nebulon";
}) {

  return (
    <Suspense fallback={<LoaderOverlay show={true} size="lg" label="Loading wallpaper..." />}>
      <div className="absolute inset-0">
        {id === "default" && <Desktop3DLayer />}
        {id === "blocks" && <BlocksBG />}
        {id === "cosmic-mist" && <CosmicMistBG />}
        {id === "nebulon" && <NebulonBG />}
      </div>
    </Suspense>

  );
}
