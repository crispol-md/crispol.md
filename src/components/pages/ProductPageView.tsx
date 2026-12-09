import React from "react";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { buildProductJsonLd, buildVideoObjectJsonLd } from "@/lib/seo";
import type { Locale, Product } from "@/types/catalog";

interface ProductPageViewProps {
  product: Product;
  locale: Locale;
}

export function ProductPageView({ product, locale }: ProductPageViewProps) {
  const productLd = buildProductJsonLd(product, locale);
  const videoLd = buildVideoObjectJsonLd(product, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProductDetailView product={product} locale={locale} />
    </>
  );
}
