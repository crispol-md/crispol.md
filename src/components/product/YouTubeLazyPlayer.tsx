"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface YouTubeLazyPlayerProps {
  youtubeId: string;
  posterSrc: string;
  title: string;
  playLabel: string;
  hintLabel: string;
  activated?: boolean;
  onActivate?: () => void;
}

export function YouTubeLazyPlayer({
  youtubeId,
  posterSrc,
  title,
  playLabel,
  hintLabel,
  activated: controlledActivated,
  onActivate,
}: YouTubeLazyPlayerProps) {
  const [internalActivated, setInternalActivated] = useState(false);
  const isActivated =
    typeof controlledActivated === "boolean"
      ? controlledActivated
      : internalActivated;

  const frame = useRef<HTMLIFrameElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const playing = isActivated && !offscreen;
  useEffect(() => {
    const element = frame.current;
    if (!element || !playing || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !document.fullscreenElement)
          setOffscreen(true);
      },
      { rootMargin: "160px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [playing]);

  const handleActivate = () => {
    setOffscreen(false);
    setInternalActivated(true);
    onActivate?.();
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[16px] bg-[#141311]">
      {playing ? (
        <div className="crispol-fade-in absolute inset-0 h-full w-full">
          <iframe
            ref={frame}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&iv_load_policy=3`}
            title={title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <button
          type="button"
          data-youtube-play-btn
          onClick={handleActivate}
          aria-label={playLabel}
          className="crispol-fade-in group absolute inset-0 h-full w-full text-left"
        >
          <Image
            src={posterSrc}
            alt={title}
            fill
            sizes="(max-width: 1024px) 100vw, 680px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-[#0F0F0F]/35 transition-colors duration-300 group-hover:bg-[#0F0F0F]/45" />

          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            <span className="glass-btn-white flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </span>
            <span className="glass-dark mt-4 rounded-full px-4 py-1.5 text-[14px] font-medium text-white">
              {playLabel}
            </span>
            <span className="font-mono-tech mt-2 text-[11px] tracking-wider text-white/85 uppercase">
              {hintLabel}
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
