"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Ruler, ShieldCheck } from "lucide-react";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { CRISPOL_EASE, REVEAL_VIEWPORT, Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { FABRIC_TEXTURES } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { MECHANISMS_DETAIL, TECHNOLOGIES } from "@/data/technologies";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface TechnologiesPageViewProps {
  locale: Locale;
}

export function TechnologiesPageView({ locale }: TechnologiesPageViewProps) {
  const { openConsultation } = useApp();
  const t = UI_COPY[locale];
  const copy = t.pages.technologies;
  const catalogHref = localizePath("/catalog", locale);

  return (
    <div className="pb-16">
      {/* Cropped Full-Bleed Video Hero */}
      <FullBleedBanner
        id="page-hero-banner"
        videoSrc="/media/clips/kitten-anticlaw.mp4"
        posterSrc="/media/clips/kitten-anticlaw-poster.jpg"
        imageAlt={copy.title}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        headingAs="h1"
        heightClassName="min-h-[320px] sm:min-h-[400px]"
      />

      <div className="mx-auto max-w-[1200px] px-4 pt-12 sm:px-6 sm:pt-16">
        {/* 5 Engineering Pillars Grid (with ambient lifestyle clips where available) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNOLOGIES.map((step, i) => (
            <motion.article
              key={step.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.64, delay: (i % 2) * 0.07, ease: CRISPOL_EASE }}
              className={`flex flex-col rounded-[22px] border border-[#0F0F0F]/12 bg-white p-3.5 sm:p-4 ${
                i === 4 ? "md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-6" : ""
              }`}
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#1D1B18] ${
                  i === 4 ? "md:col-span-6" : ""
                }`}
              >
                {step.video && step.poster ? (
                  <AmbientVideo
                    src={step.video}
                    poster={step.poster}
                    label={step.alt[locale]}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={step.image}
                    alt={step.alt[locale]}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 680px"
                    className={`object-cover ${step.imagePosition ?? "object-center"}`}
                  />
                )}
                <span className="glass-pill-photo font-mono-tech absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium">
                  {step.spec}
                </span>
              </div>

              <div className={`px-2 pt-4 pb-2 ${i === 4 ? "md:col-span-6 md:pt-0" : ""}`}>
                <span className="font-mono-tech text-[12px] font-medium text-[#9A6344]">
                  {step.index}
                </span>
                <h2 className="font-display mt-1.5 text-[24px] leading-tight font-medium tracking-[-0.02em] text-[#0F0F0F]">
                  {step.title[locale]}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#0F0F0F]/85">
                  {step.summary[locale]}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5A574F]">
                  {step.detail[locale]}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mechanisms Breakdown */}
        <section className="mt-20">
          <Reveal y={18} className="max-w-2xl">
            <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
              {copy.mechanismsTitle}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A574F]">
              {copy.mechanismsSubtitle}
            </p>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MECHANISMS_DETAIL.map((mech, idx) => (
              <Reveal
                key={mech.id}
                delay={(idx % 3) * 0.06}
                y={20}
                duration={0.58}
                className="h-full"
              >
                <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[12px] font-medium text-[#9A6344]">
                        0{idx + 1} · {mech.category[locale]}
                      </span>
                      <span className="font-mono-tech rounded-full bg-white px-2.5 py-0.5 text-[11px] text-[#0F0F0F]">
                        {mech.spec}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-[22px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                      {mech.name[locale]}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#0F0F0F]/85">
                      {mech.summary[locale]}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#0F0F0F]/10 pt-3 text-[13px] text-[#5A574F]">
                    <ShieldCheck className="mr-1.5 inline-block h-4 w-4 text-[#9A6344]" />
                    {mech.idealFor[locale]}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4 Fabrics Comparison */}
        <section className="mt-20">
          <Reveal y={18}>
            <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
              {copy.fabricsTitle}
            </h2>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FABRIC_TEXTURES.map((tex, idx) => (
              <Reveal key={tex.id} delay={idx * 0.07} y={20} duration={0.58} className="h-full">
                <div className="flex h-full flex-col rounded-[20px] border border-[#0F0F0F]/12 bg-white p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EFECE4]">
                    <Image
                      src={tex.image}
                      alt={tex.name[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover"
                    />
                    <span className="glass-pill-photo font-mono-tech absolute bottom-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px]">
                      {tex.specBadge}
                    </span>
                  </div>
                  <div className="px-1.5 pt-3 pb-1.5">
                    <h3 className="font-display text-[19px] font-medium text-[#0F0F0F]">
                      {tex.name[locale]}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A574F]">
                      {tex.description[locale]}
                    </p>
                    <span className="font-mono-tech mt-3 block text-[11px] text-[#9A6344]">
                      {tex.careNote[locale]}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* Full-Bleed Custom Geometry Banner with Calm Cat Bedroom Clip */}
      <div className="pt-20">
        <FullBleedBanner
          videoSrc="/media/clips/cat-bedroom.mp4"
          posterSrc="/media/clips/cat-bedroom-poster.jpg"
          imageAlt={copy.customTitle}
          eyebrow="±5 см · 140×200 — 200×200"
          title={copy.customTitle}
          subtitle={copy.customBody}
          heightClassName="min-h-[420px] sm:min-h-[480px]"
          bottomSlot={
            <div className="flex flex-wrap gap-3">
              <Link
                href={catalogHref}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#F7F5EE]"
              >
                <span>{copy.ctaCatalog}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => openConsultation()}
                className="glass-dark inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium text-white transition-colors hover:bg-white/20"
              >
                <Ruler className="h-4 w-4 text-[#EFE3DA]" />
                <span>{copy.ctaConsult}</span>
              </button>
            </div>
          }
        />
      </div>
    </div>
  );
}
