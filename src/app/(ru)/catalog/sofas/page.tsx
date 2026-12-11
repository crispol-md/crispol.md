import type { Metadata } from "next";
import { CatalogCategoryPageView } from "@/components/pages/CatalogCategoryPageView";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildCategoryMetadata("sofas", "ru");

export default function SofasCategoryPage() {
  return <CatalogCategoryPageView category="sofas" locale="ru" />;
}
