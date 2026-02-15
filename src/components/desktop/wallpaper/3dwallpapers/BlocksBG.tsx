
"use client";

import React, { useRef, useMemo, useState, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Float, Preload } from "@react-three/drei";
import * as THREE from "three";

// --- CONFIG ---
const GRID_SIZE = 29;
const VOXEL_SIZE = 0.65; // cube size
const ISLAND_COUNT = 10; // how many islands
const MAX_HEIGHT = 6; // maximum height in voxels

// Lightweight deterministic pseudo-random for stable worlds
function pseudoRandom(x: number, y: number, seed = 1337) {
  const s = Math.sin(x * 374761393 + y * 668265263 + seed) * 43758.5453123;
  return s - Math.floor(s);
}

// Generate static voxel data (positions + color) for several floating islands + avatar + rocks
function generateVoxelField() {
  const voxels: { pos: [number, number, number]; color: string; id: string }[] = [];

  for (let isl = 0; isl < ISLAND_COUNT; isl++) {
    const cx = Math.floor((pseudoRandom(isl + 1, isl + 2) - 0.5) * GRID_SIZE * 0.5);
    const cz = Math.floor((pseudoRandom(isl + 3, isl + 4) - 0.5) * GRID_SIZE * 0.5);
    const radius = 3 + Math.floor(pseudoRandom(isl + 5, isl + 6) * 5);
    const height = 2 + Math.floor(pseudoRandom(isl + 7, isl + 8) * (MAX_HEIGHT - 2));

    for (let x = -radius; x <= radius; x++) {
      for (let z = -radius; z <= radius; z++) {
        const dist = Math.sqrt(x * x + z * z);
        const localChance = 1 - dist / (radius + 0.0001);
        if (localChance > 0.3 && pseudoRandom(cx + x, cz + z, isl + 9) > 0.25) {
          const h = Math.max(1, Math.round(height * Math.pow(localChance, 1.35)));
          for (let y = 0; y < h; y++) {
            const worldX = (cx + x) * VOXEL_SIZE * 1.05;
            const worldZ = (cz + z) * VOXEL_SIZE * 1.05;
            const worldY = y * VOXEL_SIZE;
            const color = y === h - 1 ? "#7C4A02" : "#2B6D3B"; // soil top vs grass/layer
            voxels.push({ pos: [worldX, worldY, worldZ], color, id: `isl${isl}_${x}_${y}_${z}` });
          }
        }
      }
    }
  }

  // Avatar: a small cluster near center, static
  const avatarBaseX = 6;
  const avatarBaseZ = 2;
  const avatar = [
    [0, 0, 0], [VOXEL_SIZE, 0, 0],
    [0, VOXEL_SIZE, 0], [VOXEL_SIZE, VOXEL_SIZE, 0], [0, VOXEL_SIZE * 2, 0], [VOXEL_SIZE, VOXEL_SIZE * 2, 0],
    [0, VOXEL_SIZE * 3, 0], [VOXEL_SIZE, VOXEL_SIZE * 3, 0],
    [-VOXEL_SIZE, VOXEL_SIZE, 0], [VOXEL_SIZE * 2, VOXEL_SIZE, 0]
  ];
  avatar.forEach((p, i) => {
    const color = i < 6 ? "#4C4CFF" : "#F2C94C";
    voxels.push({ pos: [avatarBaseX + p[0], p[1], avatarBaseZ + p[2]], color, id: `avatar_${i}` });
  });

  // Decorative floating rocks
  for (let i = 0; i < 24; i++) {
    const rx = Math.floor((pseudoRandom(i + 10, 2) - 0.5) * GRID_SIZE * 0.7) * VOXEL_SIZE;
    const rz = Math.floor((pseudoRandom(2, i + 11) - 0.5) * GRID_SIZE * 0.7) * VOXEL_SIZE;
    const ry = (1 + Math.floor(pseudoRandom(i + 12, i + 13) * 4)) * VOXEL_SIZE + 2.8;
    voxels.push({ pos: [rx, ry, rz], color: "#6B6B6B", id: `rock_${i}` });
  }

  return voxels;
}

// Instanced batch for voxels (static scene). No creation/removal at runtime, prevents the "growing cubes" issue.
function Voxels({ highlightId }: { highlightId?: string | null }) {
  const voxels = useMemo(() => generateVoxelField(), []);
  const geometry = useMemo(() => new THREE.BoxGeometry(VOXEL_SIZE, VOXEL_SIZE, VOXEL_SIZE), []);

  // Group by color for material batching
  const groups = useMemo(() => {
    const map = new Map<string, { matrices: THREE.Matrix4[]; ids: string[] }>();
    voxels.forEach((v) => {
      const m = new THREE.Matrix4().makeTranslation(v.pos[0], v.pos[1], v.pos[2]);
      if (!map.has(v.color)) map.set(v.color, { matrices: [], ids: [] });
      map.get(v.color)!.matrices.push(m);
      map.get(v.color)!.ids.push(v.id);
    });
    return Array.from(map.entries()).map(([color, { matrices, ids }]) => ({ color, matrices, ids }));
  }, [voxels]);

  return (
    <group>
      {groups.map((g, gi) => (
        <InstancedBatch key={gi} color={g.color} geometry={geometry} matrices={g.matrices} ids={g.ids} highlightId={highlightId} />
      ))}
    </group>
  );
}

// InstancedBatch: supports a gentle highlight on a chosen id but DOES NOT add or remove instances
function InstancedBatch({ color, geometry, matrices, ids, highlightId }: { color: string; geometry: THREE.BoxGeometry; matrices: THREE.Matrix4[]; ids: string[]; highlightId?: string | null }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useMemo(() => {
    if (!meshRef.current) return;
    matrices.forEach((m, i) => meshRef.current!.setMatrixAt(i, m));
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [matrices]);

  // simple per-frame subtle bob for instances if highlighted
  useFrame((state) => {
    if (!meshRef.current) return;
    let updated = false;
    if (highlightId) {
      const idx = ids.indexOf(highlightId);
      if (idx >= 0) {
        const t = state.clock.getElapsedTime();
        const m = matrices[idx].clone();
        const pos = new THREE.Vector3();
        m.decompose(pos, new THREE.Quaternion(), new THREE.Vector3());
        pos.y += Math.sin(t * 4) * 0.04; // tiny bob
        const newM = new THREE.Matrix4().compose(pos, new THREE.Quaternion(), new THREE.Vector3(1, 1, 1));
        meshRef.current.setMatrixAt(idx, newM);
        updated = true;
      }
    }
    if (updated) meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, matrices.length]} castShadow receiveShadow>
      <meshStandardMaterial color={color} metalness={0.05} roughness={0.85} />
    </instancedMesh>
  );
}

// Floating rocks made from small instanced clusters that slowly float
function FloatingRocks() {
  const rocks = useMemo(() => {
    const list: { pos: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const x = (pseudoRandom(i + 20, 1) - 0.5) * GRID_SIZE * VOXEL_SIZE * 0.7;
      const z = (pseudoRandom(1, i + 21) - 0.5) * GRID_SIZE * VOXEL_SIZE * 0.7;
      const y = (1 + Math.floor(pseudoRandom(i + 22, i + 23) * 4)) * VOXEL_SIZE + 2.6;
      const s = 0.4 + pseudoRandom(i + 24, i + 25) * 0.9;
      list.push({ pos: [x, y, z], scale: s });
    }
    return list;
  }, []);

  return (
    <group>
      {rocks.map((r, i) => (
        <mesh key={i} position={r.pos as any} scale={[r.scale, r.scale, r.scale]} castShadow>
          <boxGeometry args={[VOXEL_SIZE * 0.9, VOXEL_SIZE * 0.6, VOXEL_SIZE * 0.9]} />
          <meshStandardMaterial color="#6B6B6B" metalness={0.05} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

// Camera rig: parallax + subtle bob
function CameraRig({ children }: { children?: React.ReactNode }) {
  const { camera, mouse } = useThree();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    camera.position.x += (mouse.x * 5 - camera.position.x) * 0.06;
    camera.position.y += ((-mouse.y * 2 + 3.2) - camera.position.y) * 0.06 + Math.sin(t * 0.5) * 0.01;
    camera.position.z += (13 - camera.position.z) * 0.06;
    camera.lookAt(0, 1.6, 0);
  });
  return <>{children}</>;
}

// Ground shadow plane
function GroundShadow() {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[200, 200]} />
      <shadowMaterial opacity={0.28} />
    </mesh>
  );
}

function GradientBackground() {
  const { scene } = useThree();
  const shaderRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (!shaderRef.current) return;
    shaderRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <mesh scale={[100, 100, 100]}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        ref={shaderRef}
        side={THREE.BackSide}
        uniforms={{
          uTime: { value: 0 }
        }}
        vertexShader={`
          varying vec3 vWorldPosition;
          void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec3 vWorldPosition;
          uniform float uTime;

          void main() {
            float h = normalize(vWorldPosition).y;
            
            vec3 topColor = vec3(0.2, 0.0, 0.4);
            vec3 midColor = vec3(0.0, 0.6, 0.9);
            vec3 bottomColor = vec3(1.0, 0.3, 0.5);

            vec3 color = mix(bottomColor, midColor, smoothstep(-0.2, 0.3, h));
            color = mix(color, topColor, smoothstep(0.3, 1.0, h));

            float pulse = 0.1 * sin(uTime * 0.3);
            color += pulse;

            gl_FragColor = vec4(color, 1.0);
          }
        `}
      />
    </mesh>
  );
}

export default function BlocksBG({ className = "", style = {}, onAvatarClick }: { className?: string; style?: React.CSSProperties; onAvatarClick?: () => void }) {
  const [highlightId, setHighlightId] = useState<string | null>("avatar_0");

  // Avatar click just calls a handler (no new instances created)
  const handleAvatarClick = useCallback(() => {
    if (onAvatarClick) onAvatarClick();
    // toggle highlight for a small visual cue
    setHighlightId((s) => (s ? null : "avatar_0"));
  }, [onAvatarClick]);

  return (
    <div style={{ width: "100%", height: "100%", ...style }} className={className}>
      <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 3.6, 13.5], fov: 45 }} gl={{ antialias: true }}>
        <GradientBackground />
        {/* <color attach="background" args={[0x0b0b0b]} /> */}

        <ambientLight intensity={0.6} />
        <directionalLight castShadow position={[8, 20, 10]} intensity={2} shadow-mapSize-width={2248} shadow-mapSize-height={2048} />
        <pointLight position={[-10, 6, -10]} intensity={0.35} />

        <CameraRig />

        <Float floatIntensity={2} rotationIntensity={12}>
          <Voxels highlightId={highlightId} />
        </Float>

        <Float floatIntensity={2} rotationIntensity={0.2}>
          <FloatingRocks />
        </Float>
        <GroundShadow />

        <mesh position={[0, 3.2, 0]} onClick={handleAvatarClick} raycast={() => null} />

        <OrbitControls enablePan enableZoom enableRotate minDistance={6} maxDistance={30} />
        <Preload all />
      </Canvas>

    </div>
  );
}

// USAGE:
// dynamic import in your DesktopShellClient: const DesktopVoxelScene = dynamic(() => import('./DesktopVoxelScene'), { ssr: false });
// place inside the desktop main area (your z-index setup is fine). The component intentionally does NOT create or remove instances at runtime to avoid the "growing cubes" bug.
