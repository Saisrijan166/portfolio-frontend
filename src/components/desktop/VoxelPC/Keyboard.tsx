"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Keyboard({ zoomed }: { zoomed: boolean }) {
  const kbRef = useRef<THREE.Group>(null);

  // store original position
  const originalPos = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    if (kbRef.current && !originalPos.current) {
      originalPos.current = kbRef.current.position.clone();
    }
  }, []);

  useFrame(({ clock }) => {
    if (!kbRef.current || !originalPos.current) return;

    if (zoomed) {
      // floating animation
      kbRef.current.position.y =
        originalPos.current.y + 0.04 * Math.sin(clock.elapsedTime * 2);
    } else {
      // smoothly return to original position
      kbRef.current.position.lerp(originalPos.current, 0.1);
    }
  });

  // Helper function to generate voxel keys
  const keys = [];
  const rows = 4;
  const cols = 12;
  const keySize = 0.12;
  const spacing = 0.14;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      keys.push(
        <mesh
          key={`key-${r}-${c}`}
          position={[
            c * spacing - (cols * spacing) / 2 + 0.52,
            0.09,
            r * spacing - 0,
          ]}
        >
          <boxGeometry args={[keySize, keySize * 0.9, keySize]} />
          <meshStandardMaterial
            color="#b5b5b5"
            roughness={0.6}
            metalness={0.1}
          />
        </mesh>
      );
    }
  }

  return (
    <group ref={kbRef} position={[-0.05, -1, 1.6]}>

      {/* --- KEYBOARD BASE (beige voxel) --- */}
      <mesh position={[-0.2, 0.15, 0]}>
        <boxGeometry args={[2, 0.2, 0.8]} />
        <meshStandardMaterial color="#f5e6c8" />
      </mesh>

      {/* --- KEYS GRID --- */}
      <group position={[-0.6, 0.18, -0.18]}>
        {keys}
      </group>

      {/* --- UNDER SHADOW DARK STRIP --- */}
      <mesh position={[-0.3, 0.12, 0]}>
        <boxGeometry args={[3, 0.05, 1.5]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
    </group>
  );
}
