"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface MotionButtonWrapProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle spring-damped UI interaction wrapper for Hero CTA links.
 * Uses Motion cleanly separated from GSAP entrance timelines and R3F 3D motion.
 */
export function MotionButtonWrap({
  children,
  className,
}: MotionButtonWrapProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 28, mass: 0.7 }}
    >
      {children}
    </motion.div>
  );
}
