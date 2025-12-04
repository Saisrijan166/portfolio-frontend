"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";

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

    kbRef.current.position.lerp(originalPos.current, 0.1);
  });

  // Helper function to generate voxel keys
  const keys = [];
  const rows = 4;
  const cols = 12;
  const keySize = 0.12;
  const spacing = 0.15;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      keys.push(
        <RoundedBox
          key={`key-${r}-${c}`}
          args={[keySize, keySize * 0.9, keySize]}
          radius={0.04}
          smoothness={9}
          position={[
            c * spacing - (cols * spacing) / 2 + 0.54,
            0.09,
            r * spacing - 0,
          ]}
        >
          <meshStandardMaterial
            color="#b5b5b5"
            roughness={0.8}
            metalness={0.1}
          />
        </RoundedBox>
      );
    }
  }

  return (
    <group ref={kbRef} position={[-0.05, -1, 1.6]}>

      {/* --- KEYBOARD BASE (smooth beige) --- */}
      <RoundedBox
        args={[2, 0.2, 0.8]}
        radius={0.08}
        smoothness={6}
        position={[-0.2, 0.15, 0]}
      >
        <meshStandardMaterial color="#f5e6c8" />
      </RoundedBox>

      {/* --- KEYS GRID --- */}
      <group position={[-0.6, 0.18, -0.16]}>
        {keys}
      </group>

      {/* --- UNDER SHADOW DARK STRIP (smooth edges) --- */}
      <RoundedBox
        args={[3, 0.05, 1.5]}
        radius={0.03}
        smoothness={9}
        position={[-0.3, 0.12, 0]}
      >
        <meshStandardMaterial color="#2a2a2a" />
      </RoundedBox>
    </group>
  );
}
