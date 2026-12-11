"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { MountReveal } from "@/components/ui/MountReveal";
import { useApp } from "@/context/AppProviders";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface HeroCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaCatalog: string;
  ctaSelect: string;
}

interface HeroSectionProps {
  locale: Locale;
  copy: HeroCopy;
}

export function HeroSection({ locale, copy }: HeroSectionProps) {
  const { openConsultation } = useApp();
  const [eyebrowBrand, ...eyebrowRest] = copy.eyebrow.split(" · ");
  const eyebrowDetail = eyebrowRest.join(" · ");
  const catalogHref = localizePath("/catalog", locale);

  const sectionRef = useRef<HTMLElement>(null);
  const sienaVideoRef = useRef<HTMLVideoElement>(null);
  const modernaVideoRef = useRef<HTMLVideoElement>(null);

  const [activeScene, setActiveScene] = useState<"siena" | "moderna">("siena");
  const [sienaReady, setSienaReady] = useState(false);
  const [modernaReady, setModernaReady] = useState(false);
  const [preloadModerna, setPreloadModerna] = useState(false);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (conn?.saveData || !heroInView) return;

    const timer = window.setTimeout(() => setPreloadModerna(true), 3500);
    return () => window.clearTimeout(timer);
  }, [heroInView]);

  useEffect(() => {
    const siena = sienaVideoRef.current;
    const moderna = modernaVideoRef.current;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!heroInView || reduced) {
      siena?.pause();
      moderna?.pause();
      return;
    }

    const incoming = activeScene === "siena" ? siena : moderna;
    const outgoing = activeScene === "siena" ? moderna : siena;

    if (incoming) {
      if (incoming.ended || incoming.currentTime > 9.5) {
        incoming.currentTime = 0;
      }
      void incoming
        .play()
        .then(() => {
          if (activeScene === "siena") setSienaReady(true);
          else setModernaReady(true);
        })
        .catch(() => {});
    }

    const pauseTimer = window.setTimeout(() => {
      if (outgoing) {
        outgoing.pause();
        outgoing.currentTime = 0;
      }
    }, 1050);

    return () => window.clearTimeout(pauseTimer);
  }, [activeScene, heroInView]);

  useEffect(() => {
    const handleVisibility = () => {
      const siena = sienaVideoRef.current;
      const moderna = modernaVideoRef.current;
      if (document.visibilityState !== "visible") {
        siena?.pause();
        moderna?.pause();
        return;
      }
      if (!heroInView) return;
      const current = activeScene === "siena" ? siena : moderna;
      void current?.play().catch(() => {});
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [activeScene, heroInView]);

  const handleSienaEnded = () => {
    const moderna = modernaVideoRef.current;
    if (moderna && moderna.readyState >= 2) {
      setActiveScene("moderna");
    } else {
      const siena = sienaVideoRef.current;
      if (siena) {
        siena.currentTime = 0;
        void siena.play().catch(() => {});
      }
      setPreloadModerna(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative min-h-[88svh] w-full overflow-hidden bg-[#1D1B18] sm:min-h-[92svh]"
    >
      {/* Dual back-to-back auto-alternating ambient Hero videos with smooth 1s crossfade */}
      <div className="crispol-hero-settle pointer-events-none absolute inset-0">
        <Image
          src="/media/renders/siena/01.jpg"
          alt=""
          aria-hidden="true"
          fill
          preload
          fetchPriority="high"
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
          src="/media/hero/hero-siena.mp4"
          onPlaying={() => setSienaReady(true)}
          onEnded={handleSienaEnded}
          onError={() => setActiveScene("moderna")}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
            activeScene === "siena" && sienaReady ? "opacity-100" : "opacity-0"
          }`}
        />

        <video
          ref={modernaVideoRef}
          data-hero-video="moderna"
          muted
          playsInline
          preload={preloadModerna || activeScene === "moderna" ? "auto" : "none"}
          src={
            preloadModerna || activeScene === "moderna"
              ? "/media/hero/hero-moderna.mp4"
              : undefined
          }
          onPlaying={() => setModernaReady(true)}
          onEnded={() => setActiveScene("siena")}
          onError={() => setActiveScene("siena")}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
            activeScene === "moderna" && modernaReady ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Directional legibility scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/75 via-[#0F0F0F]/25 to-[#0F0F0F]/25"
      />

      {/* Editorial bottom-left Hero content (visible immediately on First Paint) */}
      <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-[1200px] flex-col justify-end px-4 pt-28 pb-12 sm:min-h-[92svh] sm:px-6 sm:pb-16">
        <div className="max-w-3xl">
          <MountReveal delay={0.04} y={14} duration={0.55}>
            <p
              data-hero-eyebrow
              className="font-mono-tech flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] leading-snug font-medium tracking-[0.06em] text-[#F7F5EE] uppercase [text-shadow:0_2px_14px_rgba(15,15,15,0.72)] min-[375px]:text-[10.5px] min-[375px]:tracking-[0.07em] sm:inline-flex sm:flex-nowrap sm:gap-3 sm:text-[12px] sm:tracking-[0.15em]"
            >
              <span
                aria-hidden="true"
                className="hidden h-[1.5px] w-7 shrink-0 rounded-full bg-gradient-to-r from-[#D59B76] to-white/80 sm:inline-block"
              />
              <span>
                <span className="text-[#E6AF8C]">{eyebrowBrand}</span>
                {eyebrowDetail && (
                  <>
                    <span className="mx-1.5 text-white/50 sm:mx-2">·</span>
                    <span>{eyebrowDetail}</span>
                  </>
                )}
              </span>
            </p>
          </MountReveal>

          <MountReveal delay={0.12} y={20} duration={0.64}>
            <h1 className="font-display mt-4 text-[40px] leading-[1.15] font-medium tracking-[-0.035em] text-white sm:text-[58px] lg:text-[68px]">
              {copy.title}
            </h1>
          </MountReveal>

          <MountReveal delay={0.2} y={16} duration={0.6}>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/90 sm:text-[17px]">
              {copy.subtitle}
            </p>
          </MountReveal>

          <MountReveal delay={0.28} y={14} duration={0.58}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={catalogHref}
                className="glass-btn-white group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] sm:w-auto"
              >
                <span>{copy.ctaCatalog}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => openConsultation()}
                className="glass-dark inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97]"
              >
                <Sparkles className="h-4 w-4 text-[#EFE3DA]" />
                <span>{copy.ctaSelect}</span>
              </button>
            </div>
          </MountReveal>
        </div>
      </div>
    </section>
  );
}
