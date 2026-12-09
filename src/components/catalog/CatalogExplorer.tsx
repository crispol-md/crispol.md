"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowDownUp, Search, X } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { getAllProducts } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";
import type { Locale, ProductCategory } from "@/types/catalog";

type CategoryFilter = "all" | ProductCategory;
type SortOption = "featured" | "price-asc" | "price-desc";

interface CatalogExplorerProps {
  locale: Locale;
}

export function CatalogExplorer({ locale }: CatalogExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = UI_COPY[locale];

  const allProducts = useMemo(() => getAllProducts(), []);

  const initialCatParam = searchParams.get("category");
  const category: CategoryFilter =
    initialCatParam === "sofas" || initialCatParam === "beds"
      ? initialCatParam
      : "all";

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  const handleCategoryChange = (next: CategoryFilter) => {
    const base = localizePath("/catalog", locale);
    const nextUrl = next === "all" ? base : `${base}?category=${next}`;
    router.replace(nextUrl, { scroll: false });
  };

  const counts = useMemo(() => {
    const sofas = allProducts.filter((p) => p.category === "sofas").length;
    const beds = allProducts.filter((p) => p.category === "beds").length;
    return { all: allProducts.length, sofas, beds };
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const list = allProducts.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (!normalizedQuery) return true;
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.summary[locale].toLowerCase().includes(normalizedQuery) ||
        product.mechanism[locale].toLowerCase().includes(normalizedQuery)
      );
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.priceMdl - b.priceMdl);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.priceMdl - a.priceMdl);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [allProducts, category, locale, query, sort]);

  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-24 pb-16 sm:px-6 sm:pt-32">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#0F0F0F]/12 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono-tech text-[12px] tracking-[0.06em] text-[#9A6344] uppercase">
            {t.catalog.eyebrow}
          </span>
          <h1 className="font-display mt-2 text-[36px] leading-[1] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[52px]">
            {t.catalog.title}
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#5A574F] sm:text-[16px]">
            {t.catalog.subtitle}
          </p>
        </div>

        <div className="font-mono-tech inline-flex items-center gap-2 self-start rounded-full border border-[#0F0F0F]/12 bg-[#EFECE4] px-4 py-2 text-[12px] text-[#0F0F0F]">
          <span>{t.catalog.foundCount}:</span>
          <strong className="text-[#9A6344]">{filteredProducts.length}</strong>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs with sliding Framer Motion indicator */}
        <div
          role="tablist"
          aria-label={t.catalog.title}
          className="flex flex-wrap items-center gap-2"
        >
          {(
            [
              { id: "all", label: t.catalog.tabs.all, count: counts.all },
              { id: "sofas", label: t.catalog.tabs.sofas, count: counts.sofas },
              { id: "beds", label: t.catalog.tabs.beds, count: counts.beds },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <motion.button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleCategoryChange(tab.id)}
                className={`relative z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-[14px] font-medium transition-colors ${
                  active
                    ? "border-transparent text-white"
                    : "border-[#0F0F0F]/15 bg-white text-[#0F0F0F] hover:border-[#0F0F0F]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-tab-pill"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#0F0F0F]"
                  />
                )}
                <span>{tab.label}</span>
                <span
                  className={`font-mono-tech text-[12px] ${
                    active ? "text-[#EFE3DA]" : "text-[#5A574F]"
                  }`}
                >
                  {tab.count}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A574F]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className="min-h-[44px] w-full rounded-full border border-[#0F0F0F]/15 bg-white pr-9 pl-10 text-[14px] text-[#0F0F0F] outline-none transition-colors placeholder:text-[#5A574F]/75 focus:border-[#0F0F0F]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#5A574F] hover:text-[#0F0F0F]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="relative inline-flex items-center">
            <ArrowDownUp className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#9A6344]" />
            <select
              aria-label={t.catalog.sortLabel}
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="min-h-[44px] w-full appearance-none rounded-full border border-[#0F0F0F]/15 bg-white pr-9 pl-10 text-[14px] font-medium text-[#0F0F0F] outline-none transition-colors focus:border-[#0F0F0F] sm:w-auto"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="price-asc">{t.catalog.sortPriceAsc}</option>
              <option value="price-desc">{t.catalog.sortPriceDesc}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-[24px] border border-[#0F0F0F]/12 bg-white px-6 py-16 text-center">
          <h2 className="font-display text-[24px] font-medium text-[#0F0F0F]">
            {t.catalog.emptyTitle}
          </h2>
          <p className="mt-2 text-[15px] text-[#5A574F]">{t.catalog.emptySubtitle}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleCategoryChange("all");
              setSort("featured");
            }}
            className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[#0F0F0F] bg-[#0F0F0F] px-6 text-[14px] font-medium text-white"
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
            />
          ))}
        </div>
      )}
    </section>
  );
}
