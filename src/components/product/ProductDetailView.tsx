"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Languages,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Play,
  Plus,
  Ruler,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Wrench,
} from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { YouTubeLazyPlayer } from "@/components/product/YouTubeLazyPlayer";
import { Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import {
  BASE_FABRIC_TEXTURE_IDS,
  CARRY_UP_PRICE_PER_FLOOR_MDL,
  MATTRESS_OPTIONS,
  MAX_CARRY_FLOOR,
  MIN_CARRY_FLOOR,
  calculateConfigurationPricing,
  clampCarryFloor,
  createDefaultConfiguration,
  formatBedSizeLabel,
  formatDeliveryCityLabel,
  formatFabricSummary,
  getMattressById,
} from "@/data/configurator";
import { BRAND } from "@/data/brand";
import {
  FABRIC_COLORS,
  FABRIC_TEXTURES,
  isLightFabricColor,
} from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import type { ClientReview } from "@/data/reviews";
import {
  formatDimension,
  formatPriceMdl,
  getCategoryLabel,
  localizePath,
} from "@/lib/format";
import {
  buildProductTelegramUrl,
  buildProductWhatsAppUrl,
  type ProductInquiryInput,
} from "@/lib/order-links";
import { useSlidingIndicator } from "@/lib/use-sliding-indicator";
import type {
  BedSizeOptionId,
  CatalogCardItem,
  DeliveryCityId,
  FabricColorId,
  FabricTextureId,
  FabricTierId,
  Locale,
  MattressId,
  Product,
  ProductConfiguration,
} from "@/types/catalog";

const LightboxModal = dynamic(
  () => import("@/components/product/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

interface ProductDetailViewProps {
  product: Product;
  related: CatalogCardItem[];
  locale: Locale;
  verifiedReview?: ClientReview;
}

function optionTileClass(active: boolean): string {
  return `relative w-full rounded-[16px] p-3.5 text-left transition-all duration-200 active:scale-[0.99] ${
    active
      ? "border-[1.5px] border-[#0F0F0F] bg-white shadow-[0_8px_22px_rgba(15,15,15,0.08)] ring-1 ring-[#0F0F0F]/8"
      : "border border-[#0F0F0F]/12 bg-white/55 hover:border-[#0F0F0F]/32 hover:bg-white/88"
  }`;
}

function SelectionCheck({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
        active
          ? "border-[#0F0F0F] bg-[#0F0F0F] text-white"
          : "border-[#0F0F0F]/25 bg-white/80 text-transparent"
      }`}
    >
      <Check className="h-3 w-3" strokeWidth={2.6} />
    </span>
  );
}

function StepHeader({
  stepNumber,
  stepPrefix,
  title,
  badge,
}: {
  stepNumber: number;
  stepPrefix: string;
  title: string;
  badge?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <span className="font-mono-tech inline-flex h-6 items-center rounded-full bg-[#0F0F0F] px-2.5 text-[11px] font-medium text-[#F7F5EE]">
          {stepPrefix} {stepNumber}
        </span>
        <h2 className="font-display text-[19px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
          {title}
        </h2>
      </div>
      {badge && (
        <span className="font-mono-tech rounded-full bg-[#EFE3DA] px-2.5 py-1 text-[11px] font-medium text-[#9A6344]">
          {badge}
        </span>
      )}
    </div>
  );
}

export function ProductDetailView({
  product,
  related,
  locale,
  verifiedReview,
}: ProductDetailViewProps) {
  const { addItem, openQuickBook } = useApp();
  const t = UI_COPY[locale];
  const cfg = t.product.configurator;
  const isRo = locale === "ro";
  const isBed = product.category === "beds";
  const isSingleBed = isBed && product.subCategory === "single";

  const totalRenders = product.renders.length;
  const hasVideo = Boolean(product.youtubeId);
  const videoSlideIndex = totalRenders;
  const totalSlides = hasVideo ? totalRenders + 1 : totalRenders;

  const [{ index: activeIndex, direction }, setGallery] = useState({
    index: 0,
    direction: 1,
  });
  const [lastPhotoIndex, setLastPhotoIndex] = useState(0);
  const [videoActivated, setVideoActivated] = useState(false);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxActivated, setLightboxActivated] = useState(false);

  if (lightboxOpen && !lightboxActivated) {
    setLightboxActivated(true);
  }

  const [reviewPhotoIdx, setReviewPhotoIdx] = useState(0);
  const [reviewTranslated, setReviewTranslated] = useState(false);
  const [reviewLightboxOpen, setReviewLightboxOpen] = useState(false);
  const [reviewLightboxActivated, setReviewLightboxActivated] = useState(false);

  if (reviewLightboxOpen && !reviewLightboxActivated) {
    setReviewLightboxActivated(true);
  }

  const [selectedTextureId, setSelectedTextureId] = useState<FabricTextureId>(
    product.defaultTextureId
  );
  const [lastBaseTextureId, setLastBaseTextureId] = useState<FabricTextureId>(
    BASE_FABRIC_TEXTURE_IDS.includes(product.defaultTextureId)
      ? product.defaultTextureId
      : "velour"
  );
  const [selectedColorId, setSelectedColorId] = useState<FabricColorId>(
    product.defaultColorId
  );
  const [config, setConfig] = useState<ProductConfiguration>(() =>
    createDefaultConfiguration(product)
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const isVideoSlide = hasVideo && activeIndex === videoSlideIndex;
  const mediaTab: "photos" | "video" = isVideoSlide ? "video" : "photos";

  const mediaTabsRef = useRef<HTMLDivElement>(null);
  const mediaPillRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(mediaTabsRef, mediaPillRef, mediaTab);

  const colorListRef = useRef<HTMLDivElement>(null);
  const colorRingRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(colorListRef, colorRingRef, selectedColorId, 4);

  const safePhotoIndex = Math.min(Math.max(0, activeIndex), totalRenders - 1);
  const prevPreloadIdx = (safePhotoIndex - 1 + totalRenders) % totalRenders;
  const nextPreloadIdx = (safePhotoIndex + 1) % totalRenders;

  const goToIndex = (nextIndex: number, activateVideo = false) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
    if (clamped < totalRenders) {
      setLastPhotoIndex(clamped);
    }
    setVideoActivated(clamped === videoSlideIndex ? activateVideo : false);
    if (clamped === activeIndex) return;
    setGallery({
      index: clamped,
      direction: clamped > activeIndex ? 1 : -1,
    });
  };

  const stepPrev = () => {
    const nextIdx = (activeIndex - 1 + totalSlides) % totalSlides;
    if (nextIdx < totalRenders) setLastPhotoIndex(nextIdx);
    setVideoActivated(false);
    setGallery({ index: nextIdx, direction: -1 });
  };

  const stepNext = () => {
    const nextIdx = (activeIndex + 1) % totalSlides;
    if (nextIdx < totalRenders) setLastPhotoIndex(nextIdx);
    setVideoActivated(false);
    setGallery({ index: nextIdx, direction: 1 });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || totalSlides <= 1) return;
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

  const pricing = calculateConfigurationPricing(product, config);
  const activeMattress = getMattressById(config.mattressId);

  const dimensionsValue = formatDimension(product.dimensions, locale);
  const sleepingValue = formatDimension(product.sleepingArea, locale);
  const headboardValue = product.headboardHeight
    ? formatDimension(product.headboardHeight, locale)
    : undefined;

  const baseBedLabel = isSingleBed
    ? sleepingValue
    : locale === "ro"
    ? "160 × 200 cm"
    : "160 × 200 см";

  const selectedSizeSummary = isBed
    ? formatBedSizeLabel(product, config, locale)
    : dimensionsValue;

  const selectedFabricSummary = formatFabricSummary(
    selectedTextureId,
    selectedColorId,
    config.fabricTierId,
    locale
  );

  const selectedCitySummary = formatDeliveryCityLabel(config, locale);

  const inquiryInput: ProductInquiryInput = {
    locale,
    modelTitle: fullModelTitle,
    sizeSummary: selectedSizeSummary,
    fabricSummary: selectedFabricSummary,
    ...(isBed ? { mattressSummary: activeMattress.name[locale] } : {}),
    deliverySummary: selectedCitySummary,
    totalMdl: pricing.unitTotalMdl,
    hasDistanceDelivery: pricing.hasDistanceDelivery,
  };
  const directWhatsAppHref = buildProductWhatsAppUrl(inquiryInput);
  const directTelegramHref = buildProductTelegramUrl(inquiryInput);

  const assemblyTypeNote =
    product.category === "sofas"
      ? cfg.assemblyTypeSofa
      : product.hasStorage
      ? cfg.assemblyTypeBedLift
      : cfg.assemblyTypeBedNoLift;

  const deliveryStepNumber = isBed ? 4 : 3;
  const summaryStepNumber = isBed ? 5 : 4;

  const handleSelectFabricTier = (tier: FabricTierId) => {
    setConfig((prev) => ({ ...prev, fabricTierId: tier }));
    if (tier === "base") {
      setSelectedTextureId(lastBaseTextureId);
    } else if (tier === "anticlaw") {
      setSelectedTextureId("anticlaw");
    }
  };

  const handleSelectBaseWeave = (weaveId: FabricTextureId) => {
    setLastBaseTextureId(weaveId);
    setSelectedTextureId(weaveId);
    setConfig((prev) => ({ ...prev, fabricTierId: "base" }));
  };

  const handleSelectBedSize = (bedSizeId: BedSizeOptionId) => {
    setConfig((prev) => ({
      ...prev,
      bedSizeId,
      ...(bedSizeId !== "custom" ? { customSizeNote: undefined } : {}),
    }));
  };

  const handleSelectMattress = (mattressId: MattressId) => {
    setConfig((prev) => ({ ...prev, mattressId }));
  };

  const handleSelectDeliveryCity = (deliveryCity: DeliveryCityId) => {
    setConfig((prev) => ({ ...prev, deliveryCity }));
  };

  const handleToggleCarryUp = (carryUpEnabled: boolean) => {
    setConfig((prev) => ({
      ...prev,
      carryUpEnabled,
      carryUpFloor: carryUpEnabled ? clampCarryFloor(prev.carryUpFloor) : 1,
    }));
  };

  const handleStepFloor = (delta: number) => {
    setConfig((prev) => ({
      ...prev,
      carryUpEnabled: true,
      carryUpFloor: clampCarryFloor(prev.carryUpFloor + delta),
    }));
  };

  const handleToggleAssembly = (assemblyEnabled: boolean) => {
    setConfig((prev) => ({ ...prev, assemblyEnabled }));
  };

  const handleAddToCart = () => {
    addItem(product, {
      textureId: selectedTextureId,
      colorId: selectedColorId,
      config,
      quantity: 1,
      openDrawer: true,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  const specRows = isBed
    ? [
        { label: t.product.specSleepingArea, value: sleepingValue },
        { label: t.product.specFrameDimensions, value: dimensionsValue },
        { label: t.product.specMechanism, value: product.mechanism[locale] },
        { label: t.product.specStorage, value: product.storageDescription[locale] },
        ...(headboardValue
          ? [{ label: t.product.specHeadboard, value: headboardValue }]
          : []),
      ]
    : [
        { label: t.product.specDimensions, value: dimensionsValue },
        { label: t.product.specSleepingArea, value: sleepingValue },
        { label: t.product.specMechanism, value: product.mechanism[locale] },
        { label: t.product.specStorage, value: product.storageDescription[locale] },
      ];

  const stickyBreakdownParts = [
    `${cfg.stickyBaseShort} ${formatPriceMdl(pricing.basePriceMdl)}`,
    ...(isBed && pricing.mattressPriceMdl > 0
      ? [`${cfg.summaryRowMattress} +${formatPriceMdl(pricing.mattressPriceMdl)}`]
      : []),
    ...(pricing.carryUpPriceMdl > 0
      ? [`${cfg.summaryRowCarryUp} +${formatPriceMdl(pricing.carryUpPriceMdl)}`]
      : []),
    ...(pricing.assemblyPriceMdl > 0
      ? [`${cfg.summaryRowAssembly} +${formatPriceMdl(pricing.assemblyPriceMdl)}`]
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

      {/* Main Sticky Media + Step-by-Step Configurator Showcase */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-9">
        {/* Left Sticky Column (no transform wrapper so position: sticky works cleanly) */}
        <div
          data-sticky-media-column
          className="min-w-0 space-y-4 lg:sticky lg:top-28 lg:col-span-7"
        >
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
                  onClick={() => goToIndex(lastPhotoIndex)}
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
                {hasVideo && (
                  <button
                    type="button"
                    data-indicator-key="video"
                    onClick={() => goToIndex(videoSlideIndex, false)}
                    className={`relative z-10 inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors duration-300 ${
                      mediaTab === "video"
                        ? "text-[#F7F5EE]"
                        : "text-[#5A574F] hover:text-[#0F0F0F]"
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{t.product.videoTab}</span>
                  </button>
                )}
              </div>

              {!isVideoSlide && (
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

            {/* Main 16:9 Stage (Photo Slides or Video Slide) */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="group relative aspect-video w-full overflow-hidden rounded-[16px] bg-[#EFECE4]"
            >
              {isVideoSlide ? (
                <div
                  key="video-slide"
                  className={`absolute inset-0 ${
                    direction >= 0 ? "crispol-slide-next" : "crispol-slide-prev"
                  }`}
                >
                  <YouTubeLazyPlayer
                    youtubeId={product.youtubeId}
                    posterSrc={product.renders[0]}
                    title={fullModelTitle}
                    playLabel={t.product.youtubePlayLabel}
                    hintLabel={t.product.youtubeLoadHint}
                    activated={videoActivated}
                    onActivate={() => setVideoActivated(true)}
                  />
                </div>
              ) : (
                <div
                  key={activeIndex}
                  className={`absolute inset-0 ${
                    direction >= 0 ? "crispol-slide-next" : "crispol-slide-prev"
                  }`}
                >
                  <Image
                    src={product.renders[safePhotoIndex]}
                    alt={`${fullModelTitle} · ${safePhotoIndex + 1}`}
                    fill
                    preload
                    fetchPriority="high"
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 680px"
                    onClick={() => setLightboxOpen(true)}
                    className="cursor-zoom-in object-cover"
                  />
                </div>
              )}

              {/* Invisible preloading of adjacent slides for 0ms navigation */}
              {totalRenders > 1 && !isVideoSlide && (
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

              {!(isVideoSlide && videoActivated) && (
                <span
                  data-gallery-counter
                  className="glass-pill-photo font-mono-tech pointer-events-none absolute right-3 bottom-3 z-10 rounded-full px-3 py-1 text-[11px] font-medium"
                >
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(totalSlides).padStart(2, "0")}
                </span>
              )}

              {totalSlides > 1 && !(isVideoSlide && videoActivated) && (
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

            {/* Thumbnail Strip (Photos + Video Last Card) */}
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

              {hasVideo && (
                <button
                  type="button"
                  data-gallery-video-thumb
                  onClick={() => goToIndex(videoSlideIndex, false)}
                  aria-label={t.product.youtubePlayLabel}
                  className={`group/vthumb relative aspect-video w-24 shrink-0 overflow-hidden rounded-[12px] border bg-[#141311] transition-all duration-300 sm:w-28 ${
                    isVideoSlide
                      ? "border-[#9A6344] opacity-100 ring-2 ring-[#9A6344]/40"
                      : "border-[#0F0F0F]/15 opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={product.renders[0]}
                    alt={`${product.name} ${t.product.videoThumbLabel}`}
                    fill
                    sizes="112px"
                    className="object-cover opacity-65 transition-transform duration-300 group-hover/vthumb:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/42 text-white">
                    <span className="glass-btn-white flex h-7 w-7 items-center justify-center rounded-full shadow-sm">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                    <span className="font-mono-tech text-[10px] font-medium tracking-wider uppercase">
                      {t.product.videoThumbLabel}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Quick Video Overview Action Below Gallery */}
            {hasVideo && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#0F0F0F]/8 pt-3">
                <button
                  type="button"
                  data-watch-video-btn
                  onClick={() => goToIndex(videoSlideIndex, true)}
                  className="glass-btn-light group/vbtn inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[13px] font-medium active:scale-[0.98]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9A6344] text-white transition-transform duration-300 group-hover/vbtn:scale-105">
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  </span>
                  <span>{t.product.watchVideoCta}</span>
                </button>

                <span className="font-mono-tech text-[11px] text-[#5A574F]">
                  YouTube · {product.name}
                </span>
              </div>
            )}
          </div>

          {/* Left Column Trust Badge & Quick Link to Reviews / Specs */}
          <div className="glass-card-light flex flex-wrap items-center justify-between gap-2.5 rounded-[18px] px-4 py-3">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#0F0F0F]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#9A6344]" />
              <span>{cfg.leftTrustBadge}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {verifiedReview && (
                <a
                  href="#verified-review"
                  className="glass-btn-light inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-[#0F0F0F]"
                >
                  <Star className="h-3.5 w-3.5 fill-[#9A6344] text-[#9A6344]" />
                  <span>{cfg.jumpToReview}</span>
                  <ArrowDown className="h-3 w-3 text-[#5A574F]" />
                </a>
              )}
              <a
                href="#model-specs"
                className="glass-btn-light inline-flex min-h-[34px] items-center gap-1 rounded-full px-3 text-[12px] font-medium text-[#5A574F] hover:text-[#0F0F0F]"
              >
                <span>{cfg.jumpToSpecs}</span>
                <ArrowDown className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Step-by-Step Apple / Memernity Configurator */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          {/* Model Header */}
          <div className="glass-card-light rounded-[20px] p-5 sm:p-6">
            <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
              Crispol · {categoryWord}
            </span>

            <h1 className="font-display mt-1.5 text-[32px] leading-[1.12] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[40px]">
              {fullModelTitle}
            </h1>

            <div className="mt-3.5 flex flex-wrap items-center gap-2.5 border-b border-[#0F0F0F]/10 pb-3.5">
              <span className="font-mono-tech text-[26px] font-semibold tracking-tight text-[#0F0F0F] sm:text-[30px]">
                {formatPriceMdl(product.priceMdl)}
              </span>
              <span className="rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-[11px] font-medium text-[#5A574F]">
                {cfg.basePriceFrom}
              </span>
              {verifiedReview && (
                <a
                  href="#verified-review"
                  data-header-review-anchor
                  className="glass-btn-light ml-auto inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-[#0F0F0F]"
                >
                  <Camera className="h-3.5 w-3.5 text-[#9A6344]" />
                  <span>
                    {isRo ? "Fotografii reale și recenzie" : "Реальные фото и отзыв"}
                  </span>
                  <ArrowDown className="h-3 w-3 text-[#5A574F]" />
                </a>
              )}
            </div>

            <p className="mt-2.5 text-[12.5px] font-medium text-[#5A574F]">
              {t.product.directPriceNote}
            </p>

            <p className="mt-3 text-[14.5px] leading-relaxed text-[#0F0F0F]/85">
              {product.description[locale]}
            </p>
          </div>

          {/* Sticky Live Mini-Total Bar */}
          <div className="sticky top-[74px] z-20 lg:top-[82px]">
            <div className="glass-light flex items-center justify-between gap-3 rounded-[18px] px-4 py-3 shadow-[0_12px_30px_rgba(15,15,15,0.08)]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[12px] font-medium text-[#5A574F]">
                    {cfg.stickyTotalLabel}:
                  </span>
                  <span
                    data-sticky-total
                    className="font-mono-tech text-[19px] font-semibold tracking-tight text-[#0F0F0F]"
                  >
                    {formatPriceMdl(pricing.unitTotalMdl)}
                  </span>
                  {pricing.hasDistanceDelivery && (
                    <span className="rounded-full bg-[#EFE3DA] px-2 py-0.5 text-[10.5px] font-medium text-[#9A6344]">
                      {cfg.plusKmDeliveryShort}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-[11.5px] text-[#5A574F]">
                  {stickyBreakdownParts.join(" • ")}
                </p>
              </div>

              <a
                href="#config-summary"
                className="glass-btn-dark inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full px-3.5 text-[12px] font-medium"
              >
                <span>{cfg.scrollToSummary}</span>
                <ArrowDown className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* STEP 1: Size (Beds) OR Dimensions & Mechanism (Sofas) */}
          <div className="glass-card-light space-y-3.5 rounded-[20px] p-5">
            <StepHeader
              stepNumber={1}
              stepPrefix={cfg.stepPrefix}
              title={isBed ? cfg.step1BedTitle : cfg.step1SofaTitle}
            />

            {isBed ? (
              <div className="space-y-2.5">
                <button
                  type="button"
                  data-bed-size="base"
                  onClick={() => handleSelectBedSize("base")}
                  className={optionTileClass(config.bedSizeId === "base")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <SelectionCheck active={config.bedSizeId === "base"} />
                      <div>
                        <span className="block text-[15px] font-medium text-[#0F0F0F]">
                          {baseBedLabel}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-[#5A574F]">
                          {cfg.bedSizeBaseSub} {dimensionsValue}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono-tech shrink-0 text-[13px] font-semibold text-[#0F0F0F]">
                      {cfg.bedSizeIncluded}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  data-bed-size="180x200"
                  onClick={() => handleSelectBedSize("180x200")}
                  className={optionTileClass(config.bedSizeId === "180x200")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <SelectionCheck active={config.bedSizeId === "180x200"} />
                      <div>
                        <span className="block text-[15px] font-medium text-[#0F0F0F]">
                          {cfg.bedSize180Title}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-[#5A574F]">
                          {cfg.bedSize180Sub}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EFE3DA] px-2.5 py-1 text-[11px] font-medium text-[#9A6344]">
                      {cfg.bedSize180Badge}
                    </span>
                  </div>
                </button>

                <div className={optionTileClass(config.bedSizeId === "custom")}>
                  <button
                    type="button"
                    data-bed-size="custom"
                    onClick={() => handleSelectBedSize("custom")}
                    className="flex w-full items-start justify-between gap-3 text-left"
                  >
                    <div className="flex items-start gap-2.5">
                      <SelectionCheck active={config.bedSizeId === "custom"} />
                      <div>
                        <span className="block text-[15px] font-medium text-[#0F0F0F]">
                          {isSingleBed
                            ? cfg.bedSizeCustomTitleSingle
                            : cfg.bedSizeCustomTitleDouble}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-[#5A574F]">
                          {cfg.bedSizeCustomSub}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EFECE4] px-2.5 py-1 text-[11px] font-medium text-[#5A574F]">
                      {cfg.bedSizeCustomBadge}
                    </span>
                  </button>

                  {config.bedSizeId === "custom" && (
                    <div className="mt-3 border-t border-[#0F0F0F]/10 pt-3">
                      <label className="mb-1.5 block text-[12px] font-medium text-[#5A574F]">
                        {cfg.bedSizeCustomInputLabel}
                      </label>
                      <input
                        type="text"
                        data-custom-size-input
                        value={config.customSizeNote ?? ""}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            customSizeNote: e.target.value,
                          }))
                        }
                        placeholder={cfg.bedSizeCustomInputPlaceholder}
                        className="min-h-[40px] w-full rounded-[12px] border border-[#0F0F0F]/18 bg-[#F7F5EE] px-3 text-[13.5px] text-[#0F0F0F] outline-none placeholder:text-[#5A574F]/60 focus:border-[#0F0F0F]"
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-[14px] border border-[#0F0F0F]/10 bg-white/65 px-3.5 py-2.5">
                  <dt className="font-mono-tech text-[10.5px] tracking-wider text-[#5A574F] uppercase">
                    {t.product.specDimensions}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-[#0F0F0F]">
                    {dimensionsValue}
                  </dd>
                </div>
                <div className="rounded-[14px] border border-[#0F0F0F]/10 bg-white/65 px-3.5 py-2.5">
                  <dt className="font-mono-tech text-[10.5px] tracking-wider text-[#5A574F] uppercase">
                    {t.product.specSleepingArea}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-[#0F0F0F]">
                    {sleepingValue}
                  </dd>
                </div>
                <div className="rounded-[14px] border border-[#0F0F0F]/10 bg-white/65 px-3.5 py-2.5">
                  <dt className="font-mono-tech text-[10.5px] tracking-wider text-[#5A574F] uppercase">
                    {t.product.specMechanism}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-[#0F0F0F]">
                    {product.mechanism[locale]}
                  </dd>
                </div>
                <div className="rounded-[14px] border border-[#0F0F0F]/10 bg-white/65 px-3.5 py-2.5">
                  <dt className="font-mono-tech text-[10.5px] tracking-wider text-[#5A574F] uppercase">
                    {t.product.specStorage}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-[#0F0F0F]">
                    {product.storageDescription[locale]}
                  </dd>
                </div>
              </dl>
            )}
          </div>

          {/* STEP 2: Fabric Category + 10 Base Shades */}
          <div className="glass-card-light space-y-4 rounded-[20px] p-5">
            <StepHeader
              stepNumber={2}
              stepPrefix={cfg.stepPrefix}
              title={cfg.step2Title}
            />

            {/* 3 Fabric Tier Cards */}
            <div className="space-y-2.5">
              {/* Base Fabrics Card */}
              <div className={optionTileClass(config.fabricTierId === "base")}>
                <button
                  type="button"
                  data-fabric-tier="base"
                  onClick={() => handleSelectFabricTier("base")}
                  className="flex w-full items-start justify-between gap-3 text-left"
                >
                  <div className="flex items-start gap-2.5">
                    <SelectionCheck active={config.fabricTierId === "base"} />
                    <div>
                      <span className="block text-[14.5px] font-medium text-[#0F0F0F]">
                        {cfg.tierBaseTitle}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-[#5A574F]">
                        {cfg.tierBaseSub}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#EFECE4] px-2.5 py-1 text-[11px] font-medium text-[#0F0F0F]">
                    {cfg.tierBaseBadge}
                  </span>
                </button>

                {config.fabricTierId === "base" && (
                  <div className="mt-3 border-t border-[#0F0F0F]/10 pt-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-[#5A574F]">
                        {cfg.weaveSelectLabel}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#9A6344]">
                        {activeTexture.specBadge}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {BASE_FABRIC_TEXTURE_IDS.map((texId) => {
                        const tex =
                          FABRIC_TEXTURES.find((item) => item.id === texId) ??
                          FABRIC_TEXTURES[0];
                        const active = selectedTextureId === texId;
                        return (
                          <button
                            key={texId}
                            type="button"
                            data-base-weave={texId}
                            onClick={() => handleSelectBaseWeave(texId)}
                            className={`min-h-[38px] rounded-full px-2.5 text-[12.5px] font-medium transition-all active:scale-95 ${
                              active ? "glass-btn-dark" : "glass-btn-light"
                            }`}
                          >
                            {tex.shortName[locale]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Anti-Claw Card */}
              <button
                type="button"
                data-fabric-tier="anticlaw"
                onClick={() => handleSelectFabricTier("anticlaw")}
                className={optionTileClass(config.fabricTierId === "anticlaw")}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <SelectionCheck active={config.fabricTierId === "anticlaw"} />
                    <div>
                      <span className="block text-[14.5px] font-medium text-[#0F0F0F]">
                        {cfg.tierAnticlawTitle}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-[#5A574F]">
                        {cfg.tierAnticlawSub}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#EFE3DA] px-2.5 py-1 text-[11px] font-medium text-[#9A6344]">
                    {cfg.tierAnticlawBadge}
                  </span>
                </div>
              </button>

              {/* Waterproof Card */}
              <button
                type="button"
                data-fabric-tier="waterproof"
                onClick={() => handleSelectFabricTier("waterproof")}
                className={optionTileClass(config.fabricTierId === "waterproof")}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <SelectionCheck active={config.fabricTierId === "waterproof"} />
                    <div>
                      <span className="block text-[14.5px] font-medium text-[#0F0F0F]">
                        {cfg.tierWaterproofTitle}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-[#5A574F]">
                        {cfg.tierWaterproofSub}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono-tech shrink-0 rounded-full bg-[#0F0F0F] px-2.5 py-1 text-[11px] font-medium text-[#F7F5EE]">
                    {cfg.tierWaterproofBadge}
                  </span>
                </div>
              </button>
            </div>

            {/* 16 Base Shades + Selected Color Name */}
            <div className="border-t border-[#0F0F0F]/10 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#5A574F]">
                  {cfg.shadeSelectLabel}
                </span>
                <span
                  data-selected-color={selectedColorId}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F0F0F]/12 bg-white/80 px-3 py-1 text-[14px] font-semibold text-[#0F0F0F]"
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-[#0F0F0F]/25"
                    style={{ backgroundColor: activeColor.hex }}
                  />
                  <span>{activeColor.name[locale]}</span>
                </span>
              </div>

              <div ref={colorListRef} className="relative mt-3 flex flex-wrap gap-2.5">
                <span
                  ref={colorRingRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 rounded-full border-2 border-[#0F0F0F] ring-2 ring-[#0F0F0F]/15 opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                {FABRIC_COLORS.map((col) => {
                  const active = col.id === selectedColorId;
                  const lightDot = isLightFabricColor(col.id);
                  return (
                    <button
                      key={col.id}
                      type="button"
                      data-indicator-key={col.id}
                      onClick={() => setSelectedColorId(col.id)}
                      aria-label={col.name[locale]}
                      title={col.name[locale]}
                      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#0F0F0F]/25 transition-transform hover:scale-105"
                      style={{ backgroundColor: col.hex }}
                    >
                      {active && (
                        <Check
                          className={`relative z-10 h-4 w-4 ${
                            lightDot ? "text-[#0F0F0F]" : "text-white"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 flex items-start gap-2.5 rounded-[14px] border border-[#0F0F0F]/10 bg-white/65 px-3.5 py-2.5 text-[12.5px] leading-snug text-[#5A574F]">
                <Camera className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6344]" />
                <span>{cfg.daylightPhotoHint}</span>
              </div>
            </div>
          </div>

          {/* STEP 3 (BEDS ONLY): Mattress Bundle Choice */}
          {isBed && (
            <div className="glass-card-light space-y-3.5 rounded-[20px] p-5">
              <StepHeader
                stepNumber={3}
                stepPrefix={cfg.stepPrefix}
                title={cfg.step3MattressTitle}
                badge={cfg.step3MattressBadge}
              />

              <div className="space-y-2.5">
                {MATTRESS_OPTIONS.map((opt) => {
                  const active = config.mattressId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-mattress={opt.id}
                      onClick={() => handleSelectMattress(opt.id)}
                      className={optionTileClass(active)}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-start gap-2.5">
                          <SelectionCheck active={active} />
                          <div className="min-w-0">
                            <span className="block text-[15px] font-medium text-[#0F0F0F]">
                              {opt.name[locale]}
                            </span>
                            <span className="mt-0.5 block text-[12px] leading-snug text-[#5A574F]">
                              {opt.subtitle[locale]}
                            </span>
                            {opt.savingsBadge && (
                              <span className="mt-1.5 inline-flex items-center rounded-full bg-[#EFE3DA] px-2.5 py-0.5 text-[11px] font-medium text-[#9A6344]">
                                {opt.savingsBadge[locale]}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="font-mono-tech block text-[14.5px] font-semibold text-[#0F0F0F]">
                            {opt.bundlePriceMdl === 0
                              ? "0 MDL"
                              : `+${formatPriceMdl(opt.bundlePriceMdl)}`}
                          </span>
                          {opt.standalonePriceMdl > 0 && (
                            <span className="font-mono-tech mt-0.5 block text-[11.5px] text-[#5A574F]/80 line-through">
                              {cfg.standaloneLabel} {formatPriceMdl(opt.standalonePriceMdl)}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4 (BEDS) / STEP 3 (SOFAS): Delivery, Carry-Up & Assembly */}
          <div className="glass-card-light space-y-4 rounded-[20px] p-5">
            <StepHeader
              stepNumber={deliveryStepNumber}
              stepPrefix={cfg.stepPrefix}
              title={cfg.stepDeliveryTitle}
            />

            {/* Delivery City */}
            <div className="space-y-2">
              <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#0F0F0F]">
                <Truck className="h-4 w-4 text-[#9A6344]" />
                <span>{cfg.deliveryCityLabel}</span>
              </span>

              <div className="space-y-2">
                <button
                  type="button"
                  data-delivery-city="chisinau"
                  onClick={() => handleSelectDeliveryCity("chisinau")}
                  className={optionTileClass(config.deliveryCity === "chisinau")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <SelectionCheck active={config.deliveryCity === "chisinau"} />
                      <div>
                        <span className="block text-[14.5px] font-medium text-[#0F0F0F]">
                          {cfg.cityChisinau}
                        </span>
                        <span className="mt-0.5 block text-[12px] text-[#5A574F]">
                          {cfg.cityChisinauSub}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EFECE4] px-2.5 py-1 text-[11px] font-semibold text-[#0F0F0F]">
                      {cfg.cityChisinauBadge}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  data-delivery-city="balti"
                  onClick={() => handleSelectDeliveryCity("balti")}
                  className={optionTileClass(config.deliveryCity === "balti")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <SelectionCheck active={config.deliveryCity === "balti"} />
                      <div>
                        <span className="block text-[14.5px] font-medium text-[#0F0F0F]">
                          {cfg.cityBalti}
                        </span>
                        <span className="mt-0.5 block text-[12px] text-[#5A574F]">
                          {cfg.cityBaltiSub}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EFECE4] px-2.5 py-1 text-[11px] font-semibold text-[#0F0F0F]">
                      {cfg.cityBaltiBadge}
                    </span>
                  </div>
                </button>

                <div className={optionTileClass(config.deliveryCity === "other")}>
                  <button
                    type="button"
                    data-delivery-city="other"
                    onClick={() => handleSelectDeliveryCity("other")}
                    className="flex w-full items-start justify-between gap-3 text-left"
                  >
                    <div className="flex items-start gap-2.5">
                      <SelectionCheck active={config.deliveryCity === "other"} />
                      <div>
                        <span className="block text-[14.5px] font-medium text-[#0F0F0F]">
                          {cfg.cityOther}
                        </span>
                        <span className="mt-0.5 block text-[12px] text-[#5A574F]">
                          {cfg.cityOtherSub}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono-tech shrink-0 rounded-full bg-[#EFE3DA] px-2.5 py-1 text-[11px] font-medium text-[#9A6344]">
                      {cfg.cityOtherBadge}
                    </span>
                  </button>

                  {config.deliveryCity === "other" && (
                    <div className="mt-3 border-t border-[#0F0F0F]/10 pt-3">
                      <label className="mb-1.5 block text-[12px] font-medium text-[#5A574F]">
                        {cfg.cityOtherInputLabel}
                      </label>
                      <input
                        type="text"
                        data-delivery-city-input
                        value={config.deliveryCityName ?? ""}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            deliveryCityName: e.target.value,
                          }))
                        }
                        placeholder={cfg.cityOtherInputPlaceholder}
                        className="min-h-[40px] w-full rounded-[12px] border border-[#0F0F0F]/18 bg-[#F7F5EE] px-3 text-[13.5px] text-[#0F0F0F] outline-none placeholder:text-[#5A574F]/60 focus:border-[#0F0F0F]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Carry-Up Toggle + Floor Stepper */}
            <div className="space-y-2.5 border-t border-[#0F0F0F]/10 pt-4">
              <span className="block text-[13px] font-medium text-[#0F0F0F]">
                {cfg.carryUpLabel}
              </span>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  data-carry-up="off"
                  onClick={() => handleToggleCarryUp(false)}
                  className={optionTileClass(!config.carryUpEnabled)}
                >
                  <div className="flex items-start gap-2">
                    <SelectionCheck active={!config.carryUpEnabled} />
                    <div className="min-w-0">
                      <span className="block text-[13.5px] font-medium text-[#0F0F0F]">
                        {cfg.carryUpOffTitle}
                      </span>
                      <span className="font-mono-tech mt-0.5 block text-[12px] text-[#5A574F]">
                        {cfg.carryUpOffBadge}
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  data-carry-up="on"
                  onClick={() => handleToggleCarryUp(true)}
                  className={optionTileClass(config.carryUpEnabled)}
                >
                  <div className="flex items-start gap-2">
                    <SelectionCheck active={config.carryUpEnabled} />
                    <div className="min-w-0">
                      <span className="block text-[13.5px] font-medium text-[#0F0F0F]">
                        {cfg.carryUpOnTitle}
                      </span>
                      <span className="font-mono-tech mt-0.5 block text-[12px] font-medium text-[#9A6344]">
                        {cfg.carryUpOnBadge}
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {config.carryUpEnabled && (
                <div className="rounded-[16px] border border-[#0F0F0F]/14 bg-white/80 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="block text-[13px] font-medium text-[#0F0F0F]">
                        {cfg.floorLabel}:{" "}
                        <span data-floor-value className="font-mono-tech font-semibold">
                          {config.carryUpFloor}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-[11.5px] text-[#5A574F]">
                        {cfg.floorRuleNote}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] p-1">
                        <button
                          type="button"
                          data-floor-dec
                          aria-label="-"
                          disabled={config.carryUpFloor <= MIN_CARRY_FLOOR}
                          onClick={() => handleStepFloor(-1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#0F0F0F] transition-colors hover:bg-white disabled:opacity-35"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono-tech min-w-8 text-center text-[14px] font-semibold text-[#0F0F0F]">
                          {config.carryUpFloor}
                        </span>
                        <button
                          type="button"
                          data-floor-inc
                          aria-label="+"
                          disabled={config.carryUpFloor >= MAX_CARRY_FLOOR}
                          onClick={() => handleStepFloor(1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#0F0F0F] transition-colors hover:bg-white disabled:opacity-35"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span
                        data-carry-up-price
                        className="font-mono-tech text-[14px] font-semibold text-[#0F0F0F]"
                      >
                        +{formatPriceMdl(pricing.carryUpPriceMdl)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Assembly Toggle */}
            <div className="space-y-2.5 border-t border-[#0F0F0F]/10 pt-4">
              <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#0F0F0F]">
                <Wrench className="h-3.5 w-3.5 text-[#9A6344]" />
                <span>{cfg.assemblyLabel}</span>
              </span>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  data-assembly="off"
                  onClick={() => handleToggleAssembly(false)}
                  className={optionTileClass(!config.assemblyEnabled)}
                >
                  <div className="flex items-start gap-2">
                    <SelectionCheck active={!config.assemblyEnabled} />
                    <div className="min-w-0">
                      <span className="block text-[13.5px] font-medium text-[#0F0F0F]">
                        {cfg.assemblyOffTitle}
                      </span>
                      <span className="font-mono-tech mt-0.5 block text-[12px] text-[#5A574F]">
                        {cfg.assemblyOffBadge}
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  data-assembly="on"
                  onClick={() => handleToggleAssembly(true)}
                  className={optionTileClass(config.assemblyEnabled)}
                >
                  <div className="flex items-start gap-2">
                    <SelectionCheck active={config.assemblyEnabled} />
                    <div className="min-w-0">
                      <span className="block text-[13.5px] font-medium text-[#0F0F0F]">
                        {cfg.assemblyOnTitle}
                      </span>
                      <span className="font-mono-tech mt-0.5 block text-[12px] font-semibold text-[#0F0F0F]">
                        +{formatPriceMdl(pricing.assemblyUnitPriceMdl)}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[#5A574F]">
                        {assemblyTypeNote}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* STEP 5 (BEDS) / STEP 4 (SOFAS): Memernity Final Build Card */}
          <div
            id="config-summary"
            className="glass-card-light scroll-mt-28 rounded-[22px] border border-[#0F0F0F]/14 p-5 shadow-[0_14px_38px_rgba(15,15,15,0.08)] sm:p-6"
          >
            <StepHeader
              stepNumber={summaryStepNumber}
              stepPrefix={cfg.stepPrefix}
              title={cfg.stepSummaryTitle}
            />

            <div className="mt-4 space-y-2.5 border-b border-[#0F0F0F]/10 pb-4 text-[13.5px]">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5A574F]">
                  {cfg.summaryRowBase}: {fullModelTitle}
                </span>
                <span className="font-mono-tech shrink-0 font-medium text-[#0F0F0F]">
                  {formatPriceMdl(pricing.basePriceMdl)}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5A574F]">
                  {cfg.summaryRowSize}: {selectedSizeSummary}
                </span>
                <span className="font-mono-tech shrink-0 text-[12.5px] text-[#5A574F]">
                  {isBed && config.bedSizeId === "180x200"
                    ? cfg.bedSizeCustomBadge
                    : isBed && config.bedSizeId === "custom"
                    ? cfg.bedSizeCustomBadge
                    : cfg.bedSizeIncluded}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5A574F]">
                  {cfg.summaryRowFabric}: {selectedFabricSummary}
                </span>
                <span className="font-mono-tech shrink-0 text-[12.5px] text-[#5A574F]">
                  {config.fabricTierId === "base"
                    ? cfg.tierBaseBadge
                    : config.fabricTierId === "waterproof"
                    ? cfg.tierWaterproofBadge
                    : cfg.tierAnticlawBadge}
                </span>
              </div>

              {isBed && (
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[#5A574F]">
                    {cfg.summaryRowMattress}: {activeMattress.name[locale]}
                  </span>
                  <span className="font-mono-tech shrink-0 font-medium text-[#0F0F0F]">
                    {pricing.mattressPriceMdl === 0
                      ? "0 MDL"
                      : `+${formatPriceMdl(pricing.mattressPriceMdl)}`}
                  </span>
                </div>
              )}

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5A574F]">
                  {cfg.summaryRowDelivery}: {selectedCitySummary}
                </span>
                <span className="font-mono-tech shrink-0 text-[12.5px] font-medium text-[#0F0F0F]">
                  {pricing.hasDistanceDelivery
                    ? cfg.deliveryDistanceNote
                    : cfg.cityChisinauBadge}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5A574F]">
                  {cfg.summaryRowCarryUp}:{" "}
                  {config.carryUpEnabled
                    ? `${config.carryUpFloor} ${t.cart.floorShort} (${CARRY_UP_PRICE_PER_FLOOR_MDL} MDL/${t.cart.floorShort})`
                    : cfg.carryUpOffTitle}
                </span>
                <span className="font-mono-tech shrink-0 font-medium text-[#0F0F0F]">
                  {pricing.carryUpPriceMdl === 0
                    ? "0 MDL"
                    : `+${formatPriceMdl(pricing.carryUpPriceMdl)}`}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5A574F]">
                  {cfg.summaryRowAssembly}:{" "}
                  {config.assemblyEnabled ? cfg.assemblyOnTitle : cfg.assemblyOffTitle}
                </span>
                <span className="font-mono-tech shrink-0 font-medium text-[#0F0F0F]">
                  {pricing.assemblyPriceMdl === 0
                    ? "0 MDL"
                    : `+${formatPriceMdl(pricing.assemblyPriceMdl)}`}
                </span>
              </div>
            </div>

            {/* Grand Total */}
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[15px] font-medium text-[#0F0F0F]">
                {cfg.totalRowLabel}
              </span>
              <div className="text-right">
                <span
                  data-config-total
                  className="font-mono-tech text-[28px] font-semibold tracking-tight text-[#0F0F0F]"
                >
                  {formatPriceMdl(pricing.unitTotalMdl)}
                </span>
                {pricing.hasDistanceDelivery && (
                  <span className="block text-[12px] font-medium text-[#9A6344]">
                    {cfg.plusKmDeliveryShort}
                  </span>
                )}
              </div>
            </div>

            {pricing.hasQuoteOptions && (
              <p className="mt-2.5 text-[12px] leading-snug text-[#9A6344]">
                {cfg.quoteNote}
              </p>
            )}

            {/* Honest Stock & Prepayment Rules */}
            <div className="mt-4 space-y-1.5 rounded-[14px] border border-[#0F0F0F]/10 bg-[#F7F5EE]/90 px-3.5 py-3 text-[12.5px] leading-snug text-[#5A574F]">
              <p>• {cfg.availabilityInStock}</p>
              <p>• {cfg.availabilityOrder}</p>
            </div>

            {/* Primary Actions */}
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                data-add-config-to-cart
                onClick={handleAddToCart}
                className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-transform duration-200 hover:-translate-y-px active:scale-[0.985] ${
                  addedFeedback ? "glass-btn-accent" : "glass-btn-dark"
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{cfg.quickAddedConfig}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>{cfg.addConfigToCart}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                data-quick-book-config
                onClick={() =>
                  openQuickBook(product, selectedTextureId, selectedColorId, config)
                }
                className="glass-btn-light inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 text-[14.5px] font-medium transition-transform duration-200 hover:-translate-y-px active:scale-[0.985]"
              >
                <Sparkles className="h-4 w-4 text-[#9A6344]" />
                <span>{cfg.quickBookConfig}</span>
              </button>
            </div>

            {/* Direct Channel Strip (WhatsApp #1 Priority) */}
            <div className="mt-4 border-t border-[#0F0F0F]/10 pt-3.5">
              <span className="font-mono-tech block text-[11px] tracking-wider text-[#5A574F] uppercase">
                {isRo
                  ? "Scrie direct pentru această configurație"
                  : "Написать напрямую по этой сборке"}
              </span>
              <div
                data-direct-messengers
                className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#0F0F0F] px-3 text-[12.5px] font-medium text-[#F7F5EE] transition-colors hover:bg-[#9A6344]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={directTelegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-light inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium"
                >
                  <Send className="h-3.5 w-3.5 shrink-0 text-[#9A6344]" />
                  <span>Telegram</span>
                </a>
                <a
                  href={BRAND.viberUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-light inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#9A6344]" />
                  <span>Viber</span>
                </a>
                <a
                  href={BRAND.telHref}
                  className="glass-btn-light inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#9A6344]" />
                  <span>{t.contactMethods.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Model Highlights Below Configurator */}
      <section
        id="model-specs"
        className="cv-section mt-12 scroll-mt-28 grid gap-6 lg:grid-cols-12"
      >
        <Reveal y={18} className="lg:col-span-6">
          <div className="glass-card-light h-full rounded-[20px] p-5 sm:p-6">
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
              <span>
                {isBed ? t.product.customSizeBadgeBed : t.product.customSizeBadgeSofa}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal y={18} delay={0.05} className="lg:col-span-6">
          <div className="glass-card-light h-full rounded-[20px] p-5 sm:p-6">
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
      </section>

      {/* Real-Life Client Photos & Verified Review Section */}
      {verifiedReview && (() => {
        const revPhotos = verifiedReview.realPhotos;
        const safeRevIdx = Math.min(reviewPhotoIdx, revPhotos.length - 1);
        const isRevCrossLang = verifiedReview.originalLang !== locale;
        const revQuote =
          isRevCrossLang && reviewTranslated
            ? verifiedReview.translatedText
            : verifiedReview.originalText;

        return (
          <section
            id="verified-review"
            aria-labelledby="verified-review-heading"
            className="cv-section mt-14 scroll-mt-28 border-t border-[#0F0F0F]/10 pt-10"
          >
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono-tech text-[11.5px] tracking-[0.08em] text-[#9A6344] uppercase">
                  {isRo
                    ? "Fotografii reale fără retuș"
                    : "Реальные фото без ретуши"}
                </span>
                <h2
                  id="verified-review-heading"
                  className="font-display mt-1.5 text-[26px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[34px]"
                >
                  {isRo
                    ? "Cum arată acest model în realitate"
                    : "Как эта модель выглядит вживую"}
                </h2>
              </div>

              <Link
                href={localizePath("/reviews", locale)}
                data-all-reviews-link
                className="glass-btn-light group inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-full px-4 text-[13.5px] font-medium text-[#0F0F0F] sm:self-auto"
              >
                <span>
                  {isRo ? "Vezi toate recenziile" : "Смотреть все отзывы"}
                </span>
                <ArrowRight className="h-4 w-4 text-[#9A6344] transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="glass-card-light grid gap-6 rounded-[24px] p-4 sm:p-6 md:grid-cols-12 md:items-center">
              {/* Interactive Multi-Angle Real Photo Mini-Gallery */}
              <div className="md:col-span-5">
                <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#EFECE4]">
                  <Image
                    src={revPhotos[safeRevIdx]}
                    alt={`${fullModelTitle} · ${verifiedReview.city[locale]} · ${safeRevIdx + 1}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 440px"
                    onClick={() => setReviewLightboxOpen(true)}
                    className="cursor-zoom-in object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />

                  <span className="glass-pill-photo font-mono-tech pointer-events-none absolute right-2.5 bottom-2.5 rounded-full px-2.5 py-0.5 text-[11px]">
                    {safeRevIdx + 1} / {revPhotos.length}
                  </span>

                  <button
                    type="button"
                    aria-label={t.product.fullscreen}
                    onClick={() => setReviewLightboxOpen(true)}
                    className="glass-pill-photo absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-105"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </button>

                  {revPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        data-live-review-prev
                        aria-label={t.product.prevPhoto}
                        onClick={() =>
                          setReviewPhotoIdx(
                            (prev) => (prev - 1 + revPhotos.length) % revPhotos.length
                          )
                        }
                        className="glass-light absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#0F0F0F] transition-transform hover:scale-105"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        data-live-review-next
                        aria-label={t.product.nextPhoto}
                        onClick={() =>
                          setReviewPhotoIdx((prev) => (prev + 1) % revPhotos.length)
                        }
                        className="glass-light absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#0F0F0F] transition-transform hover:scale-105"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {revPhotos.length > 1 && (
                  <div className="mt-2.5 flex gap-2">
                    {revPhotos.map((src, idx) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setReviewPhotoIdx(idx)}
                        className={`relative aspect-[4/3] w-20 overflow-hidden rounded-[10px] border transition-all ${
                          idx === safeRevIdx
                            ? "border-[#9A6344] opacity-100 ring-2 ring-[#9A6344]/35"
                            : "border-[#0F0F0F]/12 opacity-65 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={src}
                          alt={`${product.name} ${idx + 1}`}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Client Quote, Metadata & Translate Toggle */}
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {verifiedReview.avatarUrl ? (
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#0F0F0F]/12 bg-[#EFECE4]">
                        <Image
                          src={verifiedReview.avatarUrl}
                          alt={verifiedReview.authorName}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        style={{ backgroundColor: verifiedReview.avatarBg }}
                        className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[15px] font-medium text-white"
                      >
                        {verifiedReview.initials}
                      </div>
                    )}
                    <div>
                      <p className="font-display text-[18px] font-medium text-[#0F0F0F]">
                        {verifiedReview.authorName}
                      </p>
                      <p className="flex items-center gap-1 text-[13px] text-[#5A574F]">
                        <MapPin className="h-3.5 w-3.5 text-[#9A6344]" />
                        <span>
                          {verifiedReview.city[locale]} ·{" "}
                          {verifiedReview.dateLabel[locale]}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex items-center gap-1 text-[#9A6344]"
                      aria-label={`${verifiedReview.rating} / 5`}
                    >
                      {Array.from({ length: verifiedReview.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    {isRevCrossLang && (
                      <button
                        type="button"
                        onClick={() => setReviewTranslated((v) => !v)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#9A6344]/35 bg-[#9A6344]/10 px-2.5 py-1 text-[11.5px] font-medium text-[#7D4B30] transition-colors hover:border-[#9A6344] hover:bg-[#9A6344]/18"
                      >
                        <Languages className="h-3.5 w-3.5" />
                        <span>
                          {isRo
                            ? reviewTranslated
                              ? "Original (RU)"
                              : "Tradu RO"
                            : reviewTranslated
                            ? "Оригинал (RO)"
                            : "Перевести"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                <blockquote className="mt-4 text-[16px] leading-relaxed text-[#0F0F0F]/90 sm:text-[17px]">
                  “{revQuote}”
                </blockquote>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={localizePath("/reviews", locale)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#9A6344] hover:underline"
                  >
                    <span>
                      {isRo
                        ? "Vezi toate cele 21 recenzii reale"
                        : "Смотреть все отзывы и реальные фото"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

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

      {/* Deferred Fullscreen Lightbox (Model Renders) */}
      {lightboxActivated && (
        <LightboxModal
          isOpen={lightboxOpen}
          images={product.renders}
          activeIndex={safePhotoIndex}
          title={fullModelTitle}
          closeLabel={t.product.closeLightbox}
          prevLabel={t.product.prevPhoto}
          nextLabel={t.product.nextPhoto}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={(idx) => goToIndex(idx)}
        />
      )}

      {/* Deferred Fullscreen Lightbox (Real Client Review Photos) */}
      {reviewLightboxActivated && verifiedReview && (
        <LightboxModal
          isOpen={reviewLightboxOpen}
          images={verifiedReview.realPhotos}
          activeIndex={Math.min(
            reviewPhotoIdx,
            verifiedReview.realPhotos.length - 1
          )}
          title={`${fullModelTitle} · ${verifiedReview.city[locale]}`}
          closeLabel={t.product.closeLightbox}
          prevLabel={t.product.prevPhoto}
          nextLabel={t.product.nextPhoto}
          onClose={() => setReviewLightboxOpen(false)}
          onChangeIndex={(idx) => setReviewPhotoIdx(idx)}
        />
      )}
    </div>
  );
}
