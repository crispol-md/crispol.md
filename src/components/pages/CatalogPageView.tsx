import React, { Suspense } from "react";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import type { Locale } from "@/types/catalog";

interface CatalogPageViewProps {
  locale: Locale;
}

function CatalogSkeleton() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-28 pb-16 sm:px-6">
      <div className="h-10 w-64 animate-pulse rounded-full bg-[#EFECE4]" />
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-80 animate-pulse rounded-[20px] border border-[#0F0F0F]/10 bg-white"
          />
        ))}
      </div>
    </div>
  );
}

export function CatalogPageView({ locale }: CatalogPageViewProps) {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CatalogExplorer locale={locale} />
    </Suspense>
  );
}
