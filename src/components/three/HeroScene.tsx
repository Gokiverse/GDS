"use client";

import dynamic from "next/dynamic";
import { HeroFallback } from "./HeroFallback";

const HeroSceneClient = dynamic(() => import("./HeroSceneClient"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

/**
 * Progressive, code-split wrapper for the GOKIVERSE 3D hero scene.
 * Renders HeroFallback instantly during SSR and while the Three.js chunk loads.
 */
export function HeroScene() {
  return <HeroSceneClient />;
}
