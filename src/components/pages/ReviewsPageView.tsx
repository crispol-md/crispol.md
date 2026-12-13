import React from "react";
import { ReviewsExplorer } from "@/components/reviews/ReviewsExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProductBySlug } from "@/data/catalog";
import { CLIENT_REVIEWS } from "@/data/reviews";
import { buildReviewsGraphJsonLd } from "@/lib/seo";
import type { Locale, TestimonialProductMeta } from "@/types/catalog";

interface ReviewsPageViewProps {
  locale: Locale;
}

export function ReviewsPageView({ locale }: ReviewsPageViewProps) {
  const productMetaBySlug: Record<string, TestimonialProductMeta> = {};
  for (const rev of CLIENT_REVIEWS) {
    const product = getProductBySlug(rev.productSlug);
    if (product) {
      productMetaBySlug[product.slug] = {
        slug: product.slug,
        name: product.name,
        category: product.category,
        priceMdl: product.priceMdl,
      };
    }
  }

  const orderedReviews = [
    ...CLIENT_REVIEWS.filter((r) => r.originalLang === locale),
    ...CLIENT_REVIEWS.filter((r) => r.originalLang !== locale),
  ];

  const reviewsLd = buildReviewsGraphJsonLd(locale);

  return (
    <>
      <JsonLd data={reviewsLd} />
      <ReviewsExplorer
        locale={locale}
        reviews={orderedReviews}
        productMetaBySlug={productMetaBySlug}
      />
    </>
  );
}
