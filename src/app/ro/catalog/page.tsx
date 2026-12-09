import type { Metadata } from "next";
import { CatalogPageView } from "@/components/pages/CatalogPageView";
import { buildCatalogMetadata } from "@/lib/seo";

export const metadata: Metadata = buildCatalogMetadata("ro");

export default function RoCatalogPage() {
  return <CatalogPageView locale="ro" />;
}
