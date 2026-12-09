import type { Metadata } from "next";
import { CatalogPageView } from "@/components/pages/CatalogPageView";
import { buildCatalogMetadata } from "@/lib/seo";

export const metadata: Metadata = buildCatalogMetadata("ru");

export default function CatalogPage() {
  return <CatalogPageView locale="ru" />;
}
