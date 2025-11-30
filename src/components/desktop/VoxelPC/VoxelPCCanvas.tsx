"use client";

import { Canvas } from "@react-three/fiber";
import VoxelPCScene from "./VoxelPCScene";

export default function VoxelPCCanvas() {
  return (
    <Canvas
      shadows
      camera={{ position: [10, 8, 15], fov: 50 }}
      className="w-full h-full"
    >
      <VoxelPCScene />
    </Canvas>
  );
}
