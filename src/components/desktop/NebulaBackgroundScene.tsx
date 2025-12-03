"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { extend } from "@react-three/fiber";
extend(THREE);

import { OrbitControls, Stars } from "@react-three/drei";

// --- Small utility: create a soft circular sprite texture for points ---
function makeSprite() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  // radial gradient
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.2, "rgba(200,230,255,0.9)");
  grad.addColorStop(0.4, "rgba(120,180,255,0.6)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// --- Nebula particles using GPU-friendly BufferGeometry ---
function NebulaParticles({ count = 5000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const sprite = useMemo(() => makeSprite(), []);

  // geometry
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const color = new Float32Array(count * 3);
    const data = new Float32Array(count * 4); // life, speed, seed, sizeFactor

    for (let i = 0; i < count; i++) {
      // spherical-ish distribution
      const r = Math.pow(Math.random(), 0.8) * 40 + 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      const x = Math.cos(theta) * Math.cos(phi) * r;
      const y = Math.sin(phi) * r * 0.6; // flattened
      const z = Math.sin(theta) * Math.cos(phi) * r;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // color palette biased to cyan/magenta nebula
      const c1 = new THREE.Color(0x66ccff);
      const c2 = new THREE.Color(0xff66cc);
      const t = Math.random();
      const col = c1.lerp(c2, t);

      color[i * 3] = col.r;
      color[i * 3 + 1] = col.g;
      color[i * 3 + 2] = col.b;

      // data
      data[i * 4] = Math.random(); // life base
      data[i * 4 + 1] = 0.2 + Math.random() * 0.8; // speed factor
      data[i * 4 + 2] = Math.random() * 1000; // seed
      data[i * 4 + 3] = 0.6 + Math.random() * 1.2; // sizeFactor
    }

    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(color, 3));
    g.setAttribute("data", new THREE.BufferAttribute(data, 4));
    return g;
  }, [count]);

  // material -- PointsMaterial with custom size attenuation and additive blending
  const material = useMemo(() => {
    const m = new THREE.PointsMaterial({
      map: sprite,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });
    return m;
  }, [sprite]);

  useFrame(({ clock, mouse }) => {
    const t = clock.elapsedTime;
    if (!pointsRef.current) return;
    // subtle rotation
    pointsRef.current.rotation.y = mouse.x * 0.6 + t * 0.02;
    pointsRef.current.rotation.x = mouse.y * 0.3 + Math.sin(t * 0.1) * 0.05;

    // animate sizes via material.size -- we update per-vertex size by scaling Point's size in vertex shader is complex,
    // so we emulate gentle breathing by altering global size and using distance-based attenuation.
    (pointsRef.current.material as THREE.PointsMaterial).size = 0.18 + Math.sin(t * 0.8) * 0.04;

    // also apply a tiny per-vertex subtle wobble by updating positions on the CPU for a small subset to avoid GC churn
    const geom = pointsRef.current.geometry as THREE.BufferGeometry;
    const pos = geom.getAttribute("position") as THREE.BufferAttribute;
    const data = geom.getAttribute("data") as THREE.BufferAttribute;
    for (let i = 0; i < Math.min(300, pos.count); i++) {
      const seed = data.getX(i * 4 + 2) || data.array[i * 4 + 2];
      // read original position from array (we could cache original in a separate attr; for simplicity we nudge)
      const ix = i * 3;
      pos.array[ix] += Math.sin(t * data.getY(i * 4 + 1) + seed) * 0.0006;
      pos.array[ix + 1] += Math.cos(t * (data.getY(i * 4 + 1) + 0.3) + seed * 0.5) * 0.0006;
      pos.array[ix + 2] += Math.sin(t * (data.getY(i * 4 + 1) + 0.5) + seed * 0.2) * 0.0006;
    }
    pos.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

// --- Shooting stars with trailing lines ---
function ShootingStars({ count = 6 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null!);

  // keep comet state in JS arrays to avoid recreating geometries
  const comets = useMemo(() => {
    return new Array(count).fill(0).map(() => {
      // spawn at random rim and aim across scene
      const angle = Math.random() * Math.PI * 2;
      const radius = 50;
      const pos = new THREE.Vector3(
        Math.cos(angle) * radius * (0.6 + Math.random() * 0.4),
        (Math.random() - 0.2) * 20,
        Math.sin(angle) * radius * (0.6 + Math.random() * 0.4)
      );
      const dir = new THREE.Vector3(
        (Math.random() * 0.8 + 0.2) * -Math.cos(angle),
        -0.1 - Math.random() * 0.4,
        (Math.random() * 0.8 + 0.2) * -Math.sin(angle)
      ).normalize();
      const speed = 30 + Math.random() * 120;
      const tailLength = 18 + Math.floor(Math.random() * 20);
      const tail = new Array(tailLength).fill(0).map(() => pos.clone());
      return { pos, dir, speed, tail, alive: true, age: 0 };
    });
  }, [count]);

  // create geometries once
  const lines = useRef<THREE.Line[]>([]);
  const points = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    // Initialize line objects
    const grp = groupRef.current;
    if (!grp) return;
    for (let i = 0; i < comets.length; i++) {
      const tail = comets[i].tail;
      const positions = new Float32Array(tail.length * 3);
      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.LineBasicMaterial({
        transparent: true,
        opacity: 0.9,
        linewidth: 2,
        blending: THREE.AdditiveBlending,
        color: new THREE.Color(0xffe0ff),
      });
      const line = new THREE.Line(lineGeom, mat);
      lines.current[i] = line;
      grp.add(line);

      // head particle (bright point)
      const headGeo = new THREE.SphereGeometry(0.25, 8, 8);
      const headMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
      });
      const head = new THREE.Mesh(headGeo, headMat);
      points.current[i] = head;
      grp.add(head);
    }

    return () => {
      // cleanup
      lines.current.forEach((l) => l.geometry.dispose());
    };
  }, [comets]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    for (let i = 0; i < comets.length; i++) {
      const c = comets[i];
      // move comet
      const dt = 0.016; // approximate step
      c.age += dt;
      c.pos.addScaledVector(c.dir, c.speed * dt);

      // push to tail
      c.tail.unshift(c.pos.clone());
      if (c.tail.length > c.tail.slice(0, 1).length + 40) c.tail.pop();
      while (c.tail.length > c.tail.length) c.tail.pop();
      // clamp tail length to desired
      c.tail.length = Math.min(c.tail.length, 40);

      // update line geometry
      const line = lines.current[i];
      const head = points.current[i];
      if (!line || !head) continue;
      const posArr = line.geometry.attributes.position.array as Float32Array;
      const L = c.tail.length;
      for (let j = 0; j < L; j++) {
        const p = c.tail[j];
        posArr[j * 3] = p.x;
        posArr[j * 3 + 1] = p.y;
        posArr[j * 3 + 2] = p.z;
      }
      // set remaining to tail end to avoid flicker
      for (let j = L; j < posArr.length / 3; j++) {
        const p = c.tail[L - 1] || c.pos;
        posArr[j * 3] = p.x;
        posArr[j * 3 + 1] = p.y;
        posArr[j * 3 + 2] = p.z;
      }
      (line.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

      // fade line by setting material opacity according to age or position in tail
      const mat = line.material as THREE.LineBasicMaterial;
      mat.opacity = Math.max(0, 1 - c.age * 0.08);
      mat.color.setHSL(0.9 + Math.sin(i + t) * 0.03, 0.8, 0.7);

      // head position
      head.position.copy(c.pos);
      const headMat = head.material as THREE.MeshBasicMaterial;
      headMat.opacity = Math.max(0.2, 1 - c.age * 0.04);

      // respawn if out of bounds or faded
      if (
        c.pos.length() < 2 ||
        c.pos.length() > 120 ||
        c.age > 6 + Math.random() * 3
      ) {
        // reset
        const angle = Math.random() * Math.PI * 2;
        const radius = 60;
        c.pos.set(
          Math.cos(angle) * radius * (0.8 + Math.random() * 0.4),
          (Math.random() - 0.2) * 30,
          Math.sin(angle) * radius * (0.8 + Math.random() * 0.4)
        );
        c.dir.set(
          (Math.random() * 0.8 + 0.2) * -Math.cos(angle),
          -0.1 - Math.random() * 0.6,
          (Math.random() * 0.8 + 0.2) * -Math.sin(angle)
        );
        c.speed = 40 + Math.random() * 160;
        c.tail = new Array(10 + Math.floor(Math.random() * 30)).fill(0).map(() => c.pos.clone());
        c.age = 0;
      }
    }
  });

  return <group ref={groupRef} />;
}

// --- Main exported component ---
export default function NebulaGalaxy() {
  return (
    <>
     <color attach="background" args={["#02020a"]} />

        <ambientLight intensity={0.35} />
        <pointLight position={[10, 20, 10]} intensity={0.8} />

        <Stars radius={200} depth={80} count={10000} factor={4} saturation={0.1} fade speed={1} />

        <NebulaParticles count={6000} />
        <ShootingStars count={6} />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />

        <fog attach="fog" args={["#000012", 10, 140]} />
    </>
  );
}

// export default function NebulaGalaxy() {
//   return (
//     <div className="absolute inset-0 z-0">
//       <Canvas
//         gl={{ antialias: true, powerPreference: "high-performance" }}
//         camera={{ position: [0, 5, 40], fov: 65 }}
//       >
//         <color attach="background" args={["#02020a"]} />

//         <ambientLight intensity={0.35} />
//         <pointLight position={[10, 20, 10]} intensity={0.8} />

//         <Stars radius={200} depth={80} count={10000} factor={4} saturation={0.1} fade speed={1} />

//         <NebulaParticles count={6000} />
//         <ShootingStars count={6} />

//         <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />

//         {/* subtle fog for extra depth */}
//         <fog attach="fog" args={["#000012", 10, 140]} />
//       </Canvas>
//     </div>
//   );
// }
