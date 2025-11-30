"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Joystick({ zoomed }: { zoomed: boolean }) {
  const stickRef = useRef<any>(null);

  useFrame(({ clock }) => {
    if (!stickRef.current) return;

    // subtle voxel wobble
    if (zoomed) {
      stickRef.current.rotation.x = 0.08 * Math.sin(clock.elapsedTime * 3);
      stickRef.current.rotation.z = 0.08 * Math.cos(clock.elapsedTime * 3);
    } else {
      stickRef.current.rotation.x = 0;
      stickRef.current.rotation.z = 0;
    }
  });

  return (
    <group>
      {/* BASE BLOCK */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.25, 0.06, 0.25]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* VOXEL STICK */}
      <group ref={stickRef} position={[0, 0.13, 0]}>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.06, 0.4, 0.06]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        {/* JOYSTICK HEAD — voxel cube */}
        <mesh position={[0, 0.33, 0]}>
          <boxGeometry args={[0.14, 0.14, 0.12]} />
          <meshStandardMaterial color="#444" />
        </mesh>

        {/* Highlight top voxel to match reference */}
        <mesh position={[0, 0.40, 0]}>
          <boxGeometry args={[0.10, 0.02, 0.10]} />
          <meshStandardMaterial color="#777" />
        </mesh>
      </group>
    </group>
  );
}
