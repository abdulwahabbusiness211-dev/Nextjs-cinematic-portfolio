"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function KineticForm() {
  const root = useRef(null);
  const inner = useRef(null);
  const ringA = useRef(null);
  const ringB = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useFrame(({ pointer, clock }, delta) => {
    if (!root.current) return;
    const damp = 1 - Math.exp(-delta * 2.8);
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, pointer.y * 0.24, damp);
    const idleDrift = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.28) * 0.08;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, pointer.x * 0.34 + idleDrift, damp);
    if (!reducedMotion && inner.current) {
      inner.current.rotation.x += delta * 0.16;
      inner.current.rotation.y += delta * 0.24;
    }
    if (!reducedMotion && ringA.current) ringA.current.rotation.z += delta * 0.12;
    if (!reducedMotion && ringB.current) ringB.current.rotation.x -= delta * 0.09;
  });

  return (
    <group ref={root}>
      <group ref={inner}>
          <mesh>
            <icosahedronGeometry args={[0.82, 1]} />
            <meshStandardMaterial color="#ff6b1a" metalness={0.82} roughness={0.22} emissive="#5b1d06" emissiveIntensity={0.42} />
          </mesh>
          <mesh scale={1.012}>
            <icosahedronGeometry args={[0.82, 1]} />
            <meshBasicMaterial color="#ff9a5c" wireframe transparent opacity={0.24} />
          </mesh>
        </group>
        <mesh ref={ringA} rotation={[0.45, 0.2, 0.15]}>
          <torusGeometry args={[1.24, 0.018, 10, 120]} />
          <meshStandardMaterial color="#f2eee7" metalness={0.88} roughness={0.24} />
        </mesh>
        <mesh ref={ringB} rotation={[1.12, 0.6, -0.28]}>
          <torusGeometry args={[1.52, 0.012, 8, 120]} />
          <meshStandardMaterial color="#ff6b1a" metalness={0.7} roughness={0.3} emissive="#7b2b08" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, 1.82, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.08, 0.5, 0.08]} />
          <meshStandardMaterial color="#f2eee7" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, -1.82, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.08, 0.5, 0.08]} />
          <meshStandardMaterial color="#f2eee7" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[1.82, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.08, 0.5, 0.08]} />
          <meshStandardMaterial color="#ff6b1a" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[-1.82, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.08, 0.5, 0.08]} />
          <meshStandardMaterial color="#ff6b1a" metalness={0.7} roughness={0.25} />
        </mesh>
    </group>
  );
}

export default function InteractiveSculpture({ className = "", label = "Move your pointer to interact" }) {
  return (
    <div className={className} aria-label="Interactive three-dimensional kinetic sculpture">
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 38 }}
        dpr={[1, 1.35]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(255,107,26,.2),transparent_68%)]" />}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.72} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff0df" />
          <pointLight position={[-3, -2, 3]} intensity={24} color="#ff6b1a" distance={8} />
          <KineticForm />
        </Suspense>
      </Canvas>
      {label ? <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.28em] text-white/35">{label}</span> : null}
    </div>
  );
}
