"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { Reveal, RevealMedia } from "@/components/ui/MotionReveal";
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
  const [activeVideoProduct, setActiveVideoProduct] = useState<Product | null>(null);

  const featuredVideos = VIDEO_FEATURE_SLUGS.map((slug) => getProductBySlug(slug)).filter(
    (p): p is Product => Boolean(p)
  );

  useEffect(() => {
    if (!activeVideoProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideoProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideoProduct]);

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

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredVideos.map((product, idx) => {
          const categoryWord = getCategoryLabel(product.category, locale);
          return (
            <RevealMedia key={product.slug} delay={idx * 0.08} y={22}>
              <button
                type="button"
                onClick={() => setActiveVideoProduct(product)}
                className="group flex h-full w-full flex-col rounded-[20px] border border-[#0F0F0F]/12 bg-white p-2.5 text-left shadow-[0_2px_14px_rgba(15,15,15,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0F0F0F]/35 hover:shadow-[0_14px_34px_rgba(15,15,15,0.08)]"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-[16px] bg-[#1D1B18]">
                  <Image
                    src={product.renders[1] || product.renders[0]}
                    alt={`${categoryWord} ${product.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[#0F0F0F]/28 transition-colors duration-300 group-hover:bg-[#0F0F0F]/40" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="glass-dark flex h-12 w-12 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>

                  <span className="glass-pill-photo font-mono-tech absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium">
                    16:9 · {t.home.videoMotion.watchLabel}
                  </span>
                </div>

                <div className="flex w-full items-baseline justify-between gap-2 px-2 pt-3 pb-1.5">
                  <div className="min-w-0">
                    <span className="font-mono-tech block text-[11px] text-[#9A6344] uppercase">
                      {categoryWord}
                    </span>
                    <span className="font-display block truncate text-[19px] font-medium text-[#0F0F0F]">
                      {product.name}
                    </span>
                  </div>
                  <span className="font-mono-tech shrink-0 text-[14px] font-semibold text-[#0F0F0F]">
                    {formatPriceMdl(product.priceMdl)}
                  </span>
                </div>
              </button>
            </RevealMedia>
          );
        })}
      </div>

      {/* Liquid Glass YouTube Modal */}
      <AnimatePresence>
        {activeVideoProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveVideoProduct(null)}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F0F0F]/88 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-dark mb-4 flex w-full max-w-4xl items-center justify-between gap-3 rounded-full px-4 py-2 text-white"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-display truncate text-[17px] font-medium">
                  {getCategoryLabel(activeVideoProduct.category, locale)}{" "}
                  {activeVideoProduct.name}
                </span>
                <span className="font-mono-tech hidden text-[13px] text-[#EFE3DA] sm:inline">
                  {formatPriceMdl(activeVideoProduct.priceMdl)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={localizePath(`/catalog/${activeVideoProduct.slug}`, locale)}
                  onClick={() => setActiveVideoProduct(null)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#F7F5EE]"
                >
                  <span>{t.home.videoMotion.openModelLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveVideoProduct(null)}
                  aria-label={t.nav.close}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white hover:bg-white hover:text-[#0F0F0F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-[20px] border border-white/25 bg-black shadow-2xl"
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideoProduct.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
                title={activeVideoProduct.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
