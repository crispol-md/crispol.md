"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { TECHNOLOGIES } from "@/data/technologies";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

const TECH_EASE = [0.22, 1, 0.36, 1] as const;

interface TechnologiesSectionProps {
  locale: Locale;
}

export function TechnologiesSection({ locale }: TechnologiesSectionProps) {
  const t = UI_COPY[locale];
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const isDesktopRef = useRef(false);
  const isManualLockedRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const updateMatch = () => {
      isDesktopRef.current = mq.matches;
    };
    updateMatch();
    mq.addEventListener("change", updateMatch);
    return () => {
      mq.removeEventListener("change", updateMatch);
      if (lockTimerRef.current !== null) {
        clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isDesktopRef.current || isManualLockedRef.current) return;
    const total = TECHNOLOGIES.length;
    const clamped = Math.min(0.9999, Math.max(0, latest));
    const nextIdx = Math.floor(clamped * total);
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const handleStepClick = (idx: number) => {
    const clampedIdx = Math.min(TECHNOLOGIES.length - 1, Math.max(0, idx));
    setActiveIdx(clampedIdx);

    const el = containerRef.current;
    if (el && window.innerWidth >= 1024) {
      isManualLockedRef.current = true;
      if (lockTimerRef.current !== null) {
        clearTimeout(lockTimerRef.current);
      }
      lockTimerRef.current = setTimeout(() => {
        isManualLockedRef.current = false;
        lockTimerRef.current = null;
      }, 900);

      const rect = el.getBoundingClientRect();
      const docTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetProgress = (clampedIdx + 0.5) / TECHNOLOGIES.length;
      window.scrollTo({
        top: docTop + scrollable * targetProgress,
        behavior: "smooth",
      });
    }
  };

  const stepPrev = () => {
    handleStepClick((activeIdx - 1 + TECHNOLOGIES.length) % TECHNOLOGIES.length);
  };

  const stepNext = () => {
    handleStepClick((activeIdx + 1) % TECHNOLOGIES.length);
  };

  const activeStep = TECHNOLOGIES[activeIdx] ?? TECHNOLOGIES[0];
  const techHref = localizePath("/technologies", locale);
  const prevLabel = locale === "ru" ? "Предыдущий шаг" : "Pasul anterior";
  const nextLabel = locale === "ru" ? "Следующий шаг" : "Pasul următor";

  return (
    <section id="technologies" className="pt-20 sm:pt-28 lg:pt-12">
      <div ref={containerRef} className="relative lg:h-[400vh]">
        <div
          data-tech-sticky
          className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-16 lg:pb-6"
        >
          {/* Section Header */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:mb-6">
            <div>
              <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
                {t.home.techEyebrow}
              </span>
              <h2 className="font-display mt-1 text-[28px] leading-[1.06] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[34px] lg:text-[36px]">
                {t.home.techTitle}
              </h2>
            </div>

            <Link
              href={techHref}
              className="group inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-full border border-[#0F0F0F]/20 bg-white px-5 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white"
            >
              <span>{t.home.techAllCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile & Tablet Click-Only Controls (< 1024px) */}
          <div className="mb-4 flex items-center justify-between gap-2 lg:hidden">
            <div className="flex flex-wrap gap-1.5">
              {TECHNOLOGIES.map((step, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={step.index}
                    type="button"
                    data-tech-mobile-tab={step.index}
                    onClick={() => handleStepClick(idx)}
                    className={`font-mono-tech min-h-[38px] rounded-full border px-3.5 text-[12px] font-medium transition-colors ${
                      active
                        ? "border-[#0F0F0F] bg-[#0F0F0F] text-white"
                        : "border-[#0F0F0F]/15 bg-white text-[#5A574F]"
                    }`}
                  >
                    {step.index}
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                data-tech-prev
                onClick={stepPrev}
                aria-label={prevLabel}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-white text-[#0F0F0F] transition-colors active:bg-[#EFECE4]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                data-tech-next
                onClick={stepNext}
                aria-label={nextLabel}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-white text-[#0F0F0F] transition-colors active:bg-[#EFECE4]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 50 / 50 Sticky Split Showcase */}
          <div className="grid items-stretch gap-5 rounded-[24px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-3.5 sm:p-5 lg:grid-cols-12 lg:gap-7 lg:p-6">
            {/* Right Visual Stage (shown top on mobile, right 50% on desktop) */}
            <div className="relative order-1 aspect-[4/3] min-h-[250px] w-full overflow-hidden rounded-[20px] bg-[#1D1B18] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-[min(520px,calc(100vh-225px))] lg:min-h-[430px]">
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={activeStep.index}
                  initial={{ opacity: 0, scale: 1.035 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.5, ease: TECH_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeStep.image}
                    alt={activeStep.alt[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent"
              />

              <span className="glass-pill-photo font-mono-tech absolute bottom-3.5 left-3.5 z-10 max-w-[calc(100%-28px)] truncate rounded-full px-3.5 py-1.5 text-[12px] font-medium">
                {activeStep.spec}
              </span>
            </div>

            {/* Left 50% Editorial Focus & Step Navigator */}
            <div className="order-2 flex min-w-0 flex-col justify-between px-1 py-1 lg:order-1 lg:col-span-6 lg:px-2">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    data-tech-counter
                    className="font-mono-tech text-[14px] font-medium tracking-wider text-[#9A6344]"
                  >
                    {activeStep.index} / 0{TECHNOLOGIES.length}
                  </span>
                  <span className="font-mono-tech rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#0F0F0F]">
                    {activeStep.spec}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: TECH_EASE }}
                    className="mt-3.5"
                  >
                    <h3 className="font-display text-[24px] leading-[1.08] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[30px] lg:text-[34px]">
                      {activeStep.title[locale]}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed font-medium text-[#0F0F0F]/90 sm:text-[16px]">
                      {activeStep.summary[locale]}
                    </p>

                    <p className="mt-2 text-[14px] leading-relaxed text-[#5A574F] sm:text-[15px]">
                      {activeStep.detail[locale]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Click-Only 5-Step Progress Navigation (No Hover Triggers) */}
              <div className="relative mt-6 border-t border-[#0F0F0F]/12 pt-4">
                <div className="relative pl-4">
                  {/* Continuous Vertical Progress Rail */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 bottom-2 left-0 w-[3px] overflow-hidden rounded-full bg-[#0F0F0F]/10"
                  >
                    <motion.div
                      style={{ scaleY: scrollYProgress }}
                      className="hidden h-full w-full origin-top rounded-full bg-[#9A6344] lg:block"
                    />
                    <motion.div
                      animate={{ scaleY: (activeIdx + 1) / TECHNOLOGIES.length }}
                      transition={{ type: "spring", stiffness: 280, damping: 30 }}
                      className="h-full w-full origin-top rounded-full bg-[#9A6344] lg:hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    {TECHNOLOGIES.map((step, idx) => {
                      const active = idx === activeIdx;
                      return (
                        <button
                          key={step.index}
                          type="button"
                          data-tech-step={step.index}
                          onClick={() => handleStepClick(idx)}
                          className={`relative flex w-full items-center gap-3 rounded-[14px] px-3 py-2 text-left transition-colors duration-300 ${
                            active
                              ? "bg-white text-[#0F0F0F] shadow-xs"
                              : "text-[#5A574F]/75 hover:bg-white/55 hover:text-[#0F0F0F]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="tech-step-indicator"
                              transition={{ type: "spring", stiffness: 300, damping: 28 }}
                              className="absolute top-2 bottom-2 left-1 w-1 rounded-full bg-[#9A6344]"
                            />
                          )}
                          <span
                            className={`font-mono-tech pl-2 text-[12px] font-medium ${
                              active ? "text-[#9A6344]" : "text-[#5A574F]/65"
                            }`}
                          >
                            {step.index}
                          </span>
                          <span
                            className={`truncate text-[14px] ${
                              active ? "font-semibold text-[#0F0F0F]" : "font-normal"
                            }`}
                          >
                            {step.title[locale]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
