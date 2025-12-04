"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { animated, useSpring } from "@react-spring/three";
import { RoundedBox } from "@react-three/drei";

export default function PCCase({ zoomed }: { zoomed: boolean }) {
  const meshRef = useRef<any>(null);

  const { scale } = useSpring({
    scale: zoomed ? 1.02 : 1,
    config: { mass: 1, tension: 120, friction: 14 },
  });

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = 0.01 * Math.sin(clock.elapsedTime);
  });

  return (
    <animated.group ref={meshRef} scale={scale} position={[-0.18, 0.25, 0]}>
      <RoundedBox
        args={[1.5, 0.35, 0.7]}
        radius={0.08}
        smoothness={6}
      >
        <meshStandardMaterial color="#888" />
      </RoundedBox>
    </animated.group>
  );
}
