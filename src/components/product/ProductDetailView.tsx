"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Play,
  Ruler,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { LightboxModal } from "@/components/product/LightboxModal";
import { YouTubeLazyPlayer } from "@/components/product/YouTubeLazyPlayer";
import { Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { getCategoryLabel, getRelatedProducts } from "@/data/catalog";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { FabricColorId, FabricTextureId, Locale, Product } from "@/types/catalog";

const GALLERY_EASE = [0.22, 1, 0.36, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? "5%" : "-5%",
    scale: 1.025,
  }),
  center: {
    opacity: 1,
    x: "0%",
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? "-5%" : "5%",
    scale: 0.985,
  }),
};

interface ProductDetailViewProps {
  product: Product;
  locale: Locale;
}

export function ProductDetailView({ product, locale }: ProductDetailViewProps) {
  const { addItem, openQuickBook } = useApp();
  const t = UI_COPY[locale];

  const [mediaTab, setMediaTab] = useState<"photos" | "video">("photos");
  const [{ index: activeIndex, direction }, setGallery] = useState({
    index: 0,
    direction: 1,
  });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [selectedTextureId, setSelectedTextureId] = useState<FabricTextureId>(
    product.defaultTextureId
  );
  const [selectedColorId, setSelectedColorId] = useState<FabricColorId>(
    product.defaultColorId
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalRenders = product.renders.length;
  const prevPreloadIdx = (activeIndex - 1 + totalRenders) % totalRenders;
  const nextPreloadIdx = (activeIndex + 1) % totalRenders;

  const goToIndex = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setGallery({
      index: nextIndex,
      direction: nextIndex > activeIndex ? 1 : -1,
    });
  };

  const stepPrev = () => {
    setGallery((prev) => ({
      index: (prev.index - 1 + totalRenders) % totalRenders,
      direction: -1,
    }));
  };

  const stepNext = () => {
    setGallery((prev) => ({
      index: (prev.index + 1) % totalRenders,
      direction: 1,
    }));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || totalRenders <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) stepNext();
      else stepPrev();
    }
    touchStartX.current = null;
  };

  const related = getRelatedProducts(product, 4);
  const categoryWord = getCategoryLabel(product.category, locale);
  const fullModelTitle = `${categoryWord} ${product.name}`;

  const activeTexture =
    FABRIC_TEXTURES.find((tex) => tex.id === selectedTextureId) ?? FABRIC_TEXTURES[0];
  const activeColor =
    FABRIC_COLORS.find((col) => col.id === selectedColorId) ?? FABRIC_COLORS[0];

  const handleAddToCart = () => {
    addItem(product, {
      textureId: selectedTextureId,
      colorId: selectedColorId,
      quantity: 1,
      openDrawer: true,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const specRows = [
    { label: t.product.specDimensions, value: product.dimensions },
    { label: t.product.specSleepingArea, value: product.sleepingArea },
    { label: t.product.specMechanism, value: product.mechanism[locale] },
    { label: t.product.specStorage, value: product.storageDescription[locale] },
    ...(product.headboardHeight
      ? [{ label: t.product.specHeadboard, value: product.headboardHeight }]
      : []),
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-24 pb-16 sm:px-6 sm:pt-32">
      {/* Breadcrumbs */}
      <Reveal mode="mount" y={10} duration={0.48}>
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#5A574F]"
        >
          <Link href={localizePath("/", locale)} className="hover:text-[#0F0F0F]">
            {t.product.breadcrumbHome}
          </Link>
          <span>/</span>
          <Link href={localizePath("/catalog", locale)} className="hover:text-[#0F0F0F]">
            {t.product.breadcrumbCatalog}
          </Link>
          <span>/</span>
          <Link
            href={`${localizePath("/catalog", locale)}?category=${product.category}`}
            className="hover:text-[#0F0F0F]"
          >
            {categoryWord}
          </Link>
          <span>/</span>
          <span className="font-medium text-[#0F0F0F]">{product.name}</span>
        </nav>
      </Reveal>

      {/* Main Two-Column Product Showcase */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left Column: Fluid 16:9 Media Gallery + Specs + Highlights */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <Reveal mode="mount" delay={0.08} y={18} duration={0.62}>
            <div className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-3 sm:p-4">
            {/* Media Mode Toggle */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center rounded-full border border-[#0F0F0F]/12 bg-[#F7F5EE] p-1">
                <button
                  type="button"
                  onClick={() => setMediaTab("photos")}
                  className={`relative min-h-[38px] rounded-full px-4 text-[13px] font-medium transition-colors duration-300 ${
                    mediaTab === "photos"
                      ? "text-white"
                      : "text-[#5A574F] hover:text-[#0F0F0F]"
                  }`}
                >
                  {mediaTab === "photos" && (
                    <motion.span
                      layoutId="product-media-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0F0F0F]"
                    />
                  )}
                  <span className="relative z-10">
                    {t.product.photosTab} ({totalRenders})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMediaTab("video")}
                  className={`relative inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors duration-300 ${
                    mediaTab === "video"
                      ? "text-white"
                      : "text-[#5A574F] hover:text-[#0F0F0F]"
                  }`}
                >
                  {mediaTab === "video" && (
                    <motion.span
                      layoutId="product-media-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0F0F0F]"
                    />
                  )}
                  <Play className="relative z-10 h-3.5 w-3.5 fill-current" />
                  <span className="relative z-10">{t.product.videoTab}</span>
                </button>
              </div>

              {mediaTab === "photos" && (
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] px-3.5 text-[12px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
                >
                  <Expand className="h-3.5 w-3.5 text-[#9A6344]" />
                  <span>{t.product.fullscreen}</span>
                </motion.button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {mediaTab === "photos" ? (
                <motion.div
                  key="photos-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    className="group relative aspect-video w-full overflow-hidden rounded-[16px] bg-[#EFECE4]"
                  >
                    <AnimatePresence initial={false} custom={direction} mode="sync">
                      <motion.div
                        key={activeIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.48, ease: GALLERY_EASE }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={product.renders[activeIndex]}
                          alt={`${fullModelTitle} — ${activeIndex + 1}`}
                          fill
                          priority
                          quality={85}
                          sizes="(max-width: 1024px) 100vw, 680px"
                          onClick={() => setLightboxOpen(true)}
                          className="cursor-zoom-in object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Invisible preloading of adjacent slides for 0ms navigation */}
                    {totalRenders > 1 && (
                      <div className="pointer-events-none sr-only" aria-hidden="true">
                        <Image
                          src={product.renders[nextPreloadIdx]}
                          alt=""
                          width={1800}
                          height={1012}
                          quality={85}
                          sizes="(max-width: 1024px) 100vw, 680px"
                        />
                        {prevPreloadIdx !== nextPreloadIdx && (
                          <Image
                            src={product.renders[prevPreloadIdx]}
                            alt=""
                            width={1800}
                            height={1012}
                            quality={85}
                            sizes="(max-width: 1024px) 100vw, 680px"
                          />
                        )}
                      </div>
                    )}

                    {/* Counter pill */}
                    <span
                      data-gallery-counter
                      className="glass-pill-photo font-mono-tech pointer-events-none absolute right-3 bottom-3 z-10 rounded-full px-3 py-1 text-[11px] font-medium"
                    >
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(totalRenders).padStart(2, "0")}
                    </span>

                    {totalRenders > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={stepPrev}
                          aria-label={t.product.prevPhoto}
                          className="glass-light absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#0F0F0F] transition-transform duration-300 hover:scale-105"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={stepNext}
                          aria-label={t.product.nextPhoto}
                          className="glass-light absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#0F0F0F] transition-transform duration-300 hover:scale-105"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Smooth Thumbnail Strip */}
                  <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1">
                    {product.renders.map((src, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={src}
                          type="button"
                          onClick={() => goToIndex(idx)}
                          className={`relative aspect-video w-24 shrink-0 overflow-hidden rounded-[12px] border transition-all duration-300 sm:w-28 ${
                            active
                              ? "border-[#9A6344] opacity-100 ring-2 ring-[#9A6344]/35"
                              : "border-[#0F0F0F]/12 opacity-65 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={src}
                            alt={`${product.name} ${idx + 1}`}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="video-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <YouTubeLazyPlayer
                    youtubeId={product.youtubeId}
                    posterSrc={product.renders[0]}
                    title={fullModelTitle}
                    playLabel={t.product.youtubePlayLabel}
                    hintLabel={t.product.youtubeLoadHint}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </Reveal>

          {/* Engineering Specifications Card */}
          <Reveal y={20}>
            <div className="rounded-[20px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-5 sm:p-6">
              <h2 className="font-display text-[21px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                {t.product.specsTitle}
              </h2>

              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-[16px] border border-[#0F0F0F]/10 bg-white px-4 py-3"
                  >
                    <dt className="font-mono-tech text-[11px] tracking-wider text-[#5A574F] uppercase">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-[15px] font-medium text-[#0F0F0F]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex items-start gap-3 rounded-[16px] border border-[#9A6344]/30 bg-[#EFE3DA]/70 px-4 py-3.5 text-[13px] leading-relaxed text-[#0F0F0F]">
                <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6344]" />
                <span>{t.product.customSizeBadge}</span>
              </div>
            </div>
          </Reveal>

          {/* Highlights */}
          <Reveal y={20}>
            <div className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-5 sm:p-6">
              <h2 className="font-display text-[21px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                {t.product.highlightsTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {product.highlights[locale].map((point, index) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[#0F0F0F]/85"
                  >
                    <span className="font-mono-tech mt-0.5 text-[12px] font-medium text-[#9A6344]">
                      0{index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Right Sticky Purchase Panel */}
        <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
          <Reveal mode="mount" delay={0.14} y={20} duration={0.65}>
            <div className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-5 shadow-[0_6px_26px_rgba(15,15,15,0.05)] sm:p-6">
            <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
              Crispol · {categoryWord}
            </span>

            <h1 className="font-display mt-1.5 text-[34px] leading-[1.05] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[42px]">
              {fullModelTitle}
            </h1>

            <div className="mt-4 flex flex-col gap-1 border-b border-[#0F0F0F]/10 pb-4">
              <span className="font-mono-tech text-[28px] font-semibold tracking-tight text-[#0F0F0F] sm:text-[32px]">
                {formatPriceMdl(product.priceMdl)}
              </span>
              <span className="text-[13px] text-[#5A574F]">
                {t.product.directPriceNote}
              </span>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#0F0F0F]/85">
              {product.description[locale]}
            </p>

            {/* Texture Picker */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#0F0F0F]">
                  {t.product.chooseTexture}
                </span>
                <span className="font-mono-tech text-[11px] text-[#9A6344]">
                  {activeTexture.specBadge}
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {FABRIC_TEXTURES.map((tex) => {
                  const active = tex.id === selectedTextureId;
                  return (
                    <button
                      key={tex.id}
                      type="button"
                      onClick={() => setSelectedTextureId(tex.id)}
                      className={`min-h-[42px] rounded-full border px-3 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[#0F0F0F] bg-[#0F0F0F] text-white"
                          : "border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F] hover:border-[#0F0F0F]"
                      }`}
                    >
                      {tex.shortName[locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 10 Base Shades Picker */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#0F0F0F]">
                  {t.product.chooseColor}
                </span>
                <span className="text-[13px] font-medium text-[#9A6344]">
                  {activeColor.name[locale]}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2.5">
                {FABRIC_COLORS.map((col) => {
                  const active = col.id === selectedColorId;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setSelectedColorId(col.id)}
                      aria-label={col.name[locale]}
                      title={col.name[locale]}
                      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#0F0F0F]/20 transition-transform hover:scale-105"
                      style={{ backgroundColor: col.hex }}
                    >
                      {active && (
                        <>
                          <motion.span
                            layoutId="product-color-ring"
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            className="pointer-events-none absolute -inset-1 rounded-full border-2 border-[#9A6344] ring-2 ring-[#9A6344]/20"
                          />
                          <Check
                            className={`relative z-10 h-4 w-4 ${
                              col.id === "ivory" || col.id === "sand" || col.id === "oat"
                                ? "text-[#0F0F0F]"
                                : "text-white"
                            }`}
                          />
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 rounded-[14px] bg-[#EFECE4] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#5A574F]">
                {t.product.fabricReassurance}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-col gap-2.5">
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                type="button"
                onClick={handleAddToCart}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#0F0F0F] bg-[#0F0F0F] px-6 text-[15px] font-medium text-white shadow-[0_8px_20px_-6px_rgba(15,15,15,0.28)] transition-colors hover:bg-[#1E1D1A]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.catalog.addedToCart}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>{t.product.addToCart}</span>
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                type="button"
                onClick={() =>
                  openQuickBook(product, selectedTextureId, selectedColorId)
                }
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-[#0F0F0F] bg-white px-6 text-[15px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#EFECE4]"
              >
                <Sparkles className="h-4 w-4 text-[#9A6344]" />
                <span>{t.product.quickBook}</span>
              </motion.button>
            </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Related Models */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#0F0F0F]/10 pt-12 sm:mt-24">
          <Reveal y={18}>
            <h2 className="font-display text-[28px] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[34px]">
              {t.product.relatedTitle}
            </h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, idx) => (
              <ProductCard key={item.slug} product={item} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={product.renders}
        activeIndex={activeIndex}
        title={fullModelTitle}
        closeLabel={t.product.closeLightbox}
        prevLabel={t.product.prevPhoto}
        nextLabel={t.product.nextPhoto}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={goToIndex}
      />
    </div>
  );
}
