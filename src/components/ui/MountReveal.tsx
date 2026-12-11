import React from "react";

interface MountRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
}

/**
 * Zero-JS CSS keyframe reveal for above-the-fold mount elements.
 * Starts immediately at First Paint without waiting for React hydration.
 */
export function MountReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.64,
  y = 18,
  scale = 1,
}: MountRevealProps) {
  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-scale": String(scale),
    "--reveal-delay": `${Math.round(delay * 1000)}ms`,
    "--reveal-duration": `${Math.round(duration * 1000)}ms`,
  } as React.CSSProperties;

  return (
    <div style={style} className={`crispol-mount-reveal ${className}`.trim()}>
      {children}
    </div>
  );
}
