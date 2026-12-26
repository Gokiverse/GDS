"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HERO_PARALLAX, type Hero3DPalette } from "@/lib/animation-config";

export interface PointerTarget {
  x: number;
  y: number;
}

export interface HeroObjectProps {
  palette: Hero3DPalette;
  pointerRef: RefObject<PointerTarget>;
  reducedMotion: boolean;
  scale?: number;
}

function createGMonogramGeometries() {
  // Architectural C/G outer arc extruded with chamfered bevels
  const outerRadius = 1.44;
  const innerRadius = 0.94;
  const startAngle = 0.44; // Opens cleanly on upper-right
  const endAngle = Math.PI * 2 - 0.14; // Leaves crisp jaw slot for crossbar

  const arcShape = new THREE.Shape();
  arcShape.absarc(0, 0, outerRadius, startAngle, endAngle, false);
  arcShape.absarc(0, 0, innerRadius, endAngle, startAngle, true);
  arcShape.closePath();

  const depth = 0.46;
  const shellGeo = new THREE.ExtrudeGeometry(arcShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.042,
    bevelSegments: 3,
    curveSegments: 56,
  });
  shellGeo.translate(0, 0, -depth / 2);
  shellGeo.computeVertexNormals();

  // Horizontal G crossbar block — locks into the jaw as the Royal/Electric Blue focal accent
  const barShape = new THREE.Shape();
  const bx0 = 0.12;
  const bx1 = 1.48;
  const by0 = -0.34;
  const by1 = 0.04;
  const r = 0.03;

  barShape.moveTo(bx0 + r, by0);
  barShape.lineTo(bx1 - r, by0);
  barShape.quadraticCurveTo(bx1, by0, bx1, by0 + r);
  barShape.lineTo(bx1, by1 - r);
  barShape.quadraticCurveTo(bx1, by1, bx1 - r, by1);
  barShape.lineTo(bx0 + r, by1);
  barShape.quadraticCurveTo(bx0, by1, bx0, by1 - r);
  barShape.lineTo(bx0, by0 + r);
  barShape.quadraticCurveTo(bx0, by0, bx0 + r, by0);

  const barDepth = 0.56;
  const barGeo = new THREE.ExtrudeGeometry(barShape, {
    depth: barDepth,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 3,
    curveSegments: 12,
  });
  barGeo.translate(0, 0, -barDepth / 2);
  barGeo.computeVertexNormals();

  // Fine CAD wireframe edge highlights
  const shellEdges = new THREE.EdgesGeometry(shellGeo, 28);
  const barEdges = new THREE.EdgesGeometry(barGeo, 28);

  return { shellGeo, barGeo, shellEdges, barEdges };
}

export function HeroObject({
  palette,
  pointerRef,
  reducedMotion,
  scale = 1,
}: HeroObjectProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ringPrimaryRef = useRef<THREE.Group>(null);
  const ringSecondaryRef = useRef<THREE.Group>(null);

  const { shellGeo, barGeo, shellEdges, barEdges } = useMemo(
    () => createGMonogramGeometries(),
    [],
  );

  useEffect(() => {
    return () => {
      shellGeo.dispose();
      barGeo.dispose();
      shellEdges.dispose();
      barEdges.dispose();
    };
  }, [shellGeo, barGeo, shellEdges, barEdges]);

  useFrame((state, rawDelta) => {
    if (!rootRef.current) return;

    if (reducedMotion) {
      rootRef.current.rotation.set(0.08, -0.24, 0);
      rootRef.current.position.y = 0;
      return;
    }

    const delta = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;

    // Subtle idle float + gentle architectural yaw combined with damped pointer parallax
    const targetRotX =
      0.08 +
      Math.sin(elapsed * 0.45) * 0.045 -
      pointerRef.current.y * HERO_PARALLAX.maxRotationX;
    const targetRotY =
      -0.22 +
      Math.sin(elapsed * 0.3) * 0.14 +
      pointerRef.current.x * HERO_PARALLAX.maxRotationY;

    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      targetRotX,
      HERO_PARALLAX.damping,
      delta,
    );
    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      targetRotY,
      HERO_PARALLAX.damping,
      delta,
    );
    rootRef.current.position.y = Math.sin(elapsed * 0.7) * 0.08;

    if (ringPrimaryRef.current) {
      ringPrimaryRef.current.rotation.z += delta * 0.16;
    }
    if (ringSecondaryRef.current) {
      ringSecondaryRef.current.rotation.z -= delta * 0.11;
    }
  });

  return (
    <group ref={rootRef} scale={scale} rotation={[0.08, -0.24, 0]}>
      {/* Main Extruded G-Monogram Frame */}
      <mesh geometry={shellGeo}>
        <meshStandardMaterial
          color={palette.shell}
          metalness={palette.shellMetalness}
          roughness={palette.shellRoughness}
        />
      </mesh>
      <lineSegments geometry={shellEdges}>
        <lineBasicMaterial
          color={palette.edge}
          transparent
          opacity={palette.edgeOpacity}
        />
      </lineSegments>

      {/* Brand Accent Crossbar — Focal Anchor */}
      <mesh geometry={barGeo}>
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accentEmissive}
          emissiveIntensity={palette.accentEmissiveIntensity}
          metalness={0.55}
          roughness={0.22}
        />
      </mesh>
      <lineSegments geometry={barEdges}>
        <lineBasicMaterial
          color={palette.ringPrimary}
          transparent
          opacity={0.75}
        />
      </lineSegments>

      {/* Recessed Glass Core Disc inside the G Aperture */}
      <mesh position={[0, 0, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.06, 48]} />
        <meshPhysicalMaterial
          color={palette.glass}
          metalness={0.18}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={palette.glassOpacity}
        />
      </mesh>

      {/* Inner Precision Core Ring */}
      <mesh position={[0, 0, -0.1]}>
        <torusGeometry args={[0.62, 0.012, 16, 64]} />
        <meshStandardMaterial
          color={palette.ringPrimary}
          emissive={palette.ringPrimary}
          emissiveIntensity={0.45}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Architectural Tilted Orbital Ring 01 */}
      <group ref={ringPrimaryRef} rotation={[Math.PI / 3.1, 0.28, -0.35]}>
        <mesh>
          <torusGeometry args={[2.02, 0.013, 12, 112]} />
          <meshStandardMaterial
            color={palette.ringPrimary}
            emissive={palette.ringPrimary}
            emissiveIntensity={0.35}
            transparent
            opacity={0.82}
            roughness={0.25}
            metalness={0.7}
          />
        </mesh>
        <mesh position={[2.02, 0, 0]}>
          <sphereGeometry args={[0.048, 16, 16]} />
          <meshStandardMaterial
            color={palette.ringPrimary}
            emissive={palette.ringPrimary}
            emissiveIntensity={0.9}
          />
        </mesh>
        <mesh position={[-2.02, 0, 0]}>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial
            color={palette.ringSecondary}
            emissive={palette.ringSecondary}
            emissiveIntensity={0.65}
          />
        </mesh>
      </group>

      {/* Architectural Tilted Orbital Ring 02 */}
      <group ref={ringSecondaryRef} rotation={[-Math.PI / 4.4, -0.42, 0.5]}>
        <mesh>
          <torusGeometry args={[2.28, 0.009, 10, 112]} />
          <meshStandardMaterial
            color={palette.ringSecondary}
            transparent
            opacity={0.48}
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>
        <mesh position={[0, 2.28, 0]}>
          <sphereGeometry args={[0.034, 16, 16]} />
          <meshStandardMaterial
            color={palette.ringPrimary}
            emissive={palette.ringPrimary}
            emissiveIntensity={0.75}
          />
        </mesh>
      </group>
    </group>
  );
}
