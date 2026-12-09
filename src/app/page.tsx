import type { Metadata } from "next";
import { HomePageView } from "@/components/pages/HomePageView";
import { buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = buildHomeMetadata("ru");

export default function HomePage() {
  return <HomePageView locale="ru" />;
}
