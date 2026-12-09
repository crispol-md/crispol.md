import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { LookbookSection } from "@/components/home/LookbookSection";
import { TechnologiesSection } from "@/components/home/TechnologiesSection";
import { VideoMotionSection } from "@/components/home/VideoMotionSection";
import { MaterialsSection } from "@/components/home/MaterialsSection";
import { ProductionAbout } from "@/components/home/ProductionAbout";
import type { Locale } from "@/types/catalog";

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  return (
    <>
      <HeroSection locale={locale} />
      <CategoriesSection locale={locale} />
      <LookbookSection locale={locale} />
      <TechnologiesSection locale={locale} />
      <VideoMotionSection locale={locale} />
      <MaterialsSection locale={locale} />
      <ProductionAbout locale={locale} />
    </>
  );
}
