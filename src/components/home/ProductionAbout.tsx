"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import {
  CRISPOL_EASE,
  REVEAL_VIEWPORT,
  Reveal,
  RevealMedia,
} from "@/components/ui/MotionReveal";
import { BRAND } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

const FAMILY_MOSAIC = [
  {
    src: "/media/renders/plana/05.jpg",
    slug: "plana",
    captionRu: "Утреннее тепло · Plana",
    captionRo: "Căldura dimineților · Plana",
  },
  {
    src: "/media/renders/luna/04.jpg",
    slug: "luna",
    captionRu: "Мама с дочкой за книгой · Luna",
    captionRo: "Mama cu fetița la lectură · Luna",
  },
  {
    src: "/media/renders/neo/04.jpg",
    slug: "neo",
    captionRu: "Спокойствие с питомцами · Neo",
    captionRo: "Liniște cu animalele de companie · Neo",
  },
  {
    src: "/media/renders/riva/06.jpg",
    slug: "riva",
    captionRu: "Запас прочности · Riva",
    captionRo: "Rezistență reală · Riva",
  },
] as const;

interface ProductionAboutProps {
  locale: Locale;
}

export function ProductionAbout({ locale }: ProductionAboutProps) {
  const t = UI_COPY[locale];
  const isRo = locale === "ro";
  const aboutHref = localizePath("/about", locale);
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="w-full pt-20 sm:pt-28">
      {/* Full-Bleed Edge-to-Edge Video Stage */}
      <div className="relative flex min-h-[540px] w-full flex-col justify-end overflow-hidden bg-[#1A1816] sm:min-h-[600px] lg:min-h-[640px]">
        <motion.div
          initial={prefersReduced ? false : { scale: 1.04, opacity: 0.92 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: prefersReduced ? 0.01 : 0.95, ease: CRISPOL_EASE }}
          className="pointer-events-none absolute inset-0"
        >
          <AmbientVideo
            src="/media/clips/dad-son-lego.mp4"
            poster="/media/clips/dad-son-lego-poster.jpg"
            label={t.home.aboutLead}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/86 via-[#0F0F0F]/42 to-[#0F0F0F]/22"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal y={22} className="min-w-0 lg:col-span-7">
              <span className="glass-dark font-mono-tech inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.08em] text-white/95 uppercase sm:text-[12px]">
                {t.home.aboutEyebrow}
              </span>
              <h2 className="font-display mt-3 text-[34px] leading-[1.02] font-medium tracking-[-0.03em] text-white sm:text-[46px] lg:text-[52px]">
                {t.home.aboutLead}
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/88 sm:text-[17px]">
                {t.home.aboutBody}
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              y={20}
              className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end"
            >
              <div className="flex flex-wrap gap-2 text-[11px] text-white/90 sm:justify-end">
                <span className="glass-dark rounded-full px-3 py-1 font-medium">
                  {BRAND.legalName}
                </span>
                <span className="glass-dark font-mono-tech rounded-full px-3 py-1">
                  IDNO {BRAND.idno}
                </span>
                <span className="glass-dark rounded-full px-3 py-1">
                  {BRAND.factoryAddress[locale]}
                </span>
              </div>

              <Link
                href={aboutHref}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white bg-white px-6 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#F7F5EE]"
              >
                <span>{t.home.aboutCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          {/* 4 Floating Liquid-Glass Stats */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {t.home.aboutStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  duration: prefersReduced ? 0.01 : 0.58,
                  delay: prefersReduced ? 0 : 0.12 + idx * 0.06,
                  ease: CRISPOL_EASE,
                }}
                className="glass-dark rounded-[18px] px-4 py-3.5 text-white sm:px-5 sm:py-4"
              >
                <span className="font-display block text-[26px] font-medium tracking-[-0.03em] text-white sm:text-[32px]">
                  {stat.value}
                </span>
                <span className="mt-0.5 block text-[12px] leading-snug text-white/85 sm:text-[13px]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Edge-to-Edge 4-Photo Real Family Moments Strip */}
      <div className="grid w-full grid-cols-2 gap-1 bg-[#F7F5EE] pt-1 lg:grid-cols-4">
        {FAMILY_MOSAIC.map((item, idx) => (
          <RevealMedia key={item.slug} delay={idx * 0.07} y={20}>
            <Link
              href={localizePath(`/catalog/${item.slug}`, locale)}
              className="group relative block aspect-[16/10] overflow-hidden bg-[#1D1B18]"
            >
              <Image
                src={item.src}
                alt={isRo ? item.captionRo : item.captionRu}
                fill
                quality={90}
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
              />
              <span className="glass-dark absolute bottom-2.5 left-2.5 rounded-full px-3 py-1 text-[11px] font-medium text-white">
                {isRo ? item.captionRo : item.captionRu}
              </span>
            </Link>
          </RevealMedia>
        ))}
      </div>
    </section>
  );
}
