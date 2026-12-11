import type { Metadata } from "next";
import { CatalogCategoryPageView } from "@/components/pages/CatalogCategoryPageView";
import { buildCategoryMetadata } from "@/lib/seo";

export const metadata: Metadata = buildCategoryMetadata("sofas", "ro");

export default function RoSofasCategoryPage() {
  return <CatalogCategoryPageView category="sofas" locale="ro" />;
}
