"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  const [preloadModerna, setPreloadModerna] = useState(false);
  const sienaVideoRef = useRef<HTMLVideoElement>(null);
  const modernaVideoRef = useRef<HTMLVideoElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloadModerna(true), 3500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const incoming =
      activeScene === "siena" ? sienaVideoRef.current : modernaVideoRef.current;
    const outgoing =
      activeScene === "siena" ? modernaVideoRef.current : sienaVideoRef.current;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      incoming?.play().catch(() => {});
      if (outgoing) {
        outgoing.pause();
        outgoing.currentTime = 0;
      }
      return;
    }

    if (incoming) {
      incoming.currentTime = 0;
      incoming.play().catch(() => {});
    }

    const pauseTimer = window.setTimeout(() => {
      if (outgoing) {
        outgoing.pause();
        outgoing.currentTime = 0;
      }
    }, 1050);

    return () => window.clearTimeout(pauseTimer);
  }, [activeScene]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState !== "visible") return;
      const current =
        activeScene === "siena" ? sienaVideoRef.current : modernaVideoRef.current;
      current?.play().catch(() => {});
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [activeScene]);

  return (
    <section
      id="hero-section"
      className="relative min-h-[88svh] w-full overflow-hidden bg-[#1D1B18] sm:min-h-[92svh]"
    >
      {/* Dual back-to-back auto-alternating ambient Hero videos with smooth 1s crossfade */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.05, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: prefersReduced ? 0.01 : 1.15, ease: CRISPOL_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/media/renders/siena/01.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover object-center"
        />
        <video
          ref={sienaVideoRef}
          data-hero-video="siena"
          autoPlay
          muted
          playsInline
          preload="metadata"
          poster="/media/renders/siena/01.jpg"
          onCanPlayThrough={() => setPreloadModerna(true)}
          onEnded={() => setActiveScene("moderna")}
          onError={() => setActiveScene("moderna")}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
            activeScene === "siena" ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/media/hero/hero-siena.mp4" type="video/mp4" />
        </video>

        <video
          ref={modernaVideoRef}
          data-hero-video="moderna"
          muted
          playsInline
          preload={preloadModerna || activeScene === "moderna" ? "auto" : "none"}
          poster="/media/renders/moderna/01.jpg"
          onEnded={() => setActiveScene("siena")}
          onError={() => setActiveScene("siena")}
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
            <h1 className="font-display mt-4 text-[40px] leading-[1.15] font-medium tracking-[-0.035em] text-white sm:text-[58px] lg:text-[68px]">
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
                  className="glass-btn-white group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium sm:w-auto"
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
                className="glass-dark inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium text-white"
              >
                <Sparkles className="h-4 w-4 text-[#EFE3DA]" />
                <span>{t.hero.ctaSelect}</span>
              </motion.button>
            </div>
          </Reveal>
        </div>

        {/* Clean single-focus bottom scroll affordance (scene switcher removed for higher CTA focus) */}
        <Reveal mode="mount" delay={0.44} y={12} duration={0.6}>
          <div className="mt-8 flex items-center justify-end border-t border-white/22 pt-4 text-white/90">
            <a
              href="#categories"
              className="glass-dark font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.06em] text-white/95 uppercase sm:text-[12px]"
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
