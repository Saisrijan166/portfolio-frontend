"use client";

import { Suspense, useState, useEffect, lazy, memo } from "react";
const PCCase = lazy(() => import("./PCCase"));
const PCMonitor = lazy(() => import("./PCMonitor"));
const Keyboard = lazy(() => import("./Keyboard"));
const Cables = lazy(() => import("./Cables"));
const CameraController = lazy(() => import("./CameraController"));
// const TerminalUI = lazy(() => import("./TerminalUI"));
import RoundBackground from "./RoundBackground";

const MemoPCCase = memo(PCCase);
const MemoKeyboard = memo(Keyboard);
const MemoCables = memo(Cables);
const MemoPCMonitor = memo(PCMonitor);
const MemoCameraController = memo(CameraController);

export default function VoxelPCScene() {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    Promise.all([
      import("./PCCase"),
      import("./Keyboard"),
      import("./Cables"),
      import("./PCMonitor"),
      import("./CameraController"),
      import("./RoundBackground")
    ]);
  }, []);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight castShadow position={[100, 20, 10]} intensity={3} />

      <Suspense fallback={<></>}>
        <group visible={!zoomed} >
          <RoundBackground position={[-3.4, -0.5, -2.9]}/>
        </group>
        <group scale={zoomed ? 1 : 1.7}>
          <MemoPCMonitor zoomed={zoomed} setZoomed={setZoomed} />
          <group visible={!zoomed} >          
            <MemoPCCase/>
            <MemoKeyboard/>
            <MemoCables/>
          </group>
          
          <MemoCameraController monitorPos={[0, 1.5, 0]} zoomed={zoomed} />
        </group>
      </Suspense>

      {/* <TerminalUI zoomed={zoomed} /> */}
    </>
  );
}
