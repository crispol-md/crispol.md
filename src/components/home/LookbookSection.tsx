"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CRISPOL_EASE, REVEAL_VIEWPORT, Reveal } from "@/components/ui/MotionReveal";
import { getCategoryLabel, getProductBySlug } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface LookbookTileConfig {
  slug: string;
  image: string;
  spanClass: string;
  aspectClass: string;
}

// 7 living interior + authentic family lifestyle frames (without overlapping Categories covers)
const LOOKBOOK_TILES: LookbookTileConfig[] = [
  {
    slug: "nova",
    image: "/media/renders/nova/04.jpg",
    spanClass: "md:col-span-7 md:row-span-2",
    aspectClass: "min-h-[280px] sm:min-h-[340px] md:h-full md:min-h-[520px]",
  },
  {
    slug: "alba",
    image: "/media/renders/alba/05.jpg",
    spanClass: "md:col-span-5",
    aspectClass: "min-h-[240px] md:min-h-[250px]",
  },
  {
    slug: "cruz",
    image: "/media/renders/cruz/01.jpg",
    spanClass: "md:col-span-5",
    aspectClass: "min-h-[240px] md:min-h-[250px]",
  },
  {
    slug: "cloud",
    image: "/media/renders/cloud/04.jpg",
    spanClass: "md:col-span-4",
    aspectClass: "min-h-[240px] sm:min-h-[280px]",
  },
  {
    slug: "luna",
    image: "/media/renders/luna/04.jpg",
    spanClass: "md:col-span-4",
    aspectClass: "min-h-[240px] sm:min-h-[280px]",
  },
  {
    slug: "mars",
    image: "/media/renders/mars/01.jpg",
    spanClass: "md:col-span-4",
    aspectClass: "min-h-[240px] sm:min-h-[280px]",
  },
  {
    slug: "linea",
    image: "/media/renders/linea/04.jpg",
    spanClass: "md:col-span-12",
    aspectClass: "min-h-[260px] sm:min-h-[340px] lg:min-h-[420px]",
  },
];

interface LookbookSectionProps {
  locale: Locale;
}

export function LookbookSection({ locale }: LookbookSectionProps) {
  const t = UI_COPY[locale];
  const catalogHref = localizePath("/catalog", locale);

  return (
    <section
      id="lookbook"
      className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Reveal y={20} className="max-w-2xl">
          <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
            {t.home.lookbookEyebrow}
          </span>
          <h2 className="font-display mt-2 text-[30px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[42px]">
            {t.home.lookbookTitle}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A574F]">
            {t.home.lookbookSubtitle}
          </p>
        </Reveal>

        <Reveal delay={0.1} y={16} className="shrink-0 self-start sm:self-auto">
          <Link
            href={catalogHref}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0F0F0F]/20 bg-white px-5 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white"
          >
            <span>{t.home.lookbookCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      {/* Asymmetric 7-Frame Bento Photo Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        {LOOKBOOK_TILES.map((tile, idx) => {
          const product = getProductBySlug(tile.slug);
          if (!product) return null;
          const categoryWord = getCategoryLabel(product.category, locale);
          const href = localizePath(`/catalog/${product.slug}`, locale);

          return (
            <motion.div
              key={tile.slug}
              initial={{ opacity: 0, y: 24, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={REVEAL_VIEWPORT}
              transition={{
                duration: 0.68,
                delay: (idx % 3) * 0.08,
                ease: CRISPOL_EASE,
              }}
              className={tile.spanClass}
            >
              <Link
                href={href}
                className={`group relative block h-full w-full overflow-hidden rounded-[20px] border border-[#0F0F0F]/12 bg-[#EFECE4] ${tile.aspectClass}`}
              >
                <Image
                  src={tile.image}
                  alt={`${categoryWord} ${product.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/30 to-transparent"
                />

                {/* Interactive Liquid Glass corner pill */}
                <div className="glass-dark absolute bottom-3 left-3 flex max-w-[calc(100%-24px)] items-center gap-3 rounded-full px-3.5 py-2 text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:bottom-4 sm:left-4 sm:px-4">
                  <div className="min-w-0">
                    <span className="font-mono-tech block text-[10px] tracking-wider text-white/75 uppercase">
                      {categoryWord}
                    </span>
                    <span className="font-display block truncate text-[15px] font-medium sm:text-[16px]">
                      {product.name} ·{" "}
                      <span className="font-mono-tech text-[14px] font-normal text-[#EFE3DA]">
                        {formatPriceMdl(product.priceMdl)}
                      </span>
                    </span>
                  </div>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#0F0F0F] transition-transform duration-300 group-hover:rotate-12">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
