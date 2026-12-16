"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { Play } from "lucide-react";
import { Heading, More } from "@/components/ui/Signature";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, getCategoryLabel, localizePath } from "@/lib/format";
import type { Locale, VideoFeaturedItem } from "@/types/catalog";

interface VideoMotionSectionProps {
  locale: Locale;
  items: VideoFeaturedItem[];
}

export function VideoMotionSection({ locale, items }: VideoMotionSectionProps) {
  const t = UI_COPY[locale];
  const [activeSlug, setActiveSlug] = useState<string>(
    items[0]?.slug ?? "nova",
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const film = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const element = film.current;
    if (!element || !isPlaying || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !document.fullscreenElement)
          setIsPlaying(false);
      },
      { rootMargin: "160px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [isPlaying]);

  const activeIdx = Math.max(
    0,
    items.findIndex((p) => p.slug === activeSlug),
  );
  const activeProduct = items[activeIdx] ?? items[0];

  if (!activeProduct) return null;

  const activeCategory = getCategoryLabel(activeProduct.category, locale);

  const handleSelectModel = (slug: string) => {
    if (slug === activeProduct.slug) return;
    setActiveSlug(slug);
    setIsPlaying(false);
  };

  const ro = locale === "ro";
  return (
    <section id="video-motion" className="sig-section sig-film">
      <div className="sig-wrap">
        <div className="sig-row">
          <Heading title={ro ? "Modele în mișcare" : "Мебель в движении"} />
          <div className="sig-tabs">
            {items.map((item) => (
              <button
                key={item.slug}
                data-video-reel={item.slug}
                onClick={() => handleSelectModel(item.slug)}
                aria-pressed={item === activeProduct}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div className="sig-frame">
          {isPlaying ? (
            <iframe
              ref={film}
              className="size-full"
              title={activeProduct.name}
              src={
                "https://www.youtube-nocookie.com/embed/" +
                activeProduct.youtubeId +
                "?autoplay=1&rel=0&playsinline=1&iv_load_policy=3"
              }
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              data-video-stage-play
              className="relative block size-full"
              onClick={() => setIsPlaying(true)}
              aria-label={
                t.home.videoMotion.watchLabel + " " + activeProduct.name
              }
            >
              <Image
                key={activeSlug}
                src={activeProduct.posterImage}
                className="sig-motion"
                alt={activeProduct.name}
                fill
                sizes="90vw"
              />
              <Play />
            </button>
          )}
        </div>
        <div className="sig-row">
          <More href={localizePath("/catalog/" + activeSlug, locale)}>
            {activeCategory} {activeProduct.name}
          </More>
          {formatPriceMdl(activeProduct.priceMdl)}
        </div>
      </div>
    </section>
  );
}
