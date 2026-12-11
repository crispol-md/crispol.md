import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/layout/RootDocument";
import { BRAND } from "@/data/brand";

export const viewport: Viewport = {
  themeColor: "#F7F5EE",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  applicationName: BRAND.name,
  title: {
    default: "Crispol — Диваны и кровати от производителя в Молдове",
    template: "%s",
  },
  description:
    "Мебельная фабрика Crispol в Бельцах с 1997 года: 31 модель диванов и кроватей по прямой цене в MDL, ткани Антикоготь, бесплатная доставка в Кишинёв и Бельцы.",
  alternates: {
    types: {
      "text/plain": `${BRAND.siteUrl}/llms.txt`,
      "application/json": `${BRAND.siteUrl}/catalog.json`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RuRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootDocument locale="ru">{children}</RootDocument>;
}
