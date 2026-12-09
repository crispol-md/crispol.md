"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Truck } from "lucide-react";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

const GALLERY_IMAGES = [
  { src: "/media/renders/nova/01.jpg", slug: "nova", name: "Nova" },
  { src: "/media/renders/siena/01.jpg", slug: "siena", name: "Siena" },
  { src: "/media/renders/cloud/01.jpg", slug: "cloud", name: "Cloud" },
  { src: "/media/renders/alba/01.jpg", slug: "alba", name: "Alba" },
  { src: "/media/renders/cruz/01.jpg", slug: "cruz", name: "Cruz" },
  { src: "/media/renders/giga/01.jpg", slug: "giga", name: "Giga" },
];

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const t = UI_COPY[locale];
  const copy = t.pages.about;
  const catalogHref = localizePath("/catalog", locale);
  const contactsHref = localizePath("/contacts", locale);

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-28 pb-16 sm:px-6 sm:pt-36">
      {/* Editorial Hero */}
      <div className="max-w-3xl">
        <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
          {copy.eyebrow}
        </span>
        <h1 className="font-display mt-3 text-[36px] leading-[1.02] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[52px]">
          {copy.title}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[#5A574F] sm:text-[18px]">
          {copy.subtitle}
        </p>
      </div>

      {/* Hero Video + Floating Stats */}
      <div className="relative mt-10 flex h-[380px] w-full flex-col justify-end overflow-hidden rounded-[24px] border border-[#0F0F0F]/12 bg-[#1A1816] sm:h-[440px] lg:h-[480px]">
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/72 via-[#0F0F0F]/15 to-transparent"
        />

        <div className="relative z-10 grid grid-cols-2 gap-3 p-4 sm:gap-4 sm:p-6 lg:grid-cols-4">
          {t.home.aboutStats.map((stat) => (
            <div key={stat.label} className="glass-dark rounded-[18px] px-4 py-3.5 text-white">
              <span className="font-display block text-[26px] font-medium tracking-[-0.03em] sm:text-[32px]">
                {stat.value}
              </span>
              <span className="mt-0.5 block text-[12px] text-white/85 sm:text-[13px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Production Stages */}
      <section className="mt-20">
        <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
          {copy.stagesTitle}
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {copy.stages.map((stage, i) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-6"
            >
              <span className="font-mono-tech text-[13px] font-medium text-[#9A6344]">
                {stage.step}
              </span>
              <h3 className="font-display mt-2 text-[22px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                {stage.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5A574F]">
                {stage.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Moldova Delivery & Warranty Banner */}
      <section className="mt-16 rounded-[24px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#9A6344]">
              <Truck className="h-4 w-4" />
              <span>Chișinău · Bălți · Moldova</span>
            </div>
            <h2 className="font-display mt-4 text-[28px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[36px]">
              {copy.deliveryTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#0F0F0F]/85 sm:text-[16px]">
              {copy.deliveryBody}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={catalogHref}
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0F0F0F] px-6 text-[14px] font-medium text-white"
            >
              <span>{copy.ctaCatalog}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={contactsHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#0F0F0F] bg-white px-6 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-white"
            >
              <CheckCircle2 className="h-4 w-4 text-[#9A6344]" />
              <span>{copy.ctaContacts}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interior Architecture Gallery */}
      <section className="mt-20">
        <h2 className="font-display text-[28px] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[34px]">
          {copy.galleryTitle}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_IMAGES.map((item) => (
            <Link
              key={item.slug}
              href={localizePath(`/catalog/${item.slug}`, locale)}
              className="group relative aspect-[16/10] overflow-hidden rounded-[20px] border border-[#0F0F0F]/12 bg-[#EFECE4]"
            >
              <Image
                src={item.src}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="glass-dark font-display absolute bottom-3 left-3 rounded-full px-3.5 py-1 text-[14px] font-medium text-white">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
