"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownUp, Search, X } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Reveal } from "@/components/ui/MotionReveal";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import { Heading } from "@/components/ui/Signature";
import type { CatalogCardItem, Locale, ProductCategory } from "@/types/catalog";

type CategoryFilter = "all" | ProductCategory;
type SortOption = "featured" | "price-asc" | "price-desc";

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ё/g, "е")
    .replace(/[×хx]/g, "x")
    .replace(/(\d)[,\.](\d)/g, "$1.$2")
    .replace(/\s*x\s*/g, "x");
}

function filterParams(query: string, storage: boolean, sort: SortOption) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (storage) params.set("storage", "1");
  if (sort !== "featured") params.set("sort", sort);
  return params;
}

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
  onSync: (
    q: string,
    category: CategoryFilter | null,
    storage: boolean,
    sort: SortOption,
  ) => void;
}) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const cat = searchParams.get("category");
  const parsedCat: CategoryFilter | null =
    cat === "sofas" || cat === "beds" ? cat : null;

  const storage = searchParams.get("storage") === "1";
  const sort = searchParams.get("sort");
  useEffect(() => {
    onSync(
      q,
      parsedCat,
      storage,
      sort === "price-desc" || sort === "price-asc" ? sort : "featured",
    );
  }, [q, parsedCat, storage, sort, onSync]);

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

  const [paramCategory, setParamCategory] = useState<CategoryFilter | null>(
    null,
  );
  const [query, setQuery] = useState("");
  const category: CategoryFilter = initialCategory ?? paramCategory ?? "all";

  const [storage, setStorage] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");

  const handleUrlSync = useCallback(
    (
      q: string,
      cat: CategoryFilter | null,
      hasStorage: boolean,
      order: SortOption,
    ) => {
      setStorage(hasStorage);
      setSort(order);
      setQuery(q);
      setParamCategory(cat);
    },
    [],
  );

  function updateFilters(q: string, hasStorage: boolean, order: SortOption) {
    setQuery(q);
    setStorage(hasStorage);
    setSort(order);
    const url = new URL(window.location.href);
    for (const key of ["q", "storage", "sort"]) url.searchParams.delete(key);
    filterParams(q, hasStorage, order).forEach((value, key) =>
      url.searchParams.set(key, value),
    );
    window.history.replaceState(null, "", url);
  }
  const search = filterParams(query, storage, sort).toString();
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
    const normalizedQuery = normalizeSearch(query.trim());

    const list = products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (storage && !product.hasStorage) return false;
      if (!normalizedQuery) return true;
      return normalizeSearch(
        [product.searchText, product.dimensions, product.sleepingArea].join(
          " ",
        ),
      ).includes(normalizedQuery);
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.priceMdl - b.priceMdl);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.priceMdl - a.priceMdl);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, category, query, sort, storage]);

  const heroTitle =
    breadcrumbCategoryLabel ?? heroOverride?.title ?? t.catalog.title;
  const heroSubtitle = heroOverride?.subtitle ?? t.catalog.subtitle;

  return (
    <div className="pb-12">
      <Suspense fallback={null}>
        <CatalogUrlSync onSync={handleUrlSync} />
      </Suspense>
      <section className="sig-catalog sig-page sig-wrap">
        {/* Crawl-friendly Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-2 text-[13px] text-[#5A574F]"
        >
          <Link
            href={localizePath("/", locale)}
            className="hover:text-[#0F0F0F]"
          >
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

        <header className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-9">
          <Heading page title={heroTitle}>
            <p>{heroSubtitle}</p>
          </Heading>
          <span aria-live="polite" className="text-sm tabular-nums">
            {t.catalog.foundCount} · {filteredProducts.length}
          </span>
        </header>

        <Reveal mode="mount" delay={0} y={12} duration={0.5}>
          <div className="flex flex-col gap-3 border-y border-stone-300 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div
              role="navigation"
              aria-label={t.catalog.title}
              className="sig-category"
            >
              {(
                [
                  { id: "all", label: t.catalog.tabs.all, count: counts.all },
                  {
                    id: "sofas",
                    label: t.catalog.tabs.sofas,
                    count: counts.sofas,
                  },
                  {
                    id: "beds",
                    label: t.catalog.tabs.beds,
                    count: counts.beds,
                  },
                ] as const
              ).map((tab) => {
                const active = category === tab.id;
                return (
                  <Link
                    key={tab.id}
                    href={tabHrefMap[tab.id] + (search ? "?" + search : "")}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    data-indicator-key={tab.id}
                  >
                    {tab.label}
                    <sup>{tab.count}</sup>
                  </Link>
                );
              })}
            </div>

            {/* Search + Sort */}
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 sm:flex">
              <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={storage}
                  onChange={(e) => updateFilters(query, e.target.checked, sort)}
                  className="size-5 accent-stone-800"
                />
                {t.catalog.hasStorageTag}
              </label>
              <div className="relative min-w-0 flex-1 sm:w-60 max-sm:col-span-2 max-sm:row-start-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 z-10 h-4 w-4 -translate-y-1/2 text-[#5A574F]" />
                <input
                  type="search"
                  aria-label={t.catalog.searchPlaceholder}
                  value={query}
                  onChange={(e) => updateFilters(e.target.value, storage, sort)}
                  placeholder={t.catalog.searchPlaceholder}
                  className="glass-input-light min-h-[44px] w-full rounded-full pr-9 pl-10 text-base outline-none placeholder:text-[#5A574F]/75"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => updateFilters("", storage, sort)}
                    aria-label={
                      locale === "ru" ? "Очистить поиск" : "Șterge căutarea"
                    }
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
                  onChange={(e) =>
                    updateFilters(query, storage, e.target.value as SortOption)
                  }
                  className="glass-input-light h-[44px] min-w-0 w-full appearance-none rounded-full py-0 pr-2 pl-10 sm:pr-9 text-[14px] leading-[42px] font-medium outline-none sm:w-auto"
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
            <p className="mt-2 text-[15px] text-[#5A574F]">
              {t.catalog.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                updateFilters("", false, "featured");
                router.push(tabHrefMap.all, { scroll: false });
              }}
              className="glass-btn-dark mt-6 inline-flex min-h-[44px] items-center rounded-full px-6 text-[14px] font-medium"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="sig-grid mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                cutoutSrc={`/media/catalog/cutouts/${product.slug}.webp`}
                priority={index === 0}
                index={index}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
