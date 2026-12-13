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
    default: "Crispol | Canapele și paturi de la producător în Moldova",
    template: "%s",
  },
  description:
    "Canapele și paturi Crispol direct de la fabrica din Bălți. Peste 30 de ani de experiență, 31 de modele, livrare gratuită în Chișinău și Bălți.",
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
