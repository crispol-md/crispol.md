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
import { JsonLd } from "@/components/seo/JsonLd";
import { getProductBySlug } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { MAP_REVIEWS } from "@/data/reviews";
import { buildHomeGraphJsonLd } from "@/lib/seo";
import type {
  Locale,
  TestimonialProductMeta,
  VideoFeaturedItem,
} from "@/types/catalog";

const VIDEO_FEATURE_SLUGS = ["cloud", "siena", "trio", "riva"] as const;

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const heroCopy = UI_COPY[locale].hero;

  const videoItems: VideoFeaturedItem[] = VIDEO_FEATURE_SLUGS.map((slug) =>
    getProductBySlug(slug)
  )
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      priceMdl: p.priceMdl,
      youtubeId: p.youtubeId,
      posterImage: p.renders[0],
    }));

  const productMetaBySlug: Record<string, TestimonialProductMeta> = {};
  for (const item of MAP_REVIEWS) {
    const product = getProductBySlug(item.productSlug);
    if (product) {
      productMetaBySlug[product.slug] = {
        slug: product.slug,
        name: product.name,
        category: product.category,
        priceMdl: product.priceMdl,
      };
    }
  }

  const homeLd = buildHomeGraphJsonLd(locale);

  return (
    <>
      <JsonLd data={homeLd} />
      <HeroSection locale={locale} copy={heroCopy} slides={videoItems} />
      <CategoriesSection locale={locale} />
      <LookbookSection locale={locale} />
      <MaterialsSection locale={locale} />
      <TechnologiesSection locale={locale} />
      <HomeLifestyleBanner locale={locale} />
      <VideoMotionSection locale={locale} items={videoItems} />
      <MoldovaTestimonialsMap locale={locale} productMetaBySlug={productMetaBySlug} />
      <FaqSection locale={locale} />
      <ProductionAbout locale={locale} />
    </>
  );
}
