"use client";

import { memo} from "react";
import { useFrame } from "@react-three/fiber";
import { animated } from "@react-spring/three";
import { RoundedBox } from "@react-three/drei";

function PCCase() {
  useFrame(() => null);

  return (
    <animated.group position={[-0.18, 0.25, 0]}>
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

export default memo(PCCase);