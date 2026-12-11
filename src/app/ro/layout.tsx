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
    default: "Crispol — Canapele și paturi de la producător în Moldova",
    template: "%s",
  },
  description:
    "Fabrica de mobilă moale Crispol din Bălți din 1997: 31 de modele de canapele și paturi la preț direct în MDL, stofe Anti-gheare, livrare gratuită în Chișinău și Bălți.",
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

export default function RoRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootDocument locale="ro">{children}</RootDocument>;
}
