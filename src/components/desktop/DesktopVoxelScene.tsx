"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const VoxelSceneFull = dynamic(() => import("./wallpaper/3dwallpapers/DesktopVoxelScenebkp"), { ssr: false });
// const VoxelFallback = dynamic(() => import("./voxel/VoxelFallback"), { ssr: false });

export default function DesktopVoxelScene() {
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const isMobile = window.innerWidth < 900 || /Mobi|Android/i.test(navigator.userAgent);

    const connection = (navigator as any).connection;
    const lowPower = connection?.saveData || connection?.effectiveType === "2g";

    if (isMobile || lowPower) {
      setUseFallback(true);
    }
  }, []);

  return (
    <>
      {<VoxelSceneFull />}
    </>
  );
}
