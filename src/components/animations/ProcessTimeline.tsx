"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_EASE, SCROLL_REVEAL } from "@/lib/animation-config";
import { useViewportTier } from "@/hooks/useIsMobile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export interface ProcessTimelineProps {
  children: ReactNode;
  className?: string;
}

/**
 * Drives the sequential progression of the 4-step Process timeline:
 * - Scrubs each connecting progress bar (`[data-process-line]`) smoothly on scroll.
 * - Staggers step entrance (`[data-process-step]`) without scroll pinning or hijacking.
 */
export function ProcessTimeline({ children, className }: ProcessTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const viewportTier = useViewportTier();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const steps = container.querySelectorAll("[data-process-step]");
    const lines = container.querySelectorAll("[data-process-line]");
    const nodes = container.querySelectorAll("[data-process-node]");

    const ctx = gsap.context(() => {
      if (steps.length > 0) {
        gsap.from(steps, {
          y: SCROLL_REVEAL.distance[viewportTier],
          opacity: 0,
          duration: SCROLL_REVEAL.duration,
          stagger: 0.12,
          ease: SCROLL_EASE,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 84%",
            once: true,
          },
        });
      }

      if (lines.length > 0) {
        const progressTl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            end: "bottom 58%",
            scrub: 0.5,
          },
        });

        lines.forEach((line, index) => {
          progressTl.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, ease: "none", duration: 1 },
            index * 0.72,
          );

          const node = nodes[index];
          if (node) {
            progressTl.fromTo(
              node,
              { scale: 0.65, opacity: 0.4 },
              { scale: 1, opacity: 1, ease: "none", duration: 0.25 },
              index * 0.72,
            );
          }
        });
      }
    }, container);

    return () => ctx.revert();
  }, [reducedMotion, viewportTier]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
