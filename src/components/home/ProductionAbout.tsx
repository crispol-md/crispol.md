"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface ProductionAboutProps {
  locale: Locale;
}

export function ProductionAbout({ locale }: ProductionAboutProps) {
  const t = UI_COPY[locale];
  const aboutHref = localizePath("/about", locale);

  return (
    <section
      id="about"
      className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="rounded-[24px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-5 sm:p-7 lg:p-8"
      >
        {/* Compact Two-column Editorial Copy Block */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-6">
            <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
              {t.home.aboutEyebrow}
            </span>
            <h2 className="font-display mt-2 text-[30px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
              {t.home.aboutLead}
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <p className="text-[15px] leading-relaxed text-[#0F0F0F]/85">
              {t.home.aboutBody}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-[#5A574F]">
              <span className="rounded-full border border-[#0F0F0F]/12 bg-[#F7F5EE] px-3 py-1 font-medium text-[#0F0F0F]">
                {BRAND.legalName}
              </span>
              <span className="font-mono-tech rounded-full border border-[#0F0F0F]/12 bg-[#F7F5EE] px-3 py-1">
                IDNO {BRAND.idno}
              </span>
              <span className="rounded-full border border-[#0F0F0F]/12 bg-[#F7F5EE] px-3 py-1">
                {BRAND.factoryAddress[locale]}
              </span>
            </div>
            <Link
              href={aboutHref}
              className="group mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0F0F0F] bg-white px-5 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-white"
            >
              <span>{t.home.aboutCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Proportionate Cinematic Frame fitting cleanly in 1 desktop screen */}
        <div className="relative mt-6 flex h-[380px] w-full flex-col justify-end overflow-hidden rounded-[20px] border border-[#0F0F0F]/15 bg-[#1A1816] sm:h-[420px] lg:h-[450px]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/renders/moderna/01.jpg"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/media/hero/hero-moderna.mp4" type="video/mp4" />
          </video>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/72 via-[#0F0F0F]/16 to-transparent"
          />

          <div className="relative z-10 grid grid-cols-2 gap-2.5 p-3 sm:gap-4 sm:p-5 lg:grid-cols-4 lg:p-6">
            {t.home.aboutStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-dark rounded-[16px] px-3.5 py-3 text-white sm:rounded-[18px] sm:px-5 sm:py-3.5"
              >
                <span className="font-display block text-[24px] font-medium tracking-[-0.03em] text-white sm:text-[30px]">
                  {stat.value}
                </span>
                <span className="mt-0.5 block text-[12px] leading-snug text-white/85 sm:text-[13px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
