"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface HomeLifestyleBannerProps {
  locale: Locale;
}

export function HomeLifestyleBanner({ locale }: HomeLifestyleBannerProps) {
  const isRo = locale === "ro";
  const catalogHref = localizePath("/catalog", locale);

  return (
    <div className="pt-20 sm:pt-28">
      <FullBleedBanner
        videoSrc="/media/clips/family-story.mp4"
        posterSrc="/media/clips/family-story-poster.jpg"
        imageAlt={
          isRo
            ? "Confort zilnic acasă alături de familie și animalele de companie pe canapelele Crispol"
            : "Уют дома рядом с близкими и питомцами на диване Crispol"
        }
        eyebrow={isRo ? "Viață reală acasă · Anti-gheare" : "Для реальной жизни · Антикоготь"}
        title={
          isRo
            ? "Mobilă pe care trăiește întreaga familie."
            : "Мебель, на которой живёт вся семья."
        }
        subtitle={
          isRo
            ? "De la dimineți liniștite alături de câine până la serile cu copiii — țesăturile noastre dense rezistă la joacă, gheare și cafea."
            : "От спокойного утра с питомцем до шумных игр с детьми — плотные ткани Антикоготь и прочный каркас созданы для реальной домашней жизни."
        }
        heightClassName="min-h-[460px] sm:min-h-[540px] lg:min-h-[600px]"
        bottomSlot={
          <div className="flex flex-wrap gap-3">
            <Link
              href={catalogHref}
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white bg-white px-6 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#F7F5EE]"
            >
              <span>{isRo ? "Explorează modelele" : "Выбрать модель для дома"}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        }
      />
    </div>
  );
}
