"use client";

import { Suspense, useState } from "react";
import PCCase from "./PCCase";
import PCMonitor from "./PCMonitor";
import Keyboard from "./Keyboard";
import Joystick from "./Joystick";
import Cables from "./Cables";
import CameraController from "./CameraController";
import TerminalUI from "./TerminalUI";

import { OrbitControls } from "@react-three/drei";

export default function VoxelPCScene() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight castShadow position={[100, 20, 10]} intensity={3} />

      <Suspense fallback={null}>
        <PCCase zoomed={zoomed} />
        <PCMonitor zoomed={zoomed} setZoomed={setZoomed} />
        <CameraController monitorPos={[0, 1.5, 0]} zoomed={zoomed} />
        <Keyboard zoomed={zoomed} />
        <Cables zoomed={zoomed} />
      </Suspense>

      <TerminalUI zoomed={zoomed} />

      <OrbitControls enableZoom={!zoomed} enablePan={!zoomed} />
    </>
  );
}
