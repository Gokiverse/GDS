"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { HERO_EASE, HERO_TIMINGS } from "@/lib/animation-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface HeroEntranceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Choreographs the non-blocking GSAP entrance sequence for the Hero Section.
 * All text renders visible in SSR HTML first (fast LCP); GSAP subtly animates
 * from slightly offset positions and cleanly reverts on unmount.
 */
export function HeroEntrance({ children, className }: HeroEntranceProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: HERO_EASE } });

      // Stage 01 — Brand Identity & Eyebrow
      tl.from(
        "[data-hero-eyebrow]",
        {
          y: 14,
          opacity: 0,
          duration: HERO_TIMINGS.eyebrowDuration,
          clearProps: "transform,opacity",
        },
        HERO_TIMINGS.eyebrowDelay,
      );

      // Stage 02 — Masked Headline Line Reveal
      tl.from(
        "[data-hero-line]",
        {
          yPercent: 108,
          duration: HERO_TIMINGS.headingDuration,
          stagger: HERO_TIMINGS.headingStagger,
          clearProps: "transform",
        },
        HERO_TIMINGS.headingDelay,
      );

      // Stage 03 — Supporting Copy & CTAs
      tl.from(
        "[data-hero-copy]",
        {
          y: 18,
          opacity: 0,
          duration: HERO_TIMINGS.copyDuration,
          clearProps: "transform,opacity",
        },
        HERO_TIMINGS.copyDelay,
      );

      tl.from(
        "[data-hero-cta]",
        {
          y: 14,
          opacity: 0,
          duration: HERO_TIMINGS.ctaDuration,
          clearProps: "transform,opacity",
        },
        HERO_TIMINGS.ctaDelay,
      );

      // Stage 04 — 3D Visual Stage Appearance
      tl.from(
        "[data-hero-stage]",
        {
          scale: 0.94,
          opacity: 0,
          duration: HERO_TIMINGS.stageDuration,
          clearProps: "transform,opacity",
        },
        HERO_TIMINGS.stageDelay,
      );

      // Bottom Strip Settle
      tl.from(
        "[data-hero-footer]",
        {
          opacity: 0,
          duration: 0.55,
          clearProps: "opacity",
        },
        0.45,
      );
    }, scope);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
