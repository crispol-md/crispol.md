"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { CRISPOL_EASE, Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const { openConsultation } = useApp();
  const t = UI_COPY[locale];
  const catalogHref = localizePath("/catalog", locale);
  const prefersReduced = useReducedMotion();

  const [activeScene, setActiveScene] = useState<"siena" | "moderna">("siena");

  return (
    <section
      id="hero-section"
      className="relative min-h-[88svh] w-full overflow-hidden bg-[#1D1B18] sm:min-h-[92svh]"
    >
      {/* Dual instant-start ambient Hero videos with smooth depth settle & crossfade */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.05, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: prefersReduced ? 0.01 : 1.15, ease: CRISPOL_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/renders/siena/01.jpg"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
            activeScene === "siena" ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/media/hero/hero-siena.mp4" type="video/mp4" />
        </video>

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/renders/moderna/01.jpg"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
            activeScene === "moderna" ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/media/hero/hero-moderna.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Directional legibility scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/75 via-[#0F0F0F]/25 to-[#0F0F0F]/25"
      />

      {/* Editorial bottom-left Hero content */}
      <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-[1200px] flex-col justify-end px-4 pt-28 pb-10 sm:min-h-[92svh] sm:px-6 sm:pb-14">
        <div className="max-w-3xl">
          <Reveal mode="mount" delay={0.05} y={16} duration={0.6}>
            <span className="glass-dark font-mono-tech inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.08em] text-white/95 uppercase sm:text-[12px]">
              {t.hero.eyebrow}
            </span>
          </Reveal>

          <Reveal mode="mount" delay={0.14} y={24} duration={0.72}>
            <h1 className="font-display mt-4 text-[40px] leading-[0.96] font-medium tracking-[-0.035em] text-white sm:text-[58px] lg:text-[68px]">
              {t.hero.title}
            </h1>
          </Reveal>

          <Reveal mode="mount" delay={0.24} y={18} duration={0.68}>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/90 sm:text-[17px]">
              {t.hero.subtitle}
            </p>
          </Reveal>

          <Reveal mode="mount" delay={0.34} y={16} duration={0.64}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href={catalogHref}
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-white bg-white px-7 text-[15px] font-medium text-[#0F0F0F] shadow-sm transition-colors hover:bg-[#F7F5EE] sm:w-auto"
                >
                  <span>{t.hero.ctaCatalog}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openConsultation()}
                className="glass-dark inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium text-white transition-colors hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4 text-[#EFE3DA]" />
                <span>{t.hero.ctaSelect}</span>
              </motion.button>
            </div>
          </Reveal>
        </div>

        {/* Bottom bar with glass scene switcher */}
        <Reveal mode="mount" delay={0.44} y={12} duration={0.6}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/22 pt-4 text-white/90">
          <div
            className="glass-dark inline-flex items-center rounded-full p-1 text-[11px] font-medium sm:text-[12px]"
            role="group"
            aria-label="Hero scene"
          >
            {(
              [
                { id: "siena", label: t.hero.sceneSiena },
                { id: "moderna", label: t.hero.sceneModerna },
              ] as const
            ).map((scene) => {
              const active = activeScene === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveScene(scene.id)}
                  className={`font-mono-tech relative z-10 rounded-full px-3 py-1.5 transition-colors duration-300 ${
                    active ? "text-[#0F0F0F]" : "text-white/80 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-scene-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white"
                    />
                  )}
                  {scene.label}
                </button>
              );
            })}
          </div>

          <a
            href="#categories"
            className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] tracking-[0.06em] uppercase transition-opacity hover:opacity-100 sm:text-[12px]"
          >
            <span>{t.hero.scrollHint}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
