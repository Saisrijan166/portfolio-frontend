"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import Joystick from "./Joystick"

export default function BaseAndCables({ zoomed }: { zoomed: boolean }) {
  const baseRef = useRef<any>(null);

  useFrame(({ clock }) => {
    if (!baseRef.current) return;
    if (zoomed) {
      baseRef.current.position.y = 0.05 * Math.sin(clock.elapsedTime * 1.5);
    }
  });

  return (
    <group ref={baseRef} position={[0, 0, 0]}>
     

<mesh position={[-0.1, -0.25, 0]}>
        <boxGeometry args={[2.4, 0.7, 1.5]} />
        <meshStandardMaterial color="#f5e6c8" />
      </mesh>

      <mesh position={[-0.8, -0.2, 0.8]}>
        <boxGeometry args={[0.4, 0.35, 0.03]} />
        <meshStandardMaterial color="#b5b5b5" />
      </mesh>

      <mesh position={[-0.13, -0.2, 0.8]}>
        <boxGeometry args={[0.25, 0.08, 0.1]} />
        <meshStandardMaterial color="#ff70b3" />
      </mesh>

      <mesh position={[0.5, -0.2, 0.8]}>
        <boxGeometry args={[0.7, 0.06, 0.04]} />
        <meshStandardMaterial color="#2b2b2b" />
      </mesh>

      {/* LEFT TOP CABLE (L-shaped) */}
      <mesh position={[-1.1, 0.18, -0]}>
        <boxGeometry args={[1, 0.05, 0.25]} />
        <meshStandardMaterial color="#2b2b2b" />
      </mesh>

      {/* LEFT VERTICAL DOWN CABLE */}
      <mesh position={[-1.80, 0, 0.3]}>
        <boxGeometry args={[0.12, 0.05, 1.5]} />
        <meshStandardMaterial color="#2b2b2b" />
      </mesh>

       {/* LEFT MODULE RED BLOCK */}
      <mesh position={[-2.0, 0.25, -1.1]}>
        <boxGeometry args={[0.18, 0.18, 0.18]} />
        <meshStandardMaterial color="#ff4d4d" />
      </mesh>

      <group position={[-1.5, 0.2, 1.7]}>
        <Joystick zoomed={zoomed} />
      </group>

      {/* Bottom connecting bar */}
      <mesh position={[0, 0.02, -1.1]}>
        <boxGeometry args={[3, 0.05, 0.25]} />
        <meshStandardMaterial color="#2b2b2b" />
      </mesh>
      
      {/* RIGHT TOP CABLE (straight) */}
      <mesh position={[1.85, 0.12, -0.6]}>
        <boxGeometry args={[0.8,0.05, 0.25]} />
        <meshStandardMaterial color="#2b2b2b" />
      </mesh>

      {/* RIGHT VERTICAL DOWN CABLE */}
      <mesh position={[1.9, -0.3, -0.05]}>
        <boxGeometry args={[0.2, 0.05, 3]} />
        <meshStandardMaterial color="#2b2b2b" />
      </mesh>

      {/* RIGHT MODULE CYAN BLOCK */}
      <mesh position={[2.25, 0.15, 2]}>
        <boxGeometry args={[0.18, 0.18, 0.18]} />
        <meshStandardMaterial color="#00d0ff" />
      </mesh>

      {/* RIGHT MODULE PINK BLOCK */}
      <mesh position={[2.45, 0.15, 2]}>
        <boxGeometry args={[0.18, 0.18, 0.18]} />
        <meshStandardMaterial color="#ff70b3" />
      </mesh>
    </group>
  );
}
