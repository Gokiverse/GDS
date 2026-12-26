"use client";

import { Environment, Lightformer } from "@react-three/drei";
import type { Hero3DPalette } from "@/lib/animation-config";

export interface HeroLightingProps {
  palette: Hero3DPalette;
}

export function HeroLighting({ palette }: HeroLightingProps) {
  return (
    <>
      <ambientLight intensity={palette.ambientIntensity} />

      {/* Key Studio Light */}
      <directionalLight
        position={[5, 6, 5]}
        intensity={palette.keyLightIntensity}
        color={palette.keyLightColor}
      />

      {/* Brand Electric Blue Rim Light */}
      <directionalLight
        position={[-5, 2.5, -4]}
        intensity={palette.rimLightIntensity}
        color={palette.rimLightColor}
      />

      {/* Focused Accent Light Highlighting the G-Crossbar */}
      <pointLight
        position={[2.4, -0.2, 2.8]}
        intensity={palette.fillLightIntensity * 4}
        distance={9}
        decay={2}
        color={palette.fillLightColor}
      />

      {/* Procedural Offline Studio Environment — Zero external HDR downloads */}
      <Environment resolution={128} frames={1} environmentIntensity={palette.envIntensity}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[4, 4, 4]}
          scale={[6, 4, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          position={[-5, 1, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 5, 1]}
          color="#4d8dff"
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          position={[0, -4, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={8}
          color="#2457e6"
        />
      </Environment>
    </>
  );
}
