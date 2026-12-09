import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { buildAboutMetadata } from "@/lib/seo";

export const metadata: Metadata = buildAboutMetadata("ru");

export default function AboutPage() {
  return <AboutPageView locale="ru" />;
}
