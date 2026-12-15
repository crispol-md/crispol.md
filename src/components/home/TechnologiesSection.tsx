"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { Reveal } from "@/components/ui/MotionReveal";
import { TECHNOLOGIES } from "@/data/technologies";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface TechnologiesSectionProps {
  locale: Locale;
}

export function TechnologiesSection({ locale }: TechnologiesSectionProps) {
  const t = UI_COPY[locale];
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const stepPrev = () => {
    setActiveIdx((activeIdx - 1 + TECHNOLOGIES.length) % TECHNOLOGIES.length);
  };

  const stepNext = () => {
    setActiveIdx((activeIdx + 1) % TECHNOLOGIES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      touchStartRef.current = null;
      return;
    }
    const dx = touchStartRef.current.x - touch.clientX;
    const dy = touchStartRef.current.y - touch.clientY;
    touchStartRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) stepNext();
      else stepPrev();
    }
  };

  const activeStep = TECHNOLOGIES[activeIdx] ?? TECHNOLOGIES[0];
  const techHref = localizePath("/technologies", locale);
  const prevLabel = locale === "ru" ? "Предыдущий шаг" : "Pasul anterior";
  const nextLabel = locale === "ru" ? "Следующий шаг" : "Pasul următor";

  return (
    <section id="technologies" className="cv-section px-5 pt-16 sm:px-8">
      <div className="mx-auto max-w-[1376px]">
        {/* Edge-to-Edge Frameless Full-Viewport Split Showcase */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="grid grid-cols-1 overflow-hidden rounded-xl bg-[#f1eee8] lg:grid-cols-2"
        >
          {/* Right Visual Edge-to-Edge Half: Stacked Slides for Zero-Flicker Crossfade */}
          <div className="relative order-1 aspect-[4/3] w-full overflow-hidden bg-stone-800 sm:aspect-video lg:order-2 lg:aspect-auto lg:min-h-[610px]">
            {TECHNOLOGIES.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={step.index}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 h-full w-full transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-[1.03] opacity-0"
                  }`}
                >
                  {step.video && step.poster ? (
                    <AmbientVideo
                      src={step.video}
                      poster={step.poster}
                      active={isActive}
                      posterSizes="(max-width: 1024px) 100vw, 50vw"
                      label={step.alt[locale]}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <Image
                      src={step.image}
                      alt={step.alt[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={`object-cover ${step.imagePosition ?? "object-center"}`}
                    />
                  )}
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-black/45 to-transparent lg:h-32"
            />

            <span className="glass-dark font-mono-tech absolute bottom-3 left-3 z-20 max-w-[calc(100%-24px)] rounded-lg px-3 py-1 text-[13px] font-medium text-white lg:bottom-5 lg:left-5 lg:max-w-[calc(100%-40px)] lg:px-4 lg:py-1.5 lg:text-[12px]">
              {activeStep.spec[locale]}
            </span>
          </div>

          {/* Left Editorial Half: Strictly Shows ONLY ONE Active Step At a Time */}
          <div className="order-2 flex min-w-0 flex-col justify-between gap-5 p-5 sm:p-8 lg:order-1 xl:p-12">
            {/* Minimal Header Eyebrow + Detail Link */}
            <Reveal y={16} duration={0.6}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F0F0F]/10 pb-2.5 lg:pb-4">
                <div>
                  <span className="font-mono-tech text-[13px] tracking-[0.08em] text-[#9A6344] uppercase sm:text-[12px]">
                    {t.home.techEyebrow}
                  </span>
                  <h2 className="font-display mt-0.5 text-[18px] font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[22px] lg:text-[26px]">
                    {t.home.techTitle}
                  </h2>
                </div>

                <span
                  data-tech-counter
                  className="glass-btn-light font-mono-tech rounded-full px-3 py-0.5 text-[12px] font-medium tracking-wider !text-[#9A6344] lg:px-3.5 lg:py-1 lg:text-[13px]"
                >
                  {activeStep.index} / 0{TECHNOLOGIES.length}
                </span>
              </div>
            </Reveal>

            {/* Single Focused Active Principle */}
            <div aria-live="polite" className="my-auto py-2 sm:py-4 lg:py-0">
              <div key={activeStep.index} className="crispol-step-enter max-w-xl">
                <span className="font-mono-tech inline-flex items-center rounded-full border border-[#9A6344]/25 bg-[#9A6344]/8 px-2.5 py-0.5 text-[13px] font-medium text-[#9A6344] sm:px-3 sm:py-1 sm:text-[13px]">
                  {activeStep.spec[locale]}
                </span>

                <h3 className="font-display mt-2.5 text-[22px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:mt-4 sm:text-[34px] xl:text-[46px]">
                  {activeStep.title[locale]}
                </h3>

                <p className="mt-2 text-[14px] leading-snug font-medium text-[#0F0F0F]/90 sm:mt-4 sm:text-[18px] sm:leading-relaxed">
                  {activeStep.summary[locale]}
                </p>

                <p className="mt-1.5 text-[15px] leading-relaxed text-[#5A574F] sm:mt-3 sm:text-[16px]">
                  {activeStep.detail[locale]}
                </p>
              </div>
            </div>

            {/* Clean Bottom Controls: 5 Progress Bars + Prev/Next + CTA */}
            <div className="space-y-3 border-t border-[#0F0F0F]/10 pt-3 lg:space-y-4 lg:pt-5">
              {/* Thin Clickable 5-Segment Progress Bar */}
              <div className="grid grid-cols-5 gap-2" role="tablist" aria-label={t.home.techTitle}>
                {TECHNOLOGIES.map((step, idx) => {
                  const isActive = idx === activeIdx;
                  const isPassed = idx < activeIdx;
                  return (
                    <button
                      key={step.index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${step.index}. ${step.title[locale]}`}
                      data-tech-tab={step.index}
                      onClick={() => setActiveIdx(idx)}
                      className="group flex flex-col gap-1.5 py-1 text-left"
                    >
                      <span
                        className={`block h-1.5 w-full rounded-full transition-colors duration-300 ${
                          isActive
                            ? "bg-[#9A6344]"
                            : isPassed
                            ? "bg-[#0F0F0F]/45"
                            : "bg-[#0F0F0F]/15 group-hover:bg-[#0F0F0F]/30"
                        }`}
                      />
                      <span
                        className={`font-mono-tech text-[13px] transition-colors ${
                          isActive ? "font-semibold text-[#0F0F0F]" : "text-[#5A574F]"
                        }`}
                      >
                        {step.index}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-tech-prev
                    onClick={stepPrev}
                    aria-label={prevLabel}
                    className="glass-btn-light flex h-11 w-11 items-center justify-center rounded-full active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    data-tech-next
                    onClick={stepNext}
                    aria-label={nextLabel}
                    className="glass-btn-light flex h-11 w-11 items-center justify-center rounded-full active:scale-95"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  href={techHref}
                  className="glass-btn-light group inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[14px] font-medium active:scale-[0.98]"
                >
                  <span>{t.home.techAllCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
