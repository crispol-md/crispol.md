import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { ConsultActionButton } from "@/components/ui/ConsultActionButton";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { Reveal } from "@/components/ui/MotionReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { FABRIC_TEXTURES } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { MECHANISMS_DETAIL, TECHNOLOGIES } from "@/data/technologies";
import { localizePath } from "@/lib/format";
import { buildTechnologiesGraphJsonLd } from "@/lib/seo";
import type { Locale } from "@/types/catalog";

interface TechnologiesPageViewProps {
  locale: Locale;
}

export function TechnologiesPageView({ locale }: TechnologiesPageViewProps) {
  const isRo = locale === "ro";
  const t = UI_COPY[locale];
  const copy = t.pages.technologies;
  const catalogHref = localizePath("/catalog", locale);
  const techLd = buildTechnologiesGraphJsonLd(locale);

  return (
    <>
      <JsonLd data={techLd} />
      <div className="pb-16">
      {/* Cropped Full-Bleed Video Hero */}
      <FullBleedBanner
        id="page-hero-banner"
        videoSrc="/media/clips/tech-architecture.mp4"
        posterSrc="/media/clips/tech-architecture-poster.jpg"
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
            <Reveal
              key={step.index}
              y={22}
              delay={(i % 2) * 0.07}
              duration={0.64}
              className={i === 4 ? "md:col-span-2" : ""}
            >
              <article
                className={`glass-card-light flex h-full flex-col rounded-[22px] p-3.5 sm:p-4 ${
                  i === 4 ? "md:grid md:grid-cols-12 md:items-center md:gap-6" : ""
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
                      posterSizes="(max-width: 768px) 100vw, 680px"
                      label={step.alt[locale]}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={step.image}
                      alt={step.alt[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 680px"
                      className={`object-cover ${step.imagePosition ?? "object-center"}`}
                    />
                  )}
                  <span className="glass-pill-photo font-mono-tech absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium">
                    {step.spec[locale]}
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
              </article>
            </Reveal>
          ))}
        </div>

        {/* Mechanisms Breakdown: Clean 2 + 2 + 1 Bento Grid */}
        <section className="cv-section mt-20">
          <Reveal y={18} className="max-w-2xl">
            <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
              {copy.mechanismsTitle}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A574F]">
              {copy.mechanismsSubtitle}
            </p>
          </Reveal>

          <div
            data-mechanisms-bento
            className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {MECHANISMS_DETAIL.map((mech, idx) => {
              const isFeaturedFull = idx === MECHANISMS_DETAIL.length - 1;
              const labelFor = isRo ? "Potrivit pentru" : "Для чего подходит";
              const labelDur = isRo ? "Durabilitate" : "Ресурс";
              const labelComfort = isRo ? "Comoditate" : "Удобство";

              if (isFeaturedFull) {
                return (
                  <Reveal
                    key={mech.id}
                    delay={0.14}
                    y={20}
                    duration={0.58}
                    className="md:col-span-2"
                  >
                    <article className="grid gap-6 rounded-[24px] border border-[#0F0F0F]/12 bg-[#EFECE4]/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:p-7 md:grid-cols-12 md:items-center">
                      <div className="md:col-span-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-[12px] font-medium text-[#9A6344]">
                            0{idx + 1} · {mech.category[locale]}
                          </span>
                          <span className="font-mono-tech rounded-full bg-[#9A6344] px-3 py-1 text-[11px] font-medium text-white">
                            {mech.spec[locale]}
                          </span>
                        </div>
                        <h3 className="font-display mt-3 text-[24px] leading-tight font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[28px]">
                          {mech.name[locale]}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5A574F]">
                          {mech.summary[locale]}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:col-span-7">
                        {[
                          { label: labelFor, value: mech.bestFor[locale] },
                          { label: labelDur, value: mech.durability[locale] },
                          { label: labelComfort, value: mech.comfort[locale] },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="flex flex-col justify-between rounded-[18px] border border-white/90 bg-white/78 p-4 shadow-[0_6px_18px_rgba(15,15,15,0.04)] ring-1 ring-[#0F0F0F]/6"
                          >
                            <span className="font-mono-tech text-[10.5px] tracking-wider text-[#9A6344] uppercase">
                              {row.label}
                            </span>
                            <p className="mt-2 text-[14px] leading-snug font-medium text-[#0F0F0F]">
                              {row.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              }

              return (
                <Reveal
                  key={mech.id}
                  delay={(idx % 2) * 0.06}
                  y={20}
                  duration={0.58}
                  className="h-full"
                >
                  <article className="flex h-full flex-col justify-between rounded-[24px] border border-[#0F0F0F]/12 bg-[#EFECE4]/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.68)] sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[12px] font-medium text-[#9A6344]">
                          0{idx + 1} · {mech.category[locale]}
                        </span>
                        <span
                          className={`font-mono-tech rounded-full px-3 py-1 text-[11px] font-medium ${
                            idx === 0
                              ? "bg-[#0F0F0F] text-[#F7F5EE]"
                              : "glass-btn-light"
                          }`}
                        >
                          {mech.spec[locale]}
                        </span>
                      </div>
                      <h3 className="font-display mt-3 text-[23px] leading-tight font-medium tracking-[-0.02em] text-[#0F0F0F]">
                        {mech.name[locale]}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#5A574F]">
                        {mech.summary[locale]}
                      </p>
                    </div>

                    <div className="mt-5 space-y-2 rounded-[18px] border border-white/90 bg-white/75 p-4 ring-1 ring-[#0F0F0F]/6">
                      {[
                        { label: labelFor, value: mech.bestFor[locale] },
                        { label: labelDur, value: mech.durability[locale] },
                        { label: labelComfort, value: mech.comfort[locale] },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="flex items-baseline justify-between gap-3 border-b border-[#0F0F0F]/8 pb-2 text-[13px] last:border-b-0 last:pb-0"
                        >
                          <span className="font-mono-tech shrink-0 text-[10.5px] tracking-wider text-[#9A6344] uppercase">
                            {row.label}
                          </span>
                          <span className="text-right font-medium text-[#0F0F0F]">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 4 Fabrics Comparison */}
        <section id="fabrics" className="cv-section mt-20">
          <Reveal y={18}>
            <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
              {copy.fabricsTitle}
            </h2>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FABRIC_TEXTURES.map((tex, idx) => (
              <Reveal key={tex.id} delay={idx * 0.07} y={20} duration={0.58} className="h-full">
                <div className="glass-card-light flex h-full flex-col rounded-[20px] p-3">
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

      {/* Full-Bleed Bed Sizing & Lead Time Banner */}
      <div className="cv-section pt-20">
        <FullBleedBanner
          videoSrc="/media/clips/cat-bedroom.mp4"
          posterSrc="/media/clips/cat-bedroom-poster.jpg"
          imageAlt={copy.customTitle}
          eyebrow={
            locale === "ro"
              ? "90×200 - 200×200 cm · Termen 1-2 săptămâni"
              : "90×200 - 200×200 см · Срок 1-2 недели"
          }
          title={copy.customTitle}
          subtitle={copy.customBody}
          heightClassName="min-h-[420px] sm:min-h-[480px]"
          bottomSlot={
            <div className="flex flex-wrap gap-3">
              <Link
                href={catalogHref}
                className="glass-btn-white group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium"
              >
                <span>{copy.ctaCatalog}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <ConsultActionButton label={copy.ctaConsult} />
            </div>
          }
        />
      </div>
    </div>
    </>
  );
}
