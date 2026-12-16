import { getAllProducts } from "@/data/catalog";
import React from "react";
import "@/app/globals.css";
import { AppProviders } from "@/context/AppProviders";
import { DynamicIslandHeader } from "@/components/layout/DynamicIslandHeader";
import { MotionSystem } from "@/components/ui/MotionReveal";
import { Footer } from "@/components/layout/Footer";
import { DeferredGlobalUI } from "@/components/layout/DeferredGlobalUI";
import { JsonLd } from "@/components/seo/JsonLd";
import { fontVariablesClassName } from "@/lib/fonts";
import { buildGlobalEntityGraphJsonLd } from "@/lib/seo";
import type { Locale } from "@/types/catalog";

interface RootDocumentProps {
  locale: Locale;
  children: React.ReactNode;
}

export function RootDocument({ locale, children }: RootDocumentProps) {
  const models = getAllProducts();
  const globalGraphLd = buildGlobalEntityGraphJsonLd(locale);

  return (
    <html lang={locale} className={fontVariablesClassName}>
      <body className="min-h-screen bg-[#F7F5EE] text-[#0F0F0F] antialiased">
        <JsonLd data={globalGraphLd} />
        <AppProviders>
          <MotionSystem />
          <DynamicIslandHeader />
          <main className="min-h-[75vh]">{children}</main>
          <Footer
            sofaCount={models.filter((m) => m.category === "sofas").length}
            bedCount={models.filter((m) => m.category === "beds").length}
          />
          <DeferredGlobalUI />
        </AppProviders>
      </body>
    </html>
  );
}
