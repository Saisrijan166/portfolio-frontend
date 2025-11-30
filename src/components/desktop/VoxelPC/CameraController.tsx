"use client";

import { useThree, useFrame } from "@react-three/fiber";
import { useSpring, a } from "@react-spring/three";

export default function CameraController({
  monitorPos,
  zoomed,
}: {
  monitorPos: [number, number, number];
  zoomed: boolean;
}) {
  const { camera } = useThree();

  // spring for smooth camera position
  const spring = useSpring({
    to: {
      x: zoomed ? monitorPos[0] : 10,
      y: zoomed ? monitorPos[1] + 0.5 : 8,
      z: zoomed ? monitorPos[2] + 2 : 15,
    },
    config: { mass: 1, tension: 170, friction: 26 },
  });

  useFrame(() => {
    // update camera position every frame using spring values
    camera.position.set(
      spring.x.get(),
      spring.y.get(),
      spring.z.get()
    );
    camera.lookAt(0, 1.5, 0);
  });

  return null;
}
