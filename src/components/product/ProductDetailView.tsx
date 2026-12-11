"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Play,
  Ruler,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { YouTubeLazyPlayer } from "@/components/product/YouTubeLazyPlayer";
import { Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import type { MoldovaTestimonial } from "@/data/testimonials";
import { formatPriceMdl, getCategoryLabel, localizePath } from "@/lib/format";
import { useSlidingIndicator } from "@/lib/use-sliding-indicator";
import type {
  CatalogCardItem,
  FabricColorId,
  FabricTextureId,
  Locale,
  Product,
} from "@/types/catalog";

const LightboxModal = dynamic(
  () => import("@/components/product/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

interface ProductDetailViewProps {
  product: Product;
  related: CatalogCardItem[];
  locale: Locale;
  verifiedReview?: MoldovaTestimonial;
}

export function ProductDetailView({
  product,
  related,
  locale,
  verifiedReview,
}: ProductDetailViewProps) {
  const { addItem, openQuickBook } = useApp();
  const t = UI_COPY[locale];

  const [mediaTab, setMediaTab] = useState<"photos" | "video">("photos");
  const [{ index: activeIndex, direction }, setGallery] = useState({
    index: 0,
    direction: 1,
  });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxActivated, setLightboxActivated] = useState(false);

  if (lightboxOpen && !lightboxActivated) {
    setLightboxActivated(true);
  }

  const [selectedTextureId, setSelectedTextureId] = useState<FabricTextureId>(
    product.defaultTextureId
  );
  const [selectedColorId, setSelectedColorId] = useState<FabricColorId>(
    product.defaultColorId
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const mediaTabsRef = useRef<HTMLDivElement>(null);
  const mediaPillRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(mediaTabsRef, mediaPillRef, mediaTab);

  const colorListRef = useRef<HTMLDivElement>(null);
  const colorRingRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(colorListRef, colorRingRef, selectedColorId, 4);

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

  const categoryWord = getCategoryLabel(product.category, locale);
  const categoryPlural =
    product.category === "sofas"
      ? locale === "ro"
        ? "Canapele"
        : "Диваны"
      : locale === "ro"
      ? "Paturi"
      : "Кровати";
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
            href={localizePath(`/catalog/${product.category}`, locale)}
            className="hover:text-[#0F0F0F]"
          >
            {categoryPlural}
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
            <div className="glass-card-light rounded-[20px] p-3 sm:p-4">
              {/* Media Mode Toggle */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div
                  ref={mediaTabsRef}
                  className="glass-light relative isolate inline-flex items-center rounded-full p-1"
                >
                  <span
                    ref={mediaPillRef}
                    aria-hidden="true"
                    className="glass-btn-dark pointer-events-none absolute top-0 left-0 -z-10 rounded-full opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <button
                    type="button"
                    data-indicator-key="photos"
                    onClick={() => setMediaTab("photos")}
                    className={`relative z-10 min-h-[38px] rounded-full px-4 text-[13px] font-medium transition-colors duration-300 ${
                      mediaTab === "photos"
                        ? "text-[#F7F5EE]"
                        : "text-[#5A574F] hover:text-[#0F0F0F]"
                    }`}
                  >
                    <span>
                      {t.product.photosTab} ({totalRenders})
                    </span>
                  </button>
                  <button
                    type="button"
                    data-indicator-key="video"
                    onClick={() => setMediaTab("video")}
                    className={`relative z-10 inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors duration-300 ${
                      mediaTab === "video"
                        ? "text-[#F7F5EE]"
                        : "text-[#5A574F] hover:text-[#0F0F0F]"
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{t.product.videoTab}</span>
                  </button>
                </div>

                {mediaTab === "photos" && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="glass-btn-light inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium active:scale-[0.96]"
                  >
                    <Expand className="h-3.5 w-3.5 text-[#9A6344]" />
                    <span>{t.product.fullscreen}</span>
                  </button>
                )}
              </div>

              {mediaTab === "photos" ? (
                <div key="photos-view" className="crispol-fade-in">
                  <div
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    className="group relative aspect-video w-full overflow-hidden rounded-[16px] bg-[#EFECE4]"
                  >
                    <div
                      key={activeIndex}
                      className={`absolute inset-0 ${
                        direction >= 0 ? "crispol-slide-next" : "crispol-slide-prev"
                      }`}
                    >
                      <Image
                        src={product.renders[activeIndex]}
                        alt={`${fullModelTitle} — ${activeIndex + 1}`}
                        fill
                        preload
                        fetchPriority="high"
                        quality={85}
                        sizes="(max-width: 1024px) 100vw, 680px"
                        onClick={() => setLightboxOpen(true)}
                        className="cursor-zoom-in object-cover"
                      />
                    </div>

                    {/* Invisible preloading of adjacent slides for 0ms navigation */}
                    {totalRenders > 1 && (
                      <div className="pointer-events-none sr-only" aria-hidden="true">
                        <Image
                          src={product.renders[nextPreloadIdx]}
                          alt=""
                          width={1440}
                          height={803}
                          quality={85}
                          sizes="(max-width: 1024px) 100vw, 680px"
                        />
                        {prevPreloadIdx !== nextPreloadIdx && (
                          <Image
                            src={product.renders[prevPreloadIdx]}
                            alt=""
                            width={1440}
                            height={803}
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
                </div>
              ) : (
                <div key="video-view" className="crispol-fade-in">
                  <YouTubeLazyPlayer
                    youtubeId={product.youtubeId}
                    posterSrc={product.renders[0]}
                    title={fullModelTitle}
                    playLabel={t.product.youtubePlayLabel}
                    hintLabel={t.product.youtubeLoadHint}
                  />
                </div>
              )}
            </div>
          </Reveal>

          {/* Engineering Specifications Card */}
          <Reveal y={20}>
            <div className="glass-card-light rounded-[20px] p-5 sm:p-6">
              <h2 className="font-display text-[21px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                {t.product.specsTitle}
              </h2>

              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-[16px] border border-white/75 bg-white/55 px-4 py-3 ring-1 ring-[#0F0F0F]/8"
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
            <div className="glass-card-light rounded-[20px] p-5 sm:p-6">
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
            <div className="glass-card-light rounded-[20px] p-5 sm:p-6">
              <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
                Crispol · {categoryWord}
              </span>

              <h1 className="font-display mt-1.5 text-[34px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[42px]">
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
                        className={`min-h-[42px] rounded-full px-3 text-[13px] font-medium active:scale-[0.98] ${
                          active ? "glass-btn-dark" : "glass-btn-light"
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

                <div ref={colorListRef} className="relative mt-3 flex flex-wrap gap-2.5">
                  <span
                    ref={colorRingRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 rounded-full border-2 border-[#9A6344] ring-2 ring-[#9A6344]/20 opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  {FABRIC_COLORS.map((col) => {
                    const active = col.id === selectedColorId;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        data-indicator-key={col.id}
                        onClick={() => setSelectedColorId(col.id)}
                        aria-label={col.name[locale]}
                        title={col.name[locale]}
                        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#0F0F0F]/20 transition-transform hover:scale-105"
                        style={{ backgroundColor: col.hex }}
                      >
                        {active && (
                          <Check
                            className={`relative z-10 h-4 w-4 ${
                              col.id === "ivory" || col.id === "sand" || col.id === "oat"
                                ? "text-[#0F0F0F]"
                                : "text-white"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 rounded-[14px] border border-white/75 bg-white/55 px-3.5 py-2.5 text-[12px] leading-relaxed text-[#5A574F] ring-1 ring-[#0F0F0F]/8">
                  {t.product.fabricReassurance}
                </p>
              </div>

              {/* Primary CTAs */}
              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-transform duration-200 hover:-translate-y-px active:scale-[0.985] ${
                    addedFeedback ? "glass-btn-accent" : "glass-btn-dark"
                  }`}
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
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openQuickBook(product, selectedTextureId, selectedColorId)
                  }
                  className="glass-btn-light inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-transform duration-200 hover:-translate-y-px active:scale-[0.985]"
                >
                  <Sparkles className="h-4 w-4 text-[#9A6344]" />
                  <span>{t.product.quickBook}</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Verified Client Review Card (aligned with Schema.org Review) */}
      {verifiedReview && (
        <section
          aria-labelledby="verified-review-heading"
          className="cv-section mt-14 border-t border-[#0F0F0F]/10 pt-10"
        >
          <Reveal y={16}>
            <div className="glass-card-light grid gap-6 rounded-[24px] p-5 sm:p-7 md:grid-cols-12 md:items-center">
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#EFECE4]">
                      <Image
                        src={verifiedReview.avatarUrl}
                        alt={verifiedReview.authorName}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h2
                        id="verified-review-heading"
                        className="font-display text-[17px] font-medium text-[#0F0F0F]"
                      >
                        {verifiedReview.authorName}
                      </h2>
                      <p className="flex items-center gap-1 text-[12px] text-[#5A574F]">
                        <MapPin className="h-3 w-3 text-[#9A6344]" />
                        <span>
                          {verifiedReview.city[locale]} ·{" "}
                          {verifiedReview.dateLabel[locale]}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-1 text-[#9A6344]"
                    aria-label={`${verifiedReview.rating} / 5`}
                  >
                    {Array.from({ length: verifiedReview.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-[#0F0F0F]/90 sm:text-[16px]">
                  “
                  {verifiedReview.originalLang === locale
                    ? verifiedReview.originalText
                    : verifiedReview.translatedText}
                  ”
                </blockquote>
              </div>
              <div className="md:col-span-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EFECE4]">
                  <Image
                    src={verifiedReview.reviewPhoto}
                    alt={`${fullModelTitle} — ${verifiedReview.city[locale]}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 240px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Related Models */}
      {related.length > 0 && (
        <section className="cv-section mt-16 border-t border-[#0F0F0F]/10 pt-12 sm:mt-24">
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

      {/* Deferred Fullscreen Lightbox */}
      {lightboxActivated && (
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
      )}
    </div>
  );
}
