"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { CRISPOL_EASE, REVEAL_VIEWPORT } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { getCategoryLabel } from "@/data/catalog";
import { FABRIC_COLORS } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { Product } from "@/types/catalog";

interface ProductCardProps {
  product: Product;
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
  const secondRender = product.renders[1];

  const handleQuickAdd = () => {
    addItem(product, { openDrawer: false });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.055,
        ease: CRISPOL_EASE,
      }}
      className="h-full"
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
          src={product.renders[0]}
          alt={`${categoryWord} ${product.name}`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {secondRender && hoverReady && (
          <Image
            src={secondRender}
            alt={`${categoryWord} ${product.name} — 2`}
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

      {/* Clean De-cluttered Card Body */}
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

        <p className="font-mono-tech mt-1.5 text-[12px] text-[#5A574F]">
          {product.dimensions}
        </p>

        {/* 10 Fabric Color Swatches Preview + Action */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-3.5">
          <div
            className="flex items-center -space-x-1"
            title={t.catalog.availableShades}
            aria-label={t.catalog.availableShades}
          >
            {FABRIC_COLORS.map((color) => (
              <span
                key={color.id}
                className="h-3.5 w-3.5 rounded-full border border-white ring-1 ring-[#0F0F0F]/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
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
    </motion.div>
  );
}
