"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import Joystick from "./Joystick";

export default function BaseAndCables({ zoomed }: { zoomed: boolean }) {
  const baseRef = useRef<any>(null);

  useFrame(({ clock }) => {
    if (!baseRef.current) return;
    if (zoomed) {
      baseRef.current.position.y = 0.05 * Math.sin(clock.elapsedTime * 1.5);
    }
  });

  return (
    <group ref={baseRef} position={[-0.1, 0, 0]}>

      {/* BASE */}
      <RoundedBox args={[2.5, 0.7, 1.4]} radius={0.08} smoothness={10} position={[-0.1, -0.25, 0]}>
        <meshStandardMaterial color="#f5e6c8" />
      </RoundedBox>

      {/* SMALL GRAY BLOCK LEFT */}
      <RoundedBox args={[0.4, 0.35, 0.03]} radius={0.02} smoothness={5} position={[-0.8, -0.2, 0.8]}>
        <meshStandardMaterial color="#b5b5b5" />
      </RoundedBox>

      {/* PINK BLOCK */}
      <RoundedBox args={[0.25, 0.08, 0.1]} radius={0.03} smoothness={5} position={[-0.13, -0.2, 0.8]}>
        <meshStandardMaterial color="#ff70b3" />
      </RoundedBox>

      {/* BLACK BAR */}
      <RoundedBox args={[0.7, 0.06, 0.04]} radius={0.02} smoothness={5} position={[0.5, -0.2, 0.8]}>
        <meshStandardMaterial color="#2b2b2b" />
      </RoundedBox>

      {/* LEFT TOP CABLE */}
      <RoundedBox args={[1, 0.05, 0.25]} radius={0.03} smoothness={8} position={[-1.1, 0.18, -0]}>
        <meshStandardMaterial color="#2b2b2b" />
      </RoundedBox>

      {/* LEFT VERTICAL CABLE */}
      <RoundedBox args={[0.08, 0.05, 1.5]} radius={0.07} smoothness={9} position={[-1.80, 0, 0.3]}>
        <meshStandardMaterial color="#2b2b2b" />
      </RoundedBox>

      {/* JOYSTICK */}
      <group position={[-1.4, 0.2, 1.7]}>
        <Joystick zoomed={zoomed} />
      </group>
      
      {/* RIGHT TOP CABLE */}
      <RoundedBox args={[1.1, 0.05, 0.25]} radius={0.02} smoothness={5} position={[1, 0.2, -0.6]}>
        <meshStandardMaterial color="#2b2b2b" />
      </RoundedBox>

      {/* BOTTOM CONNECTING BAR */}
      <RoundedBox args={[0.8, 0.05, 0.25]} radius={0.02} smoothness={4} position={[1.88, 0.21, -0.28]}>
        <meshStandardMaterial color="#2b2b2b" />
      </RoundedBox>

      {/* RIGHT VERTICAL CABLE */}
      <RoundedBox args={[0.2, 0.05, 2.2]} radius={0.03} smoothness={4} position={[1.8, -0.3, -0.28]}>
        <meshStandardMaterial color="#2b2b2b" />
      </RoundedBox>

      {/* CYAN MODULE BLOCK */}
      <RoundedBox args={[0.18, 0.18, 0.18]} radius={0.05} smoothness={5} position={[2.1, 0.13, 1.8]}>
        <meshStandardMaterial color="#00d0ff" />
      </RoundedBox>

      {/* PINK MODULE BLOCK */}
      <RoundedBox args={[0.18, 0.18, 0.18]} radius={0.05} smoothness={5} position={[2.3, 0.14, 1.8]}>
        <meshStandardMaterial color="#ff70b3" />
      </RoundedBox>

      <RoundedBox
        position={[0.96, -0.18, 0.05]}
        args={[0.6, 0.7, 0.2]}
        radius={0.09}
        smoothness={9}
      >
        <meshStandardMaterial color="#e3414b" />
      </RoundedBox>
      
    </group>
  );
}
