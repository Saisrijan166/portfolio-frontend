"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

export default function ScreenEyes() {
  const groupRef = useRef<THREE.Group>(null);
  const leftPupil = useRef<THREE.Mesh>(null);
  const rightPupil = useRef<THREE.Mesh>(null);

  const { mouse } = useThree();
  const pupilPos = useRef({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthColor, setMouthColor] = useState("#D64545");
  const [expression, setExpression] = useState("smile");
  const leftEye = useRef<THREE.Mesh>(null);
  const rightEye = useRef<THREE.Mesh>(null);

  // Blinking interval
  useEffect(() => {
    const blink = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 140);
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(blink);
  }, []);

  const EXPRS = ["smile", "frown", "surprised", "neutral"];

  // Expression interval
  useEffect(() => {
    const expr = setInterval(() => {
      setExpression(EXPRS[Math.floor(Math.random() * EXPRS.length)]);
    }, 5000 + Math.random() * 5000);

    return () => clearInterval(expr);
  }, []);

  useFrame(() => {
    pupilPos.current.x += (mouse.x * 0.9 - pupilPos.current.x) * 0.25;
    pupilPos.current.y += (mouse.y * 0.8 - pupilPos.current.y) * 0.25;

    // Clamp inside eyeball
    const maxRange = 0.035;
    const clampedX = THREE.MathUtils.clamp(
      pupilPos.current.x * 0.04,
      -maxRange,
      maxRange
    );
    const clampedY = THREE.MathUtils.clamp(
      pupilPos.current.y * 0.04,
      -maxRange,
      maxRange
    );

    // Apply pupil movement
    if (leftPupil.current && rightPupil.current) {
      leftPupil.current.position.x = clampedX;
      leftPupil.current.position.y = clampedY;

      rightPupil.current.position.x = clampedX;
      rightPupil.current.position.y = clampedY;
    }

    // BLINK by squashing eyeball vertically
    if (
      leftEye.current &&
      rightEye.current &&
      leftPupil.current &&
      rightPupil.current
    ) {
      const targetScale = isBlinking ? 0.2 : 1;

      leftEye.current.scale.y +=
        (targetScale - leftEye.current.scale.y) * 0.3;
      rightEye.current.scale.y +=
        (targetScale - rightEye.current.scale.y) * 0.3;

      leftPupil.current.scale.y = leftEye.current.scale.y;
      rightPupil.current.scale.y = rightEye.current.scale.y;
    }

    // Mouth reacts to motion intensity (kept from original)
    if (Math.abs(mouse.x) > 0.6 || Math.abs(mouse.y) > 0.6) {
      setMouthColor("#463B61");
    } else {
      setMouthColor("#D64545");
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0.51]}>
      {/* LEFT EYE */}
      <group position={[-0.1, 0.1, 0]}>
        {/* Eyeball */}
        <mesh ref={leftEye}>
          <circleGeometry args={[0.07, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>

        {/* Pupil */}
        <mesh ref={leftPupil} position={[0, 0, 0.01]}>
          <circleGeometry args={[0.035, 32]} />
          <meshStandardMaterial color="black" emissive="black" />
        </mesh>
      </group>

      {/* RIGHT EYE */}
      <group position={[0.1, 0.1, 0]}>
        <mesh ref={rightEye}>
          <circleGeometry args={[0.07, 32]} />
          <meshStandardMaterial color="white" />
        </mesh>

        <mesh ref={rightPupil} position={[0, 0, 0.01]}>
          <circleGeometry args={[0.035, 32]} />
          <meshStandardMaterial color="black" emissive="black" />
        </mesh>
      </group>

      {/* MOUTH */}
      {expression === "smile" && (
        <mesh position={[0, -0.065, 0]}>
          <torusGeometry args={[0.055, 0.015, 30, 100, Math.PI]} />
          <meshStandardMaterial color={mouthColor} emissive={mouthColor} />
        </mesh>
      )}

      {expression === "frown" && (
        <mesh position={[0, -0.01, 0]} rotation={[Math.PI, 0, 0]}>
          <torusGeometry args={[0.055, 0.015, 30, 100, Math.PI]} />
          <meshStandardMaterial color={mouthColor} emissive={mouthColor} />
        </mesh>
      )}

      {expression === "surprised" && (
        <mesh position={[0, -0.04, 0]}>
          <torusGeometry args={[0.035, 0.011, 50, 100]} />
          <meshStandardMaterial color={mouthColor} emissive={mouthColor} />
        </mesh>
      )}

      {expression === "neutral" && (
        <mesh position={[0, -0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.015, 0.09, 10, 10]} />
          <meshStandardMaterial color={mouthColor} emissive={mouthColor} />
        </mesh>
      )}
    </group>
  );
}
