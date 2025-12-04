"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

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
      <RoundedBox
        args={[0.25, 0.06, 0.25]}
        radius={0.03}
        smoothness={6}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial color="#1a1a1a" />
      </RoundedBox>

      {/* VOXEL STICK */}
      <group ref={stickRef} position={[0, 0.13, 0]}>
        <RoundedBox
          args={[0.06, 0.4, 0.06]}
          radius={0.02}
          smoothness={6}
          position={[0, 0.15, 0]}
        >
          <meshStandardMaterial color="#222" />
        </RoundedBox>

        {/* JOYSTICK HEAD — cube */}
        <RoundedBox
          args={[0.14, 0.14, 0.12]}
          radius={0.04}
          smoothness={6}
          position={[0, 0.34, 0]}
        >
          <meshStandardMaterial color="#444" />
        </RoundedBox>

        {/* Highlight top voxel */}
        <RoundedBox
          args={[0.10, 0.02, 0.10]}
          radius={0.01}
          smoothness={4}
          position={[0, 0.40, 0]}
        >
          <meshStandardMaterial color="#777" />
        </RoundedBox>
      </group>
    </group>
  );
}
