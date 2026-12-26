"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_EASE, SCROLL_REVEAL } from "@/lib/animation-config";
import { useViewportTier } from "@/hooks/useIsMobile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export interface StaggerRevealProps {
  children: ReactNode;
  itemSelector?: string;
  stagger?: number;
  duration?: number;
  distance?: number;
  start?: string;
  className?: string;
}

/**
 * Coordinates a single ScrollTrigger entrance across multiple sibling items.
 * Avoids creating one trigger per card/row while preserving crisp stagger rhythm.
 */
export function StaggerReveal({
  children,
  itemSelector = "[data-stagger-item]",
  stagger,
  duration = SCROLL_REVEAL.duration,
  distance,
  start = SCROLL_REVEAL.start,
  className,
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const viewportTier = useViewportTier();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const items = container.querySelectorAll(itemSelector);
    if (items.length === 0) return;

    const resolvedDistance =
      distance ?? SCROLL_REVEAL.distance[viewportTier];
    const resolvedStagger =
      stagger ?? SCROLL_REVEAL.stagger[viewportTier];

    const ctx = gsap.context(() => {
      gsap.from(items, {
        y: resolvedDistance,
        opacity: 0,
        duration,
        stagger: resolvedStagger,
        ease: SCROLL_EASE,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start,
          once: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [itemSelector, stagger, duration, distance, start, reducedMotion, viewportTier]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
