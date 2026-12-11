import React from "react";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllProducts, toCatalogCardItem } from "@/data/catalog";
import { buildCatalogGraphJsonLd } from "@/lib/seo";
import type { Locale } from "@/types/catalog";

interface CatalogPageViewProps {
  locale: Locale;
}

export function CatalogPageView({ locale }: CatalogPageViewProps) {
  const allProducts = getAllProducts();
  const cards = allProducts.map((p) => toCatalogCardItem(p, locale));
  const catalogLd = buildCatalogGraphJsonLd(allProducts, locale);

  return (
    <>
      <JsonLd data={catalogLd} />
      <CatalogExplorer locale={locale} products={cards} initialCategory="all" />
    </>
  );
}
