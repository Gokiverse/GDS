"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_EASE, SCROLL_REVEAL } from "@/lib/animation-config";
import { useViewportTier } from "@/hooks/useIsMobile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export type ScrollRevealVariant =
  | "fade-up"
  | "fade-in"
  | "slide-left"
  | "slide-right";

export interface ScrollRevealProps {
  children: ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  duration?: number;
  distance?: number;
  start?: string;
  className?: string;
}

/**
 * Reusable GSAP ScrollTrigger entrance reveal.
 * Renders content visible in SSR HTML first (gsap.from), runs once on entry,
 * scales motion distance per viewport tier, and skips cleanly under reduced motion.
 */
export function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = SCROLL_REVEAL.duration,
  distance,
  start = SCROLL_REVEAL.start,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const viewportTier = useViewportTier();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const resolvedDistance =
      distance ?? SCROLL_REVEAL.distance[viewportTier];

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      duration,
      delay,
      ease: SCROLL_EASE,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: el,
        start,
        once: true,
      },
    };

    if (variant === "fade-up") {
      fromVars.y = resolvedDistance;
    } else if (variant === "slide-left") {
      fromVars.x = resolvedDistance;
    } else if (variant === "slide-right") {
      fromVars.x = -resolvedDistance;
    }

    const ctx = gsap.context(() => {
      gsap.from(el, fromVars);
    }, el);

    return () => ctx.revert();
  }, [variant, delay, duration, distance, start, reducedMotion, viewportTier]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
