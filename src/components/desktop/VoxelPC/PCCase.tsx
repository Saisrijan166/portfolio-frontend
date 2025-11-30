"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { animated, useSpring } from "@react-spring/three";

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
    <animated.mesh ref={meshRef} position={[-0.15, 0.25, 0]} scale={scale}>
      <boxGeometry args={[1.4, 0.3, 0.8]} />
      <meshStandardMaterial color="#888" />
    </animated.mesh>
  );
}
