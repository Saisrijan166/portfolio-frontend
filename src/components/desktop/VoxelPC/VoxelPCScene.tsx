"use client";

import { Suspense, useState } from "react";
import PCCase from "./PCCase";
import PCMonitor from "./PCMonitor";
import Keyboard from "./Keyboard";
import Cables from "./Cables";
import CameraController from "./CameraController";
import TerminalUI from "./TerminalUI";
import RoundBackground from "./RoundBackground";

import { OrbitControls } from "@react-three/drei";

export default function VoxelPCScene() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight castShadow position={[100, 20, 10]} intensity={3} />

      <Suspense fallback={null}>
        {!zoomed && <RoundBackground position={[-3.4, -0.5, -2.9]} />}
        <group scale={zoomed ? 1 : 1.7}>
          <PCCase zoomed={zoomed} />
          <PCMonitor zoomed={zoomed} setZoomed={setZoomed} />
          <CameraController monitorPos={[0, 1.5, 0]} zoomed={zoomed} />
          <Keyboard zoomed={zoomed} />
          <Cables zoomed={zoomed} />
        </group>
      </Suspense>

      <TerminalUI zoomed={zoomed} />

      <OrbitControls enableZoom={!zoomed} enablePan={!zoomed} />
    </>
  );
}
