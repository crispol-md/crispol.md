"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

const NOT_FOUND_COPY = {
  ru: {
    eyebrow: "404 · Страница не найдена",
    title: "Такой модели или страницы нет",
    subtitle:
      "Возможно, ссылка устарела. Откройте каталог — там собраны все 31 модель Crispol.",
    backHome: "На главную",
    toCatalog: "Открыть каталог",
  },
  ro: {
    eyebrow: "404 · Pagina nu a fost găsită",
    title: "Acest model sau pagină nu există",
    subtitle:
      "Este posibil ca linkul să fie vechi. Deschideți catalogul pentru a vedea toate cele 31 de modele Crispol.",
    backHome: "Acasă",
    toCatalog: "Deschide catalogul",
  },
} as const;

interface NotFoundViewProps {
  initialLocale?: Locale;
}

export function NotFoundView({ initialLocale }: NotFoundViewProps) {
  const { locale: ctxLocale } = useApp();
  const locale = initialLocale ?? ctxLocale;
  const t = NOT_FOUND_COPY[locale];

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1200px] flex-col items-center justify-center px-4 pt-28 pb-16 text-center sm:px-6">
      <div className="glass-card-light max-w-lg rounded-[24px] p-8 sm:p-10">
        <span className="font-mono-tech text-[12px] tracking-[0.06em] text-[#9A6344] uppercase">
          {t.eyebrow}
        </span>
        <h1 className="font-display mt-3 text-[32px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
          {t.title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F]">
          {t.subtitle}
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href={localizePath("/catalog", locale)}
            className="glass-btn-dark inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 text-[14px] font-medium"
          >
            <span>{t.toCatalog}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={localizePath("/", locale)}
            className="glass-btn-light inline-flex min-h-[46px] items-center justify-center rounded-full px-6 text-[14px] font-medium"
          >
            {t.backHome}
          </Link>
        </div>
      </div>
    </section>
  );
}
