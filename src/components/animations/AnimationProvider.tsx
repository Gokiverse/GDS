"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { LENIS_CONFIG } from "@/lib/animation-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export interface AnimationProviderProps {
  children: ReactNode;
}

/**
 * Unified Lenis + GSAP ScrollTrigger host with a single ticker loop.
 * - Preserves native touch scrolling and anchor navigation.
 * - Refreshes ScrollTrigger positions across App Router navigations.
 * - Disables smooth scrolling when prefers-reduced-motion is active.
 */
export function AnimationProvider({ children }: AnimationProviderProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const progressEl = progressRef.current;

    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: LENIS_CONFIG.lerp,
        smoothWheel: LENIS_CONFIG.smoothWheel,
        syncTouch: LENIS_CONFIG.syncTouch,
        anchors: LENIS_CONFIG.anchors,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (progressEl && !reducedMotion) {
        gsap.set(progressEl, { scaleX: 0, transformOrigin: "left center" });
        gsap.to(progressEl, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
      if (onTick) {
        gsap.ticker.remove(onTick);
      }
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Refresh ScrollTrigger measurements whenever the active route changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[var(--z-modal)] h-[2px] origin-left scale-x-0 bg-accent-text/80"
      />
      {children}
    </>
  );
}
