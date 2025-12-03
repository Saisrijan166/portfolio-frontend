"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState, useMemo } from "react";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function NebulaParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const [hovered, setHovered] = useState(false);

  const particleCount = 4000;

  // Initialize particle positions and custom attributes for animation
  const particles = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      colors[i * 3] = Math.random();
      colors[i * 3 + 1] = Math.random();
      colors[i * 3 + 2] = Math.random();

      sizes[i] = Math.random() * 0.3 + 0.1;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geometry;
  }, [particleCount]);

  useFrame(({ clock, mouse }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = mouse.x * 0.5 + clock.getElapsedTime() * 0.05;
      meshRef.current.rotation.x = mouse.y * 0.5 + Math.sin(clock.getElapsedTime() * 0.2) * 0.1;

      // Animate particle sizes for pulsating effect
      const sizes = meshRef.current.geometry.getAttribute("size") as THREE.BufferAttribute;
      for (let i = 0; i < sizes.count; i++) {
        sizes.array[i] = 0.2 + 0.2 * Math.sin(clock.getElapsedTime() + i);
      }
      sizes.needsUpdate = true;
    }
  });

  return (
    <points
      ref={meshRef}
      geometry={particles}
      onClick={() => setHovered(!hovered)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <pointsMaterial
        vertexColors
        size={0.2}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function NebulaBackground() {
  return (
    <Canvas
      gl={{ antialias: true }}
      className="absolute inset-0 z-0"
      camera={{ position: [0, 0, 20], fov: 75 }}
    >
      {/* Ambient and moving lights for depth */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      {/* Stars background */}
      <Stars
        radius={150}
        depth={100}
        count={8000}
        factor={4}
        saturation={0.2}
        fade
        speed={1}
      />

      {/* Nebula particles */}
      <NebulaParticles />

      {/* Orbit controls for subtle movement */}
      <OrbitControls enableZoom={false} enablePan={false} />

      {/* Optional: subtle fog for depth */}
      <fog attach="fog" args={["#000000", 10, 80]} />
    </Canvas>
  );
}
