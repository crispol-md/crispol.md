"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { FABRIC_COLORS, getColorById } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import {
  formatDimension,
  formatPriceMdl,
  getCategoryLabel,
  localizePath,
} from "@/lib/format";
import type { CatalogCardItem } from "@/types/catalog";

interface ProductCardProps {
  product: CatalogCardItem;
  priority?: boolean;
  index?: number;
}

export function ProductCard({ product, priority = false, index = 0 }: ProductCardProps) {
  const { locale, addItem } = useApp();
  const t = UI_COPY[locale];
  const [justAdded, setJustAdded] = useState(false);
  const [hoverReady, setHoverReady] = useState(false);

  const href = localizePath(`/catalog/${product.slug}`, locale);
  const categoryWord = getCategoryLabel(product.category, locale);
  const primaryColor = getColorById(product.defaultColorId);
  const visibleSwatches = [
    primaryColor,
    ...FABRIC_COLORS.filter((c) => c.id !== primaryColor.id),
  ].slice(0, 8);
  const remainingColors = Math.max(0, FABRIC_COLORS.length - visibleSwatches.length);

  const handleQuickAdd = () => {
    addItem(product, { openDrawer: false });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Reveal
      y={20}
      delay={(index % 3) * 0.055}
      duration={0.55}
      className="cv-card h-full"
    >
      <article
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHoverReady(true);
        }}
        className="glass-card-light group flex h-full flex-col rounded-[20px] p-2.5 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,15,15,0.1)]"
      >
        {/* Large 4:3 Passe-partout Photo Frame with on-hover lazy mount of 2nd render */}
        <Link
          href={href}
          className="relative block aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EFECE4]"
        >
          <Image
            src={product.primaryRender}
            alt={`${categoryWord} ${product.name}`}
            fill
            preload={priority}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {product.secondaryRender && hoverReady && (
            <Image
              src={product.secondaryRender}
              alt={`${categoryWord} ${product.name} · 2`}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
              className="object-cover opacity-0 transition-all duration-400 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
            />
          )}

          <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
            <span className="glass-pill-photo font-mono-tech rounded-full px-2.5 py-1 text-[11px] font-medium">
              {categoryWord}
            </span>
            {product.hasStorage && (
              <span className="glass-pill-photo font-mono-tech rounded-full px-2.5 py-1 text-[11px]">
                {t.catalog.hasStorageTag}
              </span>
            )}
          </div>
        </Link>

        {/* Clean Card Body with Explicit Sleeping Area vs Frame Dimensions */}
        <div className="flex flex-1 flex-col px-2 pt-3.5 pb-2">
          <div className="flex items-baseline justify-between gap-2">
            <Link href={href} className="min-w-0">
              <h3 className="font-display truncate text-[21px] font-medium tracking-[-0.02em] text-[#0F0F0F] transition-colors group-hover:text-[#9A6344]">
                {product.name}
              </h3>
            </Link>
            <span className="font-mono-tech shrink-0 text-[16px] font-semibold text-[#0F0F0F]">
              {formatPriceMdl(product.priceMdl)}
            </span>
          </div>

          {product.category === "beds" ? (
            <div className="font-mono-tech mt-1.5 space-y-0.5 text-[11.5px] leading-snug text-[#5A574F]">
              <p className="truncate">
                <span className="text-[#0F0F0F]/80">{t.catalog.bedSleepingLabel}:</span>{" "}
                {formatDimension(product.sleepingArea, locale)}
              </p>
              <p className="truncate">
                <span className="text-[#0F0F0F]/80">{t.catalog.bedFrameLabel}:</span>{" "}
                {formatDimension(product.dimensions, locale)}
              </p>
            </div>
          ) : (
            <div className="font-mono-tech mt-1.5 space-y-0.5 text-[11.5px] leading-snug text-[#5A574F]">
              <p className="truncate">
                <span className="text-[#0F0F0F]/80">{t.catalog.sofaDimensionsLabel}:</span>{" "}
                {formatDimension(product.dimensions, locale)}
              </p>
              <p className="truncate">
                <span className="text-[#0F0F0F]/80">{t.catalog.bedSleepingLabel}:</span>{" "}
                {formatDimension(product.sleepingArea, locale)}
              </p>
            </div>
          )}

          {/* Real Default Color First + Swatches Preview + Action */}
          <div className="mt-auto flex items-center justify-between gap-2 pt-3.5">
            <div
              className="flex items-center -space-x-1"
              title={`${primaryColor.name[locale]} · ${t.catalog.availableShades}`}
              aria-label={t.catalog.availableShades}
            >
              {visibleSwatches.map((color, sIdx) => (
                <span
                  key={color.id}
                  data-primary-swatch={sIdx === 0 ? color.id : undefined}
                  title={color.name[locale]}
                  className={`h-3.5 w-3.5 rounded-full border border-white ${
                    sIdx === 0
                      ? "relative z-10 ring-1 ring-[#0F0F0F]/45"
                      : "ring-1 ring-[#0F0F0F]/15"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {remainingColors > 0 && (
                <span className="font-mono-tech pl-2 text-[10px] font-medium text-[#5A574F]">
                  +{remainingColors}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium active:scale-95 ${
                justAdded ? "glass-btn-accent" : "glass-btn-light"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  {t.catalog.addedToCart}
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  {t.catalog.addToCart}
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
