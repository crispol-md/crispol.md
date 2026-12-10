"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { CRISPOL_EASE, REVEAL_VIEWPORT, Reveal } from "@/components/ui/MotionReveal";

interface FullBleedBannerProps {
  id?: string;
  videoSrc?: string;
  posterSrc?: string;
  imageSrc?: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  headingAs?: "h1" | "h2";
  heightClassName?: string;
  bottomSlot?: React.ReactNode;
  rightBadge?: React.ReactNode;
}

export function FullBleedBanner({
  id,
  videoSrc,
  posterSrc,
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  headingAs = "h2",
  heightClassName = "min-h-[340px] sm:min-h-[420px]",
  bottomSlot,
  rightBadge,
}: FullBleedBannerProps) {
  const HeadingTag = headingAs;
  const prefersReduced = useReducedMotion();
  const isTopHero = id === "page-hero-banner";
  const mode = isTopHero ? "mount" : "inView";

  const mediaContent =
    videoSrc && posterSrc ? (
      <AmbientVideo
        src={videoSrc}
        poster={posterSrc}
        priority={isTopHero}
        label={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    ) : imageSrc ? (
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
    ) : null;

  return (
    <section
      id={id}
      className={`relative flex w-full flex-col justify-end overflow-hidden bg-[#1D1B18] ${heightClassName}`}
    >
      {isTopHero ? (
        <motion.div
          initial={prefersReduced ? false : { scale: 1.045, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: prefersReduced ? 0.01 : 1.0, ease: CRISPOL_EASE }}
          className="pointer-events-none absolute inset-0"
        >
          {mediaContent}
        </motion.div>
      ) : (
        <motion.div
          initial={prefersReduced ? false : { scale: 1.045, opacity: 0.92 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: prefersReduced ? 0.01 : 1.0, ease: CRISPOL_EASE }}
          className="pointer-events-none absolute inset-0"
        >
          {mediaContent}
        </motion.div>
      )}

      {/* Architectural warm dark gradient scrim for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/82 via-[#0F0F0F]/38 to-[#0F0F0F]/28"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pt-28 pb-8 sm:px-6 sm:pt-36 sm:pb-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            {eyebrow && (
              <Reveal mode={mode} delay={0.05} y={14} duration={0.58}>
                <span className="glass-dark font-mono-tech inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.08em] text-white/95 uppercase sm:text-[12px]">
                  {eyebrow}
                </span>
              </Reveal>
            )}
            <Reveal mode={mode} delay={0.14} y={22} duration={0.68}>
              <HeadingTag className="font-display mt-3 text-[34px] leading-[1.14] font-medium tracking-[-0.03em] text-white sm:text-[48px] lg:text-[54px]">
                {title}
              </HeadingTag>
            </Reveal>
            {subtitle && (
              <Reveal mode={mode} delay={0.24} y={16} duration={0.64}>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/88 sm:text-[17px]">
                  {subtitle}
                </p>
              </Reveal>
            )}
          </div>

          {rightBadge && (
            <Reveal mode={mode} delay={0.26} y={14} duration={0.6} className="shrink-0">
              {rightBadge}
            </Reveal>
          )}
        </div>

        {bottomSlot && (
          <Reveal mode={mode} delay={0.3} y={16} duration={0.64} className="mt-7">
            {bottomSlot}
          </Reveal>
        )}
      </div>
    </section>
  );
}
