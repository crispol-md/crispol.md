"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";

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
  active?: boolean;
  posterSizes?: string;
  label?: string;
}

/**
 * Lightweight ambient looping video that defers downloading offscreen MP4s
 * until approached, renders an optimized Next/Image poster behind the video,
 * pauses when offscreen or hidden, and respects prefers-reduced-motion.
 */
export function AmbientVideo({
  src,
  poster,
  className = "h-full w-full object-cover",
  priority = false,
  active = true,
  posterSizes = "100vw",
  label,
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(priority);
  const [shouldLoad, setShouldLoad] = useState(priority && active);
  const [videoReady, setVideoReady] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotion
  );

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visible = entry.isIntersecting;
          setInView(visible);
          if (visible && active) {
            setShouldLoad(true);
          }
        }
      },
      { rootMargin: "280px 0px" }
    );

    observer.observe(videoEl);
    return () => {
      observer.disconnect();
    };
  }, [active]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (reducedMotion || !active || !inView) {
      videoEl.pause();
      return;
    }

    const playNow = () => {
      if (document.visibilityState === "hidden") return;
      void videoEl
        .play()
        .then(() => setVideoReady(true))
        .catch(() => {
          // Ignore browser autoplay block; optimized poster image remains visible
        });
    };

    playNow();

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        videoEl.pause();
      } else if (inView && active && !reducedMotion) {
        playNow();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      videoEl.pause();
    };
  }, [reducedMotion, active, inView, shouldLoad, src]);

  return (
    <>
      <Image
        src={poster}
        alt=""
        aria-hidden="true"
        fill
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        quality={80}
        sizes={posterSizes}
        className="object-cover object-center"
      />
      <video
        ref={videoRef}
        src={shouldLoad || (inView && active) ? src : undefined}
        muted
        loop
        playsInline
        preload={priority ? "metadata" : "none"}
        aria-label={label}
        onPlaying={() => setVideoReady(true)}
        className={`${className} transition-opacity duration-500 ${
          videoReady && active && !reducedMotion ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
