"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { CRISPOL_EASE, Reveal } from "@/components/ui/MotionReveal";
import { getCategoryLabel, getProductBySlug } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { Locale, Product } from "@/types/catalog";

const VIDEO_FEATURE_SLUGS = ["nova", "siena", "cruz", "monza"] as const;

interface VideoMotionSectionProps {
  locale: Locale;
}

export function VideoMotionSection({ locale }: VideoMotionSectionProps) {
  const t = UI_COPY[locale];

  const featuredVideos = useMemo(
    () =>
      VIDEO_FEATURE_SLUGS.map((slug) => getProductBySlug(slug)).filter(
        (p): p is Product => Boolean(p)
      ),
    []
  );

  const [activeSlug, setActiveSlug] = useState<string>(featuredVideos[0]?.slug ?? "nova");
  const [isPlaying, setIsPlaying] = useState(false);

  const activeIdx = Math.max(
    0,
    featuredVideos.findIndex((p) => p.slug === activeSlug)
  );
  const activeProduct = featuredVideos[activeIdx] ?? featuredVideos[0];

  if (!activeProduct) return null;

  const activeCategory = getCategoryLabel(activeProduct.category, locale);

  const handleSelectModel = (slug: string) => {
    if (slug === activeProduct.slug) return;
    setActiveSlug(slug);
    setIsPlaying(false);
  };

  return (
    <section
      id="video-motion"
      className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      <Reveal y={20} className="max-w-2xl">
        <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
          {t.home.videoMotion.eyebrow}
        </span>
        <h2 className="font-display mt-2 text-[30px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[40px]">
          {t.home.videoMotion.title}
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A574F]">
          {t.home.videoMotion.subtitle}
        </p>
      </Reveal>

      {/* Unified Condensed Liquid Glass Video Theater */}
      <Reveal
        y={22}
        delay={0.08}
        className="glass-card-light mt-7 rounded-[24px] p-2.5 sm:mt-8 sm:p-4 lg:p-5"
      >
        <div className="grid gap-3 lg:grid-cols-12 lg:items-stretch lg:gap-5">
          {/* Primary Lazy-Loaded 16:9 Cinema Stage */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-[18px] bg-[#141311]">
              <AnimatePresence initial={false} mode="sync">
                {isPlaying ? (
                  <motion.div
                    key={`yt-${activeProduct.slug}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="absolute inset-0 h-full w-full"
                  >
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${activeProduct.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
                      title={`${activeCategory} ${activeProduct.name}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </motion.div>
                ) : (
                  <motion.button
                    key={`poster-${activeProduct.slug}`}
                    type="button"
                    data-video-stage-play
                    onClick={() => setIsPlaying(true)}
                    aria-label={`${t.home.videoMotion.watchLabel} — ${activeProduct.name}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: CRISPOL_EASE }}
                    className="group absolute inset-0 h-full w-full text-left"
                  >
                    <Image
                      src={activeProduct.renders[1] || activeProduct.renders[0]}
                      alt={`${activeCategory} ${activeProduct.name}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 760px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/55 via-[#0F0F0F]/20 to-[#0F0F0F]/20 transition-colors duration-300 group-hover:from-[#0F0F0F]/65" />

                    <span className="glass-pill-photo font-mono-tech absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[10px] font-medium sm:top-3.5 sm:left-3.5 sm:px-3 sm:text-[11px]">
                      0{activeIdx + 1} / 0{featuredVideos.length} · 16:9
                    </span>

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                      <span className="glass-btn-white flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                        <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
                      </span>
                      <span className="glass-dark mt-3 rounded-full px-3.5 py-1 text-[12px] font-medium text-white sm:text-[13px]">
                        {t.home.videoMotion.watchLabel} · {activeProduct.name}
                      </span>
                    </div>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Active Model Meta & Model Link */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 px-1">
              <div className="min-w-0">
                <span className="font-mono-tech block text-[10.5px] tracking-wider text-[#9A6344] uppercase sm:text-[11px]">
                  {activeCategory}
                </span>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[24px]">
                    {activeProduct.name}
                  </h3>
                  <span className="font-mono-tech text-[14px] font-semibold text-[#0F0F0F]/85 sm:text-[15px]">
                    {formatPriceMdl(activeProduct.priceMdl)}
                  </span>
                </div>
              </div>

              <Link
                href={localizePath(`/catalog/${activeProduct.slug}`, locale)}
                className="glass-btn-light group inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-[13px] font-medium"
              >
                <span>{t.home.videoMotion.openModelLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Mobile 4-Reel Horizontal Selector Strip (Compact 1-Row Fit) */}
          <div
            role="tablist"
            aria-label={t.home.videoMotion.title}
            className="grid grid-cols-4 gap-2 lg:hidden"
          >
            {featuredVideos.map((product, idx) => {
              const active = product.slug === activeProduct.slug;
              return (
                <button
                  key={product.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-video-reel={product.slug}
                  onClick={() => handleSelectModel(product.slug)}
                  className={`flex flex-col rounded-[14px] p-1.5 text-left transition-all active:scale-95 ${
                    active ? "glass-btn-dark" : "glass-btn-light"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[9px] bg-[#1D1B18]">
                    <Image
                      src={product.renders[1] || product.renders[0]}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                    <span className="glass-dark absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full text-white">
                      <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5">
                    <span className="font-display truncate text-[12px] font-medium">
                      {product.name}
                    </span>
                    <span
                      className={`font-mono-tech shrink-0 text-[9.5px] ${
                        active ? "text-[#EFE3DA]" : "text-[#9A6344]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Desktop Vertical Frosted Playlist Stack */}
          <div
            role="tablist"
            aria-label={t.home.videoMotion.title}
            className="hidden lg:col-span-4 lg:flex lg:flex-col lg:justify-between lg:gap-2.5"
          >
            {featuredVideos.map((product, idx) => {
              const active = product.slug === activeProduct.slug;
              const categoryWord = getCategoryLabel(product.category, locale);
              return (
                <button
                  key={product.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-video-reel-desktop={product.slug}
                  onClick={() => handleSelectModel(product.slug)}
                  className={`group flex flex-1 items-center gap-3 rounded-[18px] p-2.5 text-left transition-all active:scale-[0.99] ${
                    active ? "glass-btn-dark" : "glass-btn-light"
                  }`}
                >
                  <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-[12px] bg-[#1D1B18]">
                    <Image
                      src={product.renders[1] || product.renders[0]}
                      alt={`${categoryWord} ${product.name}`}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/22">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full ${
                          active ? "glass-btn-white" : "glass-dark text-white"
                        }`}
                      >
                        <Play className="ml-0.5 h-3 w-3 fill-current" />
                      </span>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech text-[10px] tracking-wider uppercase ${
                          active ? "text-[#EFE3DA]" : "text-[#9A6344]"
                        }`}
                      >
                        0{idx + 1} · {categoryWord}
                      </span>
                    </div>
                    <p
                      className={`font-display mt-0.5 truncate text-[18px] font-medium ${
                        active ? "text-white" : "text-[#0F0F0F]"
                      }`}
                    >
                      {product.name}
                    </p>
                    <span
                      className={`font-mono-tech text-[12.5px] font-medium ${
                        active ? "text-white/80" : "text-[#5A574F]"
                      }`}
                    >
                      {formatPriceMdl(product.priceMdl)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
