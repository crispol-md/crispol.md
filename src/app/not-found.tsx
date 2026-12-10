"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";

export default function NotFound() {
  const { locale } = useApp();
  const t = UI_COPY[locale];

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1200px] flex-col items-center justify-center px-4 pt-28 pb-16 text-center sm:px-6">
      <div className="max-w-lg rounded-[24px] border border-[#0F0F0F]/12 bg-white p-8 sm:p-10">
        <span className="font-mono-tech text-[12px] tracking-[0.06em] text-[#9A6344] uppercase">
          {t.notFound.eyebrow}
        </span>
        <h1 className="font-display mt-3 text-[32px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F]">
          {t.notFound.subtitle}
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href={localizePath("/catalog", locale)}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#0F0F0F] bg-[#0F0F0F] px-6 text-[14px] font-medium text-white"
          >
            <span>{t.notFound.toCatalog}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={localizePath("/", locale)}
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#0F0F0F]/20 bg-[#F7F5EE] px-6 text-[14px] font-medium text-[#0F0F0F] hover:border-[#0F0F0F]"
          >
            {t.notFound.backHome}
          </Link>
        </div>
      </div>
    </section>
  );
}
