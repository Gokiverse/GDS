"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useTheme } from "next-themes";
import {
  HERO_3D_PALETTES,
  HERO_CAMERA,
  HERO_PARTICLE_COUNTS,
} from "@/lib/animation-config";
import { useViewportTier } from "@/hooks/useIsMobile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HeroFallback } from "./HeroFallback";
import { HeroLighting } from "./HeroLighting";
import { HeroObject, type PointerTarget } from "./HeroObject";
import { HeroParticles } from "./HeroParticles";

const emptySubscribe = () => () => {};

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SceneCameraSync({
  position,
  fov,
  invalidateKey,
}: {
  position: readonly [number, number, number];
  fov: number;
  invalidateKey: string;
}) {
  const get = useThree((state) => state.get);

  useEffect(() => {
    const { camera, invalidate } = get();
    camera.position.set(position[0], position[1], position[2]);
    if ("fov" in camera && typeof camera.fov === "number") {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    invalidate();
  }, [get, position, fov, invalidateKey]);

  return null;
}

export default function HeroSceneClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0 });
  const canvasCleanupRef = useRef<(() => void) | null>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    return () => {
      canvasCleanupRef.current?.();
      canvasCleanupRef.current = null;
    };
  }, []);

  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const viewportTier = useViewportTier();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const webglAvailable = useSyncExternalStore(
    emptySubscribe,
    detectWebGL,
    () => false,
  );

  // Pause continuous rendering when hero leaves viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Subtle pointer parallax on non-touch desktop devices (zero React re-renders)
  useEffect(() => {
    if (reducedMotion || viewportTier === "mobile") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    function handlePointerMove(event: PointerEvent) {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, x));
      pointerRef.current.y = Math.max(-1, Math.min(1, y));
    }

    function handlePointerLeave() {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion, viewportTier]);

  const activeTheme: "dark" | "light" =
    mounted && resolvedTheme === "dark" ? "dark" : "light";
  const palette = HERO_3D_PALETTES[activeTheme];
  const cameraConfig = HERO_CAMERA[viewportTier];
  const particleCount = reducedMotion
    ? 0
    : HERO_PARTICLE_COUNTS[viewportTier];
  const objectScale =
    viewportTier === "mobile" ? 0.82 : viewportTier === "tablet" ? 0.92 : 1;

  if (!mounted || !webglAvailable || contextLost) {
    return (
      <div ref={containerRef} className="h-full w-full">
        <HeroFallback />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <SceneErrorBoundary fallback={<HeroFallback />}>
        <Canvas
          role="presentation"
          aria-hidden="true"
          dpr={viewportTier === "mobile" ? [1, 1.5] : [1, 2]}
          camera={{
            position: [...cameraConfig.position],
            fov: cameraConfig.fov,
            near: 0.1,
            far: 40,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          frameloop={!reducedMotion && inView ? "always" : "demand"}
          onCreated={({ gl }) => {
            canvasCleanupRef.current?.();
            const canvas = gl.domElement;
            const handleLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener("webglcontextlost", handleLost, false);
            canvas.addEventListener(
              "webglcontextrestored",
              handleRestored,
              false,
            );
            canvasCleanupRef.current = () => {
              canvas.removeEventListener("webglcontextlost", handleLost, false);
              canvas.removeEventListener(
                "webglcontextrestored",
                handleRestored,
                false,
              );
            };
          }}
          className="h-full w-full"
        >
          <SceneCameraSync
            position={cameraConfig.position}
            fov={cameraConfig.fov}
            invalidateKey={`${activeTheme}-${reducedMotion}-${viewportTier}`}
          />
          <HeroLighting palette={palette} />
          <HeroObject
            palette={palette}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            scale={objectScale}
          />
          <HeroParticles
            count={particleCount}
            palette={palette}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
