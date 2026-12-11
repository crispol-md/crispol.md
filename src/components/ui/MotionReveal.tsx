"use client";

import React, { useEffect, useRef } from "react";
import { MountReveal } from "@/components/ui/MountReveal";

export const CRISPOL_EASE = [0.22, 1, 0.36, 1] as const;

let sharedObserver: IntersectionObserver | null = null;

function getSharedRevealObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -16px 0px" }
    );
  }
  return sharedObserver;
}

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
 * Architectural entrance wrapper using CSS compositor transforms and a single
 * shared IntersectionObserver (zero React state re-renders during scroll).
 */
export function Reveal({
  children,
  className = "",
  mode = "inView",
  delay = 0,
  duration = 0.68,
  y = 22,
  scale = 1,
}: RevealProps) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode === "mount") return;
    const el = elRef.current;
    if (!el) return;

    const observer = getSharedRevealObserver();
    if (!observer) {
      el.dataset.revealed = "true";
      return;
    }

    observer.observe(el);
    return () => {
      observer.unobserve(el);
    };
  }, [mode]);

  if (mode === "mount") {
    return (
      <MountReveal
        delay={delay}
        duration={duration}
        y={y}
        scale={scale}
        className={className}
      >
        {children}
      </MountReveal>
    );
  }

  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-scale": String(scale),
    "--reveal-delay": `${Math.round(delay * 1000)}ms`,
    "--reveal-duration": `${Math.round(duration * 1000)}ms`,
  } as React.CSSProperties;

  return (
    <div
      ref={elRef}
      style={style}
      className={`crispol-inview-reveal ${className}`.trim()}
    >
      {children}
    </div>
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
