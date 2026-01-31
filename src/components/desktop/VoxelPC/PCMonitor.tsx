"use client";

import { useDesktopUIStore } from "@/store/useDesktopUIStore";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

import * as THREE from "three";
import ScreenEyes from "./ScreenEyes";
import CameraController from "./CameraController";
import { RoundedBox } from "@react-three/drei";

interface PCMonitorProps {
  zoomed: boolean;
  setZoomed: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function PCMonitor({ zoomed, setZoomed }: PCMonitorProps) {
  const monitorRef = useRef<THREE.Group | null>(null);

  const defaultPos = new THREE.Vector3(0.16, 1.6, 0.16);
  const zoomedPos = new THREE.Vector3(0, 1.6, 0.06);

  useFrame(() => {
    if (!monitorRef.current) return;

    const target = zoomed ? zoomedPos : defaultPos;
    monitorRef.current.position.lerp(target, 0.08);
  });

  const setPCZoomed = useDesktopUIStore((s) => s.setPCZoomed);

  return (
    <group
      ref={monitorRef}
      position={[0.16, 1.6, 0.16]}
      onClick={() => {
        setZoomed(!zoomed);
        setPCZoomed(!zoomed);
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "default")}
    >
      {/* MAIN MONITOR BODY */}
      <RoundedBox
        args={[2.35, 1.8, 1]}
        radius={0.12}
        smoothness={8}
      >
        <meshStandardMaterial
          color={"#f5e6c8"}
          roughness={0.6}
          metalness={0.1}
        />
      </RoundedBox>

      {/* BLACK SCREEN BORDER */}
      <RoundedBox
        position={[0, 0, 0.52]}
        args={[1.9, 1.4, 0.08]}
        radius={0.1}
        smoothness={10}
      >
        <meshStandardMaterial color="#000000" />
      </RoundedBox>

      {/* LCD DISPLAY */}
      <RoundedBox
        position={[0, 0, 0.57]}
        args={[1.78, 1.28, 0.075]}
        radius={0.06}
        smoothness={9}
      >
        <meshStandardMaterial
          color="#0ae0ff"
          emissive="#0ae0ff"
          emissiveIntensity={1}
          opacity={1}
          transparent
        />
      </RoundedBox>

      {/* SCREEN EYES */}
      <group position={[0.03, -0.075, -1]} scale={[3.2, 3.2, 3.2]}>
        <ScreenEyes />
      </group>

      {/*DECORATIONS*/}
      <RoundedBox
        position={[0.65, 1, 0.13]}
        args={[0.3, 0.32, 0.2]}
        radius={0.06}
        smoothness={10}
      >
        <meshStandardMaterial color="#FF7CCB" />
      </RoundedBox>

      <RoundedBox
        position={[0.63, 0.97, 0.15]}
        args={[0.65, 0.16, 0.3]}
        radius={0.06}
        smoothness={10}
      >
        <meshStandardMaterial color="#FF7CCB" />
      </RoundedBox>

      <RoundedBox
        position={[1.1, 0.3, 0.1]}
        args={[0.35, 0.55, 0.2]}
        radius={0.08}
        smoothness={5}
      >
        <meshStandardMaterial color="#867" />
      </RoundedBox>

      <RoundedBox
        position={[-0.7, 1, 0.2]}
        args={[0.3, 0.3, 0.2]}
        radius={0.08}
        smoothness={10}
      >
        <meshStandardMaterial color="#00d0ff" />
      </RoundedBox>

      <RoundedBox
        position={[0.6, -0.82, 0.5]}
        args={[0.25, 0.1, 0.06]}
        radius={0.04}
        smoothness={10}
      >
        <meshStandardMaterial color="#ff70b3" />
      </RoundedBox>

      {/* CAMERA CONTROLLER */}
      <CameraController
        monitorPos={[3, 1.6, 0]}
        zoomed={zoomed}
      />
    </group>
  );
}
