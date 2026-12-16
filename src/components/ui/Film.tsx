"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/types/catalog";

export function Film({
  name,
  title,
  locale,
  priority = false,
}: {
  name: string;
  title: string;
  locale: Locale;
  priority?: boolean;
}) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && document.pictureInPictureElement !== video)
        video.pause();
    });
    observer.observe(video);
    video.focus({ preventScroll: true });
    return () => observer.disconnect();
  }, [started]);
  const src = "/media/clips/" + name;
  return started ? (
    <video
      ref={ref}
      controls
      muted
      playsInline
      autoPlay
      className="sig-clip"
      src={src + ".mp4"}
      aria-label={title}
    />
  ) : (
    <button
      className="film-cover sig-clip"
      aria-label={
        (locale === "ro" ? "Redă filmul · " : "Смотреть видео · ") + title
      }
      onClick={() => setStarted(true)}
    >
      <Image
        fill
        preload={priority}
        src={src + "-poster.jpg"}
        sizes="(max-width:820px) 91vw,44vw"
        alt=""
      />
      <Play strokeWidth={1.4} />
    </button>
  );
}
