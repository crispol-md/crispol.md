import type { Metadata } from "next";
import { HomePageView } from "@/components/pages/HomePageView";
import { buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = buildHomeMetadata("ro");

export default function RoHomePage() {
  return <HomePageView locale="ro" />;
}
