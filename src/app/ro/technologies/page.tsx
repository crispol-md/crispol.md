import type { Metadata } from "next";
import { TechnologiesPageView } from "@/components/pages/TechnologiesPageView";
import { buildTechnologiesMetadata } from "@/lib/seo";

export const metadata: Metadata = buildTechnologiesMetadata("ro");

export default function RoTechnologiesPage() {
  return <TechnologiesPageView locale="ro" />;
}
