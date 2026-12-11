"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownUp, Search, X } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { Reveal } from "@/components/ui/MotionReveal";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import { useSlidingIndicator } from "@/lib/use-sliding-indicator";
import type { CatalogCardItem, Locale, ProductCategory } from "@/types/catalog";

type CategoryFilter = "all" | ProductCategory;
type SortOption = "featured" | "price-asc" | "price-desc";

interface CatalogHeroOverride {
  eyebrow: string;
  title: string;
  subtitle: string;
  videoSrc?: string;
  posterSrc?: string;
}

interface CatalogExplorerProps {
  locale: Locale;
  products: CatalogCardItem[];
  initialCategory?: CategoryFilter;
  heroOverride?: CatalogHeroOverride;
  breadcrumbCategoryLabel?: string;
}

function CatalogUrlSync({
  onSync,
}: {
  onSync: (q: string, category: CategoryFilter | null) => void;
}) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const cat = searchParams.get("category");
  const parsedCat: CategoryFilter | null =
    cat === "sofas" || cat === "beds" ? cat : null;

  useEffect(() => {
    onSync(q, parsedCat);
  }, [q, parsedCat, onSync]);

  return null;
}

export function CatalogExplorer({
  locale,
  products,
  initialCategory,
  heroOverride,
  breadcrumbCategoryLabel,
}: CatalogExplorerProps) {
  const router = useRouter();
  const t = UI_COPY[locale];

  const [paramCategory, setParamCategory] = useState<CategoryFilter | null>(null);
  const [query, setQuery] = useState("");
  const category: CategoryFilter = initialCategory ?? paramCategory ?? "all";

  const handleUrlSync = useCallback((q: string, cat: CategoryFilter | null) => {
    setQuery(q);
    setParamCategory(cat);
  }, []);

  const [sort, setSort] = useState<SortOption>("featured");

  const tabsRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(tabsRef, pillRef, category);

  const tabHrefMap: Record<CategoryFilter, string> = {
    all: localizePath("/catalog", locale),
    sofas: localizePath("/catalog/sofas", locale),
    beds: localizePath("/catalog/beds", locale),
  };

  const counts = useMemo(() => {
    const sofas = products.filter((p) => p.category === "sofas").length;
    const beds = products.filter((p) => p.category === "beds").length;
    return { all: products.length, sofas, beds };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const list = products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (!normalizedQuery) return true;
      return product.searchText.includes(normalizedQuery);
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.priceMdl - b.priceMdl);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.priceMdl - a.priceMdl);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, category, query, sort]);

  const heroEyebrow = heroOverride?.eyebrow ?? t.catalog.eyebrow;
  const heroTitle = heroOverride?.title ?? t.catalog.title;
  const heroSubtitle = heroOverride?.subtitle ?? t.catalog.subtitle;
  const heroVideo = heroOverride?.videoSrc ?? "/media/clips/couple-chess.mp4";
  const heroPoster =
    heroOverride?.posterSrc ?? "/media/clips/couple-chess-poster.jpg";

  return (
    <div className="pb-12">
      <Suspense fallback={null}>
        <CatalogUrlSync onSync={handleUrlSync} />
      </Suspense>
      {/* Cropped Full-Bleed Atmospheric Video Header */}
      <FullBleedBanner
        id="page-hero-banner"
        videoSrc={heroVideo}
        posterSrc={heroPoster}
        imageAlt={heroTitle}
        eyebrow={heroEyebrow}
        title={heroTitle}
        subtitle={heroSubtitle}
        headingAs="h1"
        heightClassName="min-h-[300px] sm:min-h-[360px]"
        rightBadge={
          <div className="glass-dark font-mono-tech inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] text-white">
            <span>{t.catalog.foundCount}:</span>
            <strong className="text-[#EFE3DA]">{filteredProducts.length}</strong>
          </div>
        }
      />

      <section className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6 sm:pt-8">
        {/* Crawl-friendly Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-2 text-[13px] text-[#5A574F]"
        >
          <Link href={localizePath("/", locale)} className="hover:text-[#0F0F0F]">
            {t.product.breadcrumbHome}
          </Link>
          <span>/</span>
          {breadcrumbCategoryLabel ? (
            <>
              <Link href={tabHrefMap.all} className="hover:text-[#0F0F0F]">
                {t.product.breadcrumbCatalog}
              </Link>
              <span>/</span>
              <span className="font-medium text-[#0F0F0F]">
                {breadcrumbCategoryLabel}
              </span>
            </>
          ) : (
            <span className="font-medium text-[#0F0F0F]">
              {t.product.breadcrumbCatalog}
            </span>
          )}
        </nav>

        {/* Controls Bar */}
        <Reveal mode="mount" delay={0.12} y={12} duration={0.5}>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Tabs as crawlable SEO Links with sliding indicator */}
            <div
              ref={tabsRef}
              role="navigation"
              aria-label={t.catalog.title}
              className="relative isolate flex flex-wrap items-center gap-2"
            >
              <span
                ref={pillRef}
                aria-hidden="true"
                className="glass-btn-dark pointer-events-none absolute top-0 left-0 -z-10 rounded-full opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              {(
                [
                  { id: "all", label: t.catalog.tabs.all, count: counts.all },
                  { id: "sofas", label: t.catalog.tabs.sofas, count: counts.sofas },
                  { id: "beds", label: t.catalog.tabs.beds, count: counts.beds },
                ] as const
              ).map((tab) => {
                const active = category === tab.id;
                return (
                  <Link
                    key={tab.id}
                    href={tabHrefMap[tab.id]}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    data-indicator-key={tab.id}
                    className={`relative z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-all active:scale-[0.96] ${
                      active ? "text-[#F7F5EE]" : "glass-btn-light"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono-tech text-[12px] ${
                        active ? "text-[#EFE3DA]" : "text-[#5A574F]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Search + Sort */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 z-10 h-4 w-4 -translate-y-1/2 text-[#5A574F]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                  className="glass-input-light min-h-[44px] w-full rounded-full pr-9 pl-10 text-[14px] outline-none placeholder:text-[#5A574F]/75"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 z-10 -translate-y-1/2 text-[#5A574F] hover:text-[#0F0F0F]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="relative inline-flex items-center">
                <ArrowDownUp className="pointer-events-none absolute left-3.5 z-10 h-4 w-4 text-[#9A6344]" />
                <select
                  aria-label={t.catalog.sortLabel}
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="glass-input-light h-[44px] w-full appearance-none rounded-full py-0 pr-9 pl-10 text-[14px] leading-[42px] font-medium outline-none sm:w-auto"
                >
                  <option value="featured">{t.catalog.sortFeatured}</option>
                  <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                  <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                </select>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="glass-card-light mt-10 rounded-[24px] px-6 py-16 text-center">
            <h2 className="font-display text-[24px] font-medium text-[#0F0F0F]">
              {t.catalog.emptyTitle}
            </h2>
            <p className="mt-2 text-[15px] text-[#5A574F]">{t.catalog.emptySubtitle}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSort("featured");
                router.push(tabHrefMap.all, { scroll: false });
              }}
              className="glass-btn-dark mt-6 inline-flex min-h-[44px] items-center rounded-full px-6 text-[14px] font-medium"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                priority={index < 3}
                index={index}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
