"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE_REVEAL, MASK_EASE } from "@/lib/animation-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export type ImageRevealDirection = "up" | "left";

export interface ImageRevealProps {
  children: ReactNode;
  direction?: ImageRevealDirection;
  delay?: number;
  className?: string;
}

/**
 * Architectural clip-path mask reveal with gentle internal scale settle.
 * Uses GPU-composited clip-path + transform only and disables under reduced motion.
 */
export function ImageReveal({
  children,
  direction = "up",
  delay = 0,
  className,
}: ImageRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || reducedMotion) return;

    const fromClip =
      direction === "left"
        ? "inset(0% 100% 0% 0%)"
        : "inset(100% 0% 0% 0%)";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay,
        scrollTrigger: {
          trigger: outer,
          start: IMAGE_REVEAL.start,
          once: true,
        },
      });

      tl.fromTo(
        outer,
        { clipPath: fromClip },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: IMAGE_REVEAL.duration,
          ease: MASK_EASE,
          clearProps: "clipPath",
        },
        0,
      ).fromTo(
        inner,
        { scale: IMAGE_REVEAL.scaleFrom },
        {
          scale: 1,
          duration: IMAGE_REVEAL.duration * 1.15,
          ease: "power3.out",
          clearProps: "transform",
        },
        0,
      );
    }, outer);

    return () => ctx.revert();
  }, [direction, delay, reducedMotion]);

  return (
    <div ref={outerRef} className={className}>
      <div ref={innerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
