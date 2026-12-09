import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { buildAboutMetadata } from "@/lib/seo";

export const metadata: Metadata = buildAboutMetadata("ro");

export default function RoAboutPage() {
  return <AboutPageView locale="ro" />;
}
