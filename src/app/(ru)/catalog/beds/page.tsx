import type { Metadata } from "next";
import { CatalogCategoryPageView } from "@/components/pages/CatalogCategoryPageView";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildCategoryMetadata("beds", "ru");

export default function BedsCategoryPage() {
  return <CatalogCategoryPageView category="beds" locale="ru" />;
}
