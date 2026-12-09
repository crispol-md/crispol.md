import type { Metadata } from "next";
import { TechnologiesPageView } from "@/components/pages/TechnologiesPageView";
import { buildTechnologiesMetadata } from "@/lib/seo";

export const metadata: Metadata = buildTechnologiesMetadata("ru");

export default function TechnologiesPage() {
  return <TechnologiesPageView locale="ru" />;
}
