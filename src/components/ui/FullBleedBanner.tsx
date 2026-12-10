"use client";

import React from "react";
import Image from "next/image";
import { AmbientVideo } from "@/components/ui/AmbientVideo";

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

  return (
    <section
      id={id}
      className={`relative flex w-full flex-col justify-end overflow-hidden bg-[#1D1B18] ${heightClassName}`}
    >
      {videoSrc && posterSrc ? (
        <AmbientVideo
          src={videoSrc}
          poster={posterSrc}
          priority={id === "page-hero-banner"}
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
      ) : null}

      {/* Architectural warm dark gradient scrim for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/82 via-[#0F0F0F]/38 to-[#0F0F0F]/28"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pt-28 pb-8 sm:px-6 sm:pt-36 sm:pb-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            {eyebrow && (
              <span className="glass-dark font-mono-tech inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.08em] text-white/95 uppercase sm:text-[12px]">
                {eyebrow}
              </span>
            )}
            <HeadingTag className="font-display mt-3 text-[34px] leading-[1.02] font-medium tracking-[-0.03em] text-white sm:text-[48px] lg:text-[54px]">
              {title}
            </HeadingTag>
            {subtitle && (
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/88 sm:text-[17px]">
                {subtitle}
              </p>
            )}
          </div>

          {rightBadge && <div className="shrink-0">{rightBadge}</div>}
        </div>

        {bottomSlot && <div className="mt-7">{bottomSlot}</div>}
      </div>
    </section>
  );
}
