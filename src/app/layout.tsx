import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Onest } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/context/AppProviders";
import { DynamicIslandHeader } from "@/components/layout/DynamicIslandHeader";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { QuickBookModal } from "@/components/commerce/QuickBookModal";
import { GlobalGlassCursor } from "@/components/ui/GlobalGlassCursor";
import { BRAND } from "@/data/brand";
import { buildLocalBusinessJsonLd } from "@/lib/seo";

const onest = Onest({
  subsets: ["cyrillic", "latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-onest",
  display: "swap",
});

const inter = Inter({
  subsets: ["cyrillic", "latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["cyrillic", "latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: "Crispol — Диваны и кровати от производителя в Молдове",
    template: "%s",
  },
  description:
    "Мебельная фабрика Crispol в Кишинёве: 31 модель диванов и кроватей по прямой цене в MDL без салонной наценки.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessLd = buildLocalBusinessJsonLd("ru");

  return (
    <html
      lang="ru"
      className={`${onest.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F7F5EE] text-[#0F0F0F] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessLd).replace(/</g, "\\u003c"),
          }}
        />
        <AppProviders>
          <DynamicIslandHeader />
          <main className="min-h-[75vh]">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickBookModal />
          <GlobalGlassCursor />
        </AppProviders>
      </body>
    </html>
  );
}
