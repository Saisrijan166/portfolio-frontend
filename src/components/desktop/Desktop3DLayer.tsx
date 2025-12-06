"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, lazy, memo, useEffect, useState } from "react";
import { Preload } from "@react-three/drei";


const NebulaGalaxy = lazy(() => import("./NebulaBackgroundScene"));
const VoxelPCScene = lazy(() => import("./VoxelPC/VoxelPCScene"));

const MemoNebulaGalaxy = memo(NebulaGalaxy);
const MemoVoxelPCScene = memo(VoxelPCScene);

export default function Desktop3DLayer() {
  useEffect(() => {
    Promise.all([
      import("./NebulaBackgroundScene"),
      import("./VoxelPC/VoxelPCScene")
    ])
  }, []);
  
  const [showNebula, setShowNebula] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShowNebula(true), 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]} 
      camera={{ position: [0, 1, 0], fov: 55 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="absolute inset-0"
    >
      <Suspense fallback={<></>}>
        {showNebula && <MemoNebulaGalaxy /> }

        <group position={[0, -0.05, 0]}>
          <MemoVoxelPCScene />
        </group>
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
