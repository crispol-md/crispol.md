import React from "react";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { getRelatedProducts, toCatalogCardItem } from "@/data/catalog";
import { MOLDOVA_TESTIMONIALS } from "@/data/testimonials";
import { buildProductGraphJsonLd } from "@/lib/seo";
import type { Locale, Product } from "@/types/catalog";

interface ProductPageViewProps {
  product: Product;
  locale: Locale;
}

export function ProductPageView({ product, locale }: ProductPageViewProps) {
  const verifiedReview = MOLDOVA_TESTIMONIALS.find(
    (item) => item.productSlug === product.slug
  );
  const productGraphLd = buildProductGraphJsonLd(product, locale, verifiedReview);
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
