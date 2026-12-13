"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface LifestyleSlide {
  src: string;
  altRu: string;
  altRo: string;
  objectPosition?: string;
}

const LIFESTYLE_SLIDES: LifestyleSlide[] = [
  {
    src: "/media/renders/neo/04.jpg",
    altRu: "Отдых дома рядом с золотистым ретривером на диване Neo Crispol",
    altRo: "Confort zilnic acasă alături de câine pe canapeaua Neo Crispol",
    objectPosition: "object-[50%_38%]",
  },
  {
    src: "/media/renders/vesta/04.jpg",
    altRu: "Котёнок на диване Vesta в износостойкой ткани Антикоготь",
    altRo: "Pisoi pe canapeaua Vesta cu stofă rezistentă Anti-gheare",
    objectPosition: "object-[50%_42%]",
  },
  {
    src: "/media/renders/nova/04.jpg",
    altRu: "Отец и сын собирают конструктор на диване Nova",
    altRo: "Tată și fiu construind împreună pe canapeaua Nova",
    objectPosition: "object-[50%_40%]",
  },
  {
    src: "/media/renders/luna/04.jpg",
    altRu: "Вечернее чтение с ребёнком на диване Luna в ткани букле",
    altRo: "Lectură de seară cu copilul pe canapeaua Luna în stofă bucle",
    objectPosition: "object-[50%_35%]",
  },
  {
    src: "/media/renders/plana/05.jpg",
    altRu: "Спокойное утро семьи в спальне на кровати Plana",
    altRo: "Dimineață liniștită în familie pe patul Plana",
    objectPosition: "object-[50%_32%]",
  },
  {
    src: "/media/renders/riva/06.jpg",
    altRu: "Запас прочности каркаса кровати Riva для активных детских игр",
    altRo: "Cadru rezistent al patului Riva pentru jocurile copiilor",
    objectPosition: "object-[50%_35%]",
  },
];

const SLIDE_INTERVAL_MS = 4800;

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getReducedMotionSnapshot = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerReducedMotion = () => false;

interface HomeLifestyleBannerProps {
  locale: Locale;
}

export function HomeLifestyleBanner({ locale }: HomeLifestyleBannerProps) {
  const isRo = locale === "ro";
  const catalogHref = localizePath("/catalog", locale);
  const sectionRef = useRef<HTMLElement>(null);

  const [slideState, setSlideState] = useState({
    activeIndex: 0,
    prevIndex: 0,
    hasTransitioned: false,
  });
  const [inView, setInView] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotion
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "320px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;

    const id = window.setInterval(() => {
      if (document.visibilityState === "hidden") return;
      setSlideState((s) => ({
        prevIndex: s.activeIndex,
        activeIndex: (s.activeIndex + 1) % LIFESTYLE_SLIDES.length,
        hasTransitioned: true,
      }));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [inView, reducedMotion]);

  const handleSelectSlide = (nextIdx: number) => {
    setSlideState((s) => {
      if (s.activeIndex === nextIdx) return s;
      return {
        prevIndex: s.activeIndex,
        activeIndex: nextIdx,
        hasTransitioned: true,
      };
    });
  };

  const title = isRo
    ? "Mobilă gândită pentru viața de zi cu zi."
    : "Мебель, рассчитанная на реальную жизнь.";
  const subtitle = isRo
    ? "De la dimineți liniștite alături de câine până la serile cu copiii: țesăturile Anti-gheare și Waterproof (+200 MDL/m²) rezistă la joacă, gheare și cafea."
    : "Питомцы, дети и ежедневный отдых: плотные ткани Антикоготь и усиленные водоотталкивающие Waterproof (+200 MDL/м²) выдерживают когти и пролитый кофе.";

  return (
    <div className="cv-section pt-20 sm:pt-28">
      <section
        ref={sectionRef}
        data-lifestyle-slideshow
        data-active-slide={slideState.activeIndex}
        aria-label={title}
        className="relative flex min-h-[460px] w-full flex-col justify-end overflow-hidden bg-[#1D1B18] sm:min-h-[540px] lg:min-h-[600px]"
      >
        {/* Seamless Stacked Slides: previous remains opacity: 1 underneath while active fades in 1.2s + Ken Burns zoom */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {LIFESTYLE_SLIDES.map((slide, idx) => {
            const isActive = idx === slideState.activeIndex;
            const isPrev =
              idx === slideState.prevIndex && idx !== slideState.activeIndex;

            let opacityLayerClass = "z-0 opacity-0";
            if (isActive) {
              opacityLayerClass = slideState.hasTransitioned
                ? "z-20 crispol-lifestyle-fade-in"
                : "z-20 opacity-100";
            } else if (isPrev) {
              opacityLayerClass = "z-10 opacity-100";
            }

            const kenBurnsClass =
              isActive || isPrev ? "crispol-lifestyle-kenburns" : "scale-100";

            return (
              <div
                key={slide.src}
                data-lifestyle-slide={idx}
                data-slide-role={isActive ? "active" : isPrev ? "prev" : "idle"}
                className={`absolute inset-0 will-change-[opacity] ${opacityLayerClass}`}
              >
                <div className={`absolute inset-0 will-change-transform ${kenBurnsClass}`}>
                  <Image
                    src={slide.src}
                    alt={isRo ? slide.altRo : slide.altRu}
                    fill
                    quality={85}
                    loading={inView ? "eager" : "lazy"}
                    sizes="100vw"
                    className={`object-cover ${slide.objectPosition ?? "object-center"}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Architectural Dark Gradient Scrim for Crisp Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-[#0F0F0F]/84 via-[#0F0F0F]/40 to-[#0F0F0F]/26"
        />

        {/* Foreground Editorial Copy + Slide Indicators */}
        <div className="relative z-40 mx-auto w-full max-w-[1200px] px-4 pt-28 pb-8 sm:px-6 sm:pt-36 sm:pb-12">
          <div className="max-w-3xl">
            <span className="glass-dark font-mono-tech inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.08em] text-white/95 uppercase sm:text-[12px]">
              {isRo ? "Viață reală acasă · Anti-gheare" : "Для реальной жизни · Антикоготь"}
            </span>
            <h2 className="font-display mt-3 text-[34px] leading-[1.14] font-medium tracking-[-0.03em] text-white sm:text-[48px] lg:text-[54px]">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/88 sm:text-[17px]">
              {subtitle}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={catalogHref}
              className="glass-btn-white group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium"
            >
              <span>{isRo ? "Explorează modelele" : "Выбрать модель для дома"}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* Compact Slide Dots */}
            <div
              className="glass-dark flex items-center gap-1.5 rounded-full px-3 py-2"
              aria-label={isRo ? "Cadre stil de viață" : "Слайды интерьера"}
            >
              {LIFESTYLE_SLIDES.map((slide, idx) => {
                const active = idx === slideState.activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    aria-label={`${idx + 1} / ${LIFESTYLE_SLIDES.length}`}
                    aria-current={active ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active ? "w-5 bg-white" : "w-1.5 bg-white/40 hover:bg-white/75"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
