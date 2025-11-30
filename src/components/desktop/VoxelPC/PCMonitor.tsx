"use client";

import { useRef } from "react";
import * as THREE from "three";
import ScreenEyes from "./ScreenEyes";
import CameraController from "./CameraController";

export default function PCMonitor({ zoomed, setZoomed }) {
  const monitorRef = useRef<any>(null);

  return (
    <group
      ref={monitorRef}
      position={[0, 1.6, 0]}
      onClick={() => setZoomed(!zoomed)}
    >
      <mesh>
        <boxGeometry args={[2.3, 1.8, 1]} />
        <meshStandardMaterial
          color={"#f5e6c8"}
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>

      <mesh position={[0, 0, 0.52]}>
        <boxGeometry args={[1.9, 1.4, 0.08]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      <mesh position={[0, 0, 0.57]}>
        <planeGeometry args={[1.78, 1.28]} />
        <meshStandardMaterial
          color="#0ae0ff"
          emissive="#0ae0ff"
          emissiveIntensity={1}
          opacity={1}
          transparent
        />
      </mesh>

      <group position={[0, -0.07, -1]} scale={[3.2, 3.2, 3.2]}>
        <ScreenEyes />
      </group>
      
      <mesh position={[0.42, 1, 0.13]}>
        <boxGeometry args={[0.3, 0.17, 0.2]} />
        <meshStandardMaterial color="#FF7CCB" />
      </mesh>
      <mesh position={[0.65, 1, 0.1]}>
        <boxGeometry args={[0.3, 0.42, 0.2]} />
        <meshStandardMaterial color="#FF7CCB" />
      </mesh>
      <mesh position={[0.8, 1, 0.1]}>
        <boxGeometry args={[0.3, 0.2, 0.2]} />
        <meshStandardMaterial color="#FF7CCB" />
      </mesh>

      <mesh position={[1.1, 0.3, 0.1]}>
        <boxGeometry args={[0.3, 0.55, 0.2]} />
        <meshStandardMaterial color="#867" />
      </mesh>

      <mesh position={[1.1, -1.8, 0.1]}>
        <boxGeometry args={[0.3, 0.7, 0.2]} />
        <meshStandardMaterial color="#e3414b" />
      </mesh>

      <mesh position={[-0.8, 1, 0.1]}>
        <boxGeometry args={[0.3, 0.3, 0.2]} />
        <meshStandardMaterial color="#00d0ff" />
      </mesh>

      <mesh position={[0.6, -0.82, 0.5]}>
        <boxGeometry args={[0.25, 0.1, 0.06]} />
        <meshStandardMaterial color="#ff70b3" />
      </mesh>

      <CameraController
        monitorPos={[0, 1.6, 0]}
        zoomed={zoomed}
        setZoomed={setZoomed}
      />
    </group>
  );
}
