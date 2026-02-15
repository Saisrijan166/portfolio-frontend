// src/components/desktop/wallpaper/3dwallpapers/NebulonBG.tsx

"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Float,
  Preload,
} from "@react-three/drei";
import * as THREE from "three";


function CameraRig() {
  const { camera, mouse } = useThree();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    camera.position.x +=
      (mouse.x * 3 - camera.position.x) * 0.04;

    camera.position.y +=
      (-mouse.y * 1.5 + 3 - camera.position.y) * 0.04 +
      Math.sin(t * 0.3) * 0.02;

    camera.position.z +=
      (12 - camera.position.z) * 0.04;

    camera.lookAt(0, 0, 0);
  });

  return null;
}

function EnergyCore() {
  const ringRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.4;
      ringRef.current.rotation.y = t * 0.6;
    }

    if (glowRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.05;
      glowRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Float floatIntensity={0.6} rotationIntensity={0.2}>
      <group>
        {/* Glass Orb */}
        <mesh>
          <sphereGeometry args={[1.2, 64, 64]} />
          <meshPhysicalMaterial
            color="#4f8cff"
            roughness={0}
            transmission={1}
            thickness={2}
            clearcoat={1}
            clearcoatRoughness={0}
          />
        </mesh>

        {/* Animated Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.2, 0.05, 32, 200]} />
          <meshStandardMaterial
            color="#00f5ff"
            emissive="#00f5ff"
            emissiveIntensity={2}
            roughness={0.3}
          />
        </mesh>

        {/* Soft Glow */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[1.6, 32, 32]} />
          <meshBasicMaterial
            color="#4f8cff"
            transparent
            opacity={0.15}
          />
        </mesh>
      </group>
    </Float>
  );
}


export default function NebulonBG({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        ...style,
      }}
      className={className}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 3, 12],
          fov: 45,
        }}
        gl={{ antialias: true }}
      >
        {/* Background */}
        <color attach="background" args={["#0b1020"]} />
        <fog attach="fog" args={["#0b1020", 10, 40]} />

        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={1.2}
        />
        <pointLight
          position={[-5, -5, -5]}
          intensity={0.6}
          color="#4f8cff"
        />

        {/* Stars */}
        <Stars
          radius={100}
          depth={60}
          count={5000}
          factor={4}
          fade
          speed={0.5}
        />

        <CameraRig />
        <EnergyCore />

        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={8}
          maxDistance={20}
        />

        <Preload all />
      </Canvas>
    </div>
  );
}
