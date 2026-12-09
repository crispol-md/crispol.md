"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Ruler, ShieldCheck } from "lucide-react";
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
    <div className="mx-auto max-w-[1200px] px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
      {/* Header */}
      <div className="max-w-3xl border-b border-[#0F0F0F]/12 pb-10">
        <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
          {copy.eyebrow}
        </span>
        <h1 className="font-display mt-3 text-[36px] leading-[1.02] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[52px]">
          {copy.title}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[#5A574F] sm:text-[18px]">
          {copy.subtitle}
        </p>
      </div>

      {/* 5 Engineering Pillars Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {TECHNOLOGIES.map((step, i) => (
          <motion.article
            key={step.index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className={`flex flex-col rounded-[22px] border border-[#0F0F0F]/12 bg-white p-3.5 sm:p-4 ${
              i === 4 ? "md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-6" : ""
            }`}
          >
            <div
              className={`relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#EFECE4] ${
                i === 4 ? "md:col-span-6" : ""
              }`}
            >
              <Image
                src={step.image}
                alt={step.alt[locale]}
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover"
              />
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
        <div className="max-w-2xl">
          <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
            {copy.mechanismsTitle}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A574F]">
            {copy.mechanismsSubtitle}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MECHANISMS_DETAIL.map((mech, idx) => (
            <div
              key={mech.id}
              className="flex flex-col justify-between rounded-[20px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-5"
            >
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
          ))}
        </div>
      </section>

      {/* 4 Fabrics Comparison */}
      <section className="mt-20">
        <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
          {copy.fabricsTitle}
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FABRIC_TEXTURES.map((tex) => (
            <div
              key={tex.id}
              className="flex flex-col rounded-[20px] border border-[#0F0F0F]/12 bg-white p-3"
            >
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
          ))}
        </div>
      </section>

      {/* Custom Geometry Banner */}
      <section className="mt-20 rounded-[24px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#9A6344]">
              <Ruler className="h-4 w-4" />
              ±5 см · 140×200 — 200×200
            </span>
            <h2 className="font-display mt-4 text-[30px] leading-[1.06] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
              {copy.customTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#0F0F0F]/85 sm:text-[16px]">
              {copy.customBody}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={catalogHref}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0F0F0F] px-6 text-[14px] font-medium text-white"
              >
                <span>{copy.ctaCatalog}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => openConsultation()}
                className="inline-flex min-h-[48px] items-center rounded-full border border-[#0F0F0F] bg-white px-6 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-white"
              >
                {copy.ctaConsult}
              </button>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-white lg:col-span-5">
            <Image
              src="/media/renders/siena/07.jpg"
              alt={copy.customTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
