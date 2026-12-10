import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { LookbookSection } from "@/components/home/LookbookSection";
import { TechnologiesSection } from "@/components/home/TechnologiesSection";
import { HomeLifestyleBanner } from "@/components/home/HomeLifestyleBanner";
import { VideoMotionSection } from "@/components/home/VideoMotionSection";
import { MaterialsSection } from "@/components/home/MaterialsSection";
import { MoldovaTestimonialsMap } from "@/components/home/MoldovaTestimonialsMap";
import { FaqSection } from "@/components/home/FaqSection";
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
      <HomeLifestyleBanner locale={locale} />
      <VideoMotionSection locale={locale} />
      <MaterialsSection locale={locale} />
      <MoldovaTestimonialsMap locale={locale} />
      <FaqSection locale={locale} />
      <ProductionAbout locale={locale} />
    </>
  );
}
