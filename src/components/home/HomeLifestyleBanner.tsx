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
    <div className="cv-section pt-20 sm:pt-28">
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
            ? "Mobilă gândită pentru viața de zi cu zi."
            : "Мебель, рассчитанная на реальную жизнь."
        }
        subtitle={
          isRo
            ? "De la dimineți liniștite alături de câine până la serile cu copiii: țesăturile Anti-gheare și Waterproof (+200 MDL/m²) rezistă la joacă, gheare și cafea."
            : "Питомцы, дети и ежедневный отдых: плотные ткани Антикоготь и усиленные водоотталкивающие Waterproof (+200 MDL/м²) выдерживают когти и пролитый кофе."
        }
        heightClassName="min-h-[460px] sm:min-h-[540px] lg:min-h-[600px]"
        bottomSlot={
          <div className="flex flex-wrap gap-3">
            <Link
              href={catalogHref}
              className="glass-btn-white group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium"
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
