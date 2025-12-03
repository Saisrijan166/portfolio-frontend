"use client";

import * as THREE from "three";
import { useMemo } from "react";

export default function FloatingUbuntuCircle({ position = [10, 1.4, -2] }) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uColor1: { value: new THREE.Color("#2c0219") },
        uColor2: { value: new THREE.Color("#ff8a00") },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform vec3 uColor1;
        uniform vec3 uColor2;

        void main() {
          float dist = distance(vUv, vec2(0.5));
          float gradient = smoothstep(1.0, 0.2, dist);

          // soft AO-style dark edge
          float edge = smoothstep(0.9, 0.6, dist);

          vec3 color = mix(uColor1, uColor2, gradient);

          // god-ray style glow
          float glow = pow(1.0 - dist, 2.5);

          color += vec3(0.15) * glow;   // additive glow

          color *= (1.0 - edge * 0.35); // AO

          gl_FragColor = vec4(color, 0.85);
        }
      `,
    });
  }, []);

  return (
    <mesh position={position} rotation={[0, 0, 0]} scale={[7, 7, 6]}>
      <circleGeometry args={[1, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
