"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getReducedMotionSnapshot = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerReducedMotion = () => false;

interface AmbientVideoProps {
  src: string;
  poster: string;
  className?: string;
  priority?: boolean;
  label?: string;
}

/**
 * Lightweight ambient looping video that only plays when near/inside the viewport
 * and respects prefers-reduced-motion by pausing cleanly on the poster frame.
 */
export function AmbientVideo({
  src,
  poster,
  className = "h-full w-full object-cover",
  priority = false,
  label,
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotion
  );

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (reducedMotion) {
      videoEl.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void videoEl.play().catch(() => {
              // Ignore browser autoplay block; poster stays visible
            });
          } else {
            videoEl.pause();
          }
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(videoEl);
    return () => {
      observer.disconnect();
      videoEl.pause();
    };
  }, [reducedMotion, src]);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      autoPlay={!reducedMotion && priority}
      preload={priority ? "metadata" : "none"}
      poster={poster}
      aria-label={label}
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
