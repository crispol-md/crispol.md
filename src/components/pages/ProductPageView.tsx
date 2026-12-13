import React from "react";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { getRelatedProducts, toCatalogCardItem } from "@/data/catalog";
import { getReviewsByProductSlug } from "@/data/reviews";
import { buildProductGraphJsonLd } from "@/lib/seo";
import type { Locale, Product } from "@/types/catalog";

interface ProductPageViewProps {
  product: Product;
  locale: Locale;
}

export function ProductPageView({ product, locale }: ProductPageViewProps) {
  const verifiedReviews = getReviewsByProductSlug(product.slug);
  const verifiedReview = verifiedReviews[0];
  const productGraphLd = buildProductGraphJsonLd(product, locale, verifiedReviews);
  const related = getRelatedProducts(product, 4).map((item) =>
    toCatalogCardItem(item, locale)
  );

  return (
    <>
      <JsonLd data={productGraphLd} />
      <ProductDetailView
        product={product}
        related={related}
        locale={locale}
        verifiedReview={verifiedReview}
      />
    </>
  );
}
