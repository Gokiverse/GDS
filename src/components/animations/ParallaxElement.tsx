"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PARALLAX_AMOUNTS } from "@/lib/animation-config";
import { useViewportTier } from "@/hooks/useIsMobile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export interface ParallaxElementProps {
  children: ReactNode;
  amount?: number;
  className?: string;
}

/**
 * Restrained scrubbed vertical parallax drift.
 * Automatically disabled on mobile and under prefers-reduced-motion.
 */
export function ParallaxElement({
  children,
  amount,
  className,
}: ParallaxElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const viewportTier = useViewportTier();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const resolvedAmount =
      amount ?? PARALLAX_AMOUNTS[viewportTier];
    if (resolvedAmount === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: resolvedAmount },
        {
          y: -resolvedAmount,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [amount, reducedMotion, viewportTier]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
