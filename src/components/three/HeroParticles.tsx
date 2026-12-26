"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Hero3DPalette } from "@/lib/animation-config";

export interface HeroParticlesProps {
  count: number;
  palette: Hero3DPalette;
  reducedMotion: boolean;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function HeroParticles({
  count,
  palette,
  reducedMotion,
}: HeroParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const rand = createSeededRandom(202605);
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Structured spherical shell around the G-monogram (radius 2.4 -> 4.3)
      const radius = 2.4 + rand() * 1.9;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.8;
    }

    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDelta) => {
    if (reducedMotion || !pointsRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    pointsRef.current.rotation.y += delta * 0.045;
    pointsRef.current.rotation.x += delta * 0.015;
  });

  if (count <= 0) return null;

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={palette.particle}
        size={0.032}
        transparent
        opacity={palette.particleOpacity}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
