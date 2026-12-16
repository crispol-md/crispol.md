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

export function ProductCard({
  product,
  priority = false,
  index = 0,
}: ProductCardProps) {
  const { locale, addItem } = useApp();
  const t = UI_COPY[locale];
  const [justAdded, setJustAdded] = useState(false);
  const [detail, setDetail] = useState(false);

  const href = localizePath(`/catalog/${product.slug}`, locale);
  const categoryWord = getCategoryLabel(product.category, locale);
  const primaryColor = getColorById(product.defaultColorId);
  const visibleSwatches = [
    primaryColor,
    ...FABRIC_COLORS.filter((c) => c.id !== primaryColor.id),
  ].slice(0, 5);
  const remainingColors = Math.max(
    0,
    FABRIC_COLORS.length - visibleSwatches.length,
  );

  const handleQuickAdd = () => {
    addItem(product, { openDrawer: false });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Reveal
      y={8}
      delay={(index % 3) * 0.055}
      duration={0.26}
      className="cv-card h-full"
    >
      <article className="sig-card flex h-full min-w-0 flex-col">
        <div className="sig-frame">
          <Link href={href} prefetch={false} className="absolute inset-0">
            <Image
              src={product.primaryRender}
              alt={categoryWord + " " + product.name}
              fill
              preload={priority}
              sizes="(max-width:639px) 92vw,(max-width:1279px) 46vw,30vw"
            />
            {detail && product.secondaryRender && (
              <Image
                className="sig-motion"
                src={product.secondaryRender}
                alt={product.name + " · 2"}
                fill
                sizes="(max-width:639px) 92vw,(max-width:1279px) 46vw,30vw"
              />
            )}
          </Link>
          {product.secondaryRender && (
            <button
              className="sig-angle"
              aria-pressed={detail}
              aria-label={
                (locale === "ro" ? "Schimbă fotografia" : "Другой ракурс") +
                " " +
                product.name
              }
              onClick={() => setDetail(!detail)}
            >
              <span>{detail ? "02" : "01"}</span> / 02 ↔
            </button>
          )}
        </div>
        <p className="mt-4 text-sm text-stone-600">
          {categoryWord}
          {product.hasStorage && " · " + t.catalog.hasStorageTag}
        </p>
        {/* Clean Card Body with Explicit Sleeping Area vs Frame Dimensions */}
        <div className="flex flex-1 flex-col pt-1">
          <div className="flex items-baseline justify-between gap-2">
            <Link href={href} prefetch={false} className="min-w-0">
              <h3 className="font-display text-[25px] font-medium tracking-[-0.02em] text-[#0F0F0F] transition-colors group-hover:text-[#9A6344]">
                {product.name}
              </h3>
            </Link>
            <span className="font-mono-tech shrink-0 text-[16px] font-semibold text-[#0F0F0F]">
              {formatPriceMdl(product.priceMdl)}
            </span>
          </div>

          {product.category === "beds" ? (
            <div className="mt-1.5 space-y-1 text-[14px] leading-snug text-[#5A574F]">
              <p>
                <span className="text-[#0F0F0F]/80">
                  {t.catalog.bedSleepingLabel}:
                </span>{" "}
                {formatDimension(product.sleepingArea, locale)}
              </p>
              <p>
                <span className="text-[#0F0F0F]/80">
                  {t.catalog.bedFrameLabel}:
                </span>{" "}
                {formatDimension(product.dimensions, locale)}
              </p>
            </div>
          ) : (
            <div className="mt-1.5 space-y-1 text-[14px] leading-snug text-[#5A574F]">
              <p>
                <span className="text-[#0F0F0F]/80">
                  {t.catalog.sofaDimensionsLabel}:
                </span>{" "}
                {formatDimension(product.dimensions, locale)}
              </p>
              <p>
                <span className="text-[#0F0F0F]/80">
                  {t.catalog.bedSleepingLabel}:
                </span>{" "}
                {formatDimension(product.sleepingArea, locale)}
              </p>
            </div>
          )}

          {/* Real Default Color First + Swatches Preview + Action */}
          <div className="mt-auto pt-4">
            <div
              className="flex items-center gap-1.5"
              title={`${primaryColor.name[locale]} · ${t.catalog.availableShades}`}
              aria-label={t.catalog.availableShades}
            >
              {visibleSwatches.map((color, sIdx) => (
                <span
                  key={color.id}
                  data-primary-swatch={sIdx === 0 ? color.id : undefined}
                  title={color.name[locale]}
                  className={`h-5 w-5 rounded-full border border-white ${
                    sIdx === 0
                      ? "relative z-10 ring-1 ring-[#0F0F0F]/45"
                      : "ring-1 ring-[#0F0F0F]/15"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {remainingColors > 0 && (
                <span className="font-mono-tech text-[13px] font-medium text-[#5A574F]">
                  +{remainingColors}
                </span>
              )}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-300 pt-3">
            <Link
              prefetch={false}
              href={href + "#configure"}
              className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium hover:text-[#895337]"
            >
              {locale === "ro" ? "Configurează" : "Настроить"}{" "}
              <span aria-hidden="true">↗</span>
            </Link>
            <button
              type="button"
              aria-live="polite"
              onClick={handleQuickAdd}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-[13px] font-medium active:scale-95 ${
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
                  {locale === "ro" ? "În coș · standard" : "В корзину · база"}
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
