"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import NebulaGalaxy from "./NebulaBackgroundScene";
import VoxelPCScene from "./VoxelPC/VoxelPCScene";

export default function Desktop3DLayer() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1, 0], fov: 55 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="absolute inset-0"
    >
      <Suspense fallback={null}>
        {/* BACKGROUND */}
        <NebulaGalaxy />

        {/* PC (foreground) */}
        <group position={[0, -0.05, 0]}>
          <VoxelPCScene />
        </group>
      </Suspense>
    </Canvas>
  );
}
