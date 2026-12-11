import type { Metadata } from "next";
import { CatalogCategoryPageView } from "@/components/pages/CatalogCategoryPageView";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildCategoryMetadata("beds", "ro");

export default function RoBedsCategoryPage() {
  return <CatalogCategoryPageView category="beds" locale="ro" />;
}
