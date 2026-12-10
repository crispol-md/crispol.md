"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const CRISPOL_EASE = [0.22, 1, 0.36, 1] as const;

export const REVEAL_VIEWPORT = { once: true, amount: "some" } as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  mode?: "inView" | "mount";
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
}

/**
 * Architectural entrance wrapper using consistent easing, viewport visibility,
 * and reduced-motion support across Crispol pages.
 */
export function Reveal({
  children,
  className,
  mode = "inView",
  delay = 0,
  duration = 0.68,
  y = 22,
  scale = 1,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  const initial = prefersReduced ? { opacity: 0 } : { opacity: 0, y, scale };
  const visible = { opacity: 1, y: 0, scale: 1 };
  const transition = {
    duration: prefersReduced ? 0.01 : duration,
    delay: prefersReduced ? 0 : delay,
    ease: CRISPOL_EASE,
  };

  if (mode === "mount") {
    return (
      <motion.div
        initial={initial}
        animate={visible}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={visible}
      viewport={REVEAL_VIEWPORT}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Soft depth-settle entrance wrapper tuned for photography, videos, and cards.
 */
export function RevealMedia({
  children,
  className,
  mode = "inView",
  delay = 0,
  duration = 0.72,
  y = 22,
  scale = 0.975,
}: RevealProps) {
  return (
    <Reveal
      mode={mode}
      delay={delay}
      duration={duration}
      y={y}
      scale={scale}
      className={className}
    >
      {children}
    </Reveal>
  );
}
