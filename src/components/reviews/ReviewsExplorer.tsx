"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Languages,
  MapPin,
  MessageCircle,
  Search,
  Send,
  Star,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import type { ClientReview } from "@/data/reviews";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, getCategoryLabel, localizePath } from "@/lib/format";
import type { Locale, ProductCategory, TestimonialProductMeta } from "@/types/catalog";

const LightboxModal = dynamic(
  () => import("@/components/product/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

interface ReviewsExplorerProps {
  locale: Locale;
  reviews: ClientReview[];
  productMetaBySlug: Record<string, TestimonialProductMeta>;
}

type CategoryFilter = "all" | ProductCategory;

export function ReviewsExplorer({
  locale,
  reviews,
  productMetaBySlug,
}: ReviewsExplorerProps) {
  const isRo = locale === "ro";
  const t = UI_COPY[locale];

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [photoIndexes, setPhotoIndexes] = useState<Record<string, number>>({});
  const [translatedIds, setTranslatedIds] = useState<Record<string, boolean>>({});
  const [lightboxState, setLightboxState] = useState<{
    images: string[];
    activeIndex: number;
    title: string;
  } | null>(null);
  const [lightboxActivated, setLightboxActivated] = useState(false);

  if (lightboxState && !lightboxActivated) {
    setLightboxActivated(true);
  }

  const sofaCount = useMemo(
    () =>
      reviews.filter((r) => productMetaBySlug[r.productSlug]?.category === "sofas")
        .length,
    [reviews, productMetaBySlug]
  );

  const bedCount = useMemo(
    () =>
      reviews.filter((r) => productMetaBySlug[r.productSlug]?.category === "beds")
        .length,
    [reviews, productMetaBySlug]
  );

  const totalRealPhotos = useMemo(
    () => reviews.reduce((sum, item) => sum + item.realPhotos.length, 0),
    [reviews]
  );

  const modelOptions = useMemo(() => {
    return reviews
      .filter((r) => {
        if (categoryFilter === "all") return true;
        return productMetaBySlug[r.productSlug]?.category === categoryFilter;
      })
      .map((r) => ({
        slug: r.productSlug,
        name: productMetaBySlug[r.productSlug]?.name ?? r.productSlug,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [reviews, categoryFilter, productMetaBySlug]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((item) => {
      const meta = productMetaBySlug[item.productSlug];
      if (categoryFilter !== "all" && meta?.category !== categoryFilter) {
        return false;
      }
      if (selectedSlug !== "all" && item.productSlug !== selectedSlug) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.authorName,
        item.city.ru,
        item.city.ro,
        item.originalText,
        item.translatedText,
        item.productSlug,
        meta?.name ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [reviews, categoryFilter, selectedSlug, searchQuery, productMetaBySlug]);

  const stepPhoto = (reviewId: string, count: number, delta: number) => {
    setPhotoIndexes((prev) => {
      const current = prev[reviewId] ?? 0;
      const next = (current + delta + count) % count;
      return { ...prev, [reviewId]: next };
    });
  };

  const toggleTranslation = (reviewId: string) => {
    setTranslatedIds((prev) => ({ ...prev, [reviewId]: !prev[reviewId] }));
  };

  const resetFilters = () => {
    setCategoryFilter("all");
    setSelectedSlug("all");
    setSearchQuery("");
  };

  const hasActiveFilter =
    categoryFilter !== "all" || selectedSlug !== "all" || searchQuery.trim() !== "";

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-26 pb-16 sm:px-6 sm:pt-34">
      {/* Header */}
      <header className="border-b border-[#0F0F0F]/10 pb-8">
        <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
          {isRo
            ? "Crispol • Portofoliu și recenzii"
            : "Crispol • Выполненные заказы"}
        </span>

        <h1 className="font-display mt-2 text-[34px] leading-[1.12] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[48px]">
          {isRo
            ? "Fotografii reale și recenzii ale clienților"
            : "Реальные фото и отзывы клиентов"}
        </h1>

        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#5A574F] sm:text-[18px]">
          {isRo
            ? "Arătăm canapelele și paturile reale fără retuș, ca să vedeți cum arată mobilierul în realitate."
            : "Показываем готовые диваны и кровати без ретуши, чтобы вы видели, как мебель выглядит вживую."}
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5 text-[12.5px] font-medium text-[#0F0F0F]">
          <span className="glass-light rounded-full px-3.5 py-1.5">
            {isRo
              ? `${reviews.length} comenzi cu poze reale`
              : `${reviews.length} ${
                  reviews.length % 10 === 1 && reviews.length % 100 !== 11
                    ? "отзыв"
                    : reviews.length % 10 >= 2 &&
                      reviews.length % 10 <= 4 &&
                      (reviews.length % 100 < 10 || reviews.length % 100 >= 20)
                    ? "отзыва"
                    : "отзывов"
                } с реальными фото`}
          </span>
          <span className="glass-light rounded-full px-3.5 py-1.5">
            {isRo
              ? `${totalRealPhotos} fotografii din atelier și livrări`
              : `${totalRealPhotos} реальных фото без ретуши`}
          </span>
          <span className="glass-light rounded-full px-3.5 py-1.5">
            {isRo
              ? "Chișinău · Bălți · Moldova"
              : "Кишинёв · Бельцы · Молдова"}
          </span>
        </div>
      </header>

      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              {
                id: "all" as const,
                label: isRo
                  ? `Toate (${reviews.length})`
                  : `Все (${reviews.length})`,
              },
              {
                id: "sofas" as const,
                label: isRo
                  ? `Canapele (${sofaCount})`
                  : `Диваны (${sofaCount})`,
              },
              {
                id: "beds" as const,
                label: isRo
                  ? `Paturi (${bedCount})`
                  : `Кровати (${bedCount})`,
              },
            ] as const
          ).map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-reviews-filter={tab.id}
                onClick={() => {
                  setCategoryFilter(tab.id);
                  setSelectedSlug("all");
                }}
                className={`min-h-[40px] rounded-full px-4 text-[13.5px] font-medium transition-all active:scale-95 ${
                  active ? "glass-btn-dark" : "glass-btn-light"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <select
            data-reviews-model-select
            aria-label={isRo ? "Alege modelul" : "Выбрать модель"}
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="min-h-[42px] rounded-full border border-[#0F0F0F]/14 bg-white/80 px-4 text-[13.5px] font-medium text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
          >
            <option value="all">
              {isRo ? "Toate modelele" : "Все модели"}
            </option>
            {modelOptions.map((opt) => (
              <option key={opt.slug} value={opt.slug}>
                {opt.name}
              </option>
            ))}
          </select>

          <div className="relative min-w-0 sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A574F]" />
            <input
              type="search"
              data-reviews-search
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isRo
                  ? "Model, sector sau oraș..."
                  : "Модель, район или город..."
              }
              className="min-h-[42px] w-full rounded-full border border-[#0F0F0F]/14 bg-white/80 pr-4 pl-10 text-[13.5px] text-[#0F0F0F] outline-none placeholder:text-[#5A574F]/70 focus:border-[#0F0F0F]"
            />
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="glass-btn-light min-h-[42px] rounded-full px-4 text-[13px] font-medium"
            >
              {t.catalog.resetFilters}
            </button>
          )}
        </div>
      </div>

      {/* Reviews Grid */}
      {filteredReviews.length === 0 ? (
        <div className="glass-card-light mt-10 rounded-[24px] p-10 text-center">
          <p className="font-display text-[22px] font-medium text-[#0F0F0F]">
            {isRo
              ? "Nu am găsit recenzii după filtrul ales"
              : "По этому запросу отзывов не найдено"}
          </p>
          <p className="mt-2 text-[14.5px] text-[#5A574F]">
            {isRo
              ? "Resetați filtrele pentru a vedea toate cele 21 de modele cu fotografii reale."
              : "Сбросьте фильтр, чтобы увидеть все модели с реальными фотографиями."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="glass-btn-dark mt-5 inline-flex min-h-[44px] items-center rounded-full px-6 text-[14px] font-medium"
          >
            {t.catalog.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredReviews.map((review) => {
            const meta = productMetaBySlug[review.productSlug];
            const categoryLabel = meta
              ? getCategoryLabel(meta.category, locale)
              : "";
            const modelTitle = meta
              ? `${categoryLabel} ${meta.name}`
              : review.productSlug;
            const photoCount = review.realPhotos.length;
            const activePhotoIdx = Math.min(
              photoIndexes[review.id] ?? 0,
              photoCount - 1
            );
            const activePhotoSrc = review.realPhotos[activePhotoIdx];
            const isCrossLang = review.originalLang !== locale;
            const isTranslated = Boolean(translatedIds[review.id]);
            const displayedText =
              isCrossLang && isTranslated
                ? review.translatedText
                : review.originalText;

            return (
              <article
                key={review.id}
                data-review-card={review.productSlug}
                className="glass-card-light flex flex-col rounded-[22px] p-3.5 sm:p-4"
              >
                {/* Interactive Real Photo Mini-Gallery */}
                <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EFECE4]">
                  <Image
                    src={activePhotoSrc}
                    alt={`${modelTitle} (${review.city[locale]})`}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 360px"
                    onClick={() =>
                      setLightboxState({
                        images: review.realPhotos,
                        activeIndex: activePhotoIdx,
                        title: `${modelTitle} · ${review.city[locale]}`,
                      })
                    }
                    className="cursor-zoom-in object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />

                  <span className="glass-pill-photo font-mono-tech pointer-events-none absolute right-2.5 bottom-2.5 rounded-full px-2.5 py-0.5 text-[11px]">
                    {activePhotoIdx + 1} / {photoCount}
                  </span>

                  <button
                    type="button"
                    aria-label={t.product.fullscreen}
                    onClick={() =>
                      setLightboxState({
                        images: review.realPhotos,
                        activeIndex: activePhotoIdx,
                        title: `${modelTitle} · ${review.city[locale]}`,
                      })
                    }
                    className="glass-pill-photo absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-105"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </button>

                  {photoCount > 1 && (
                    <>
                      <button
                        type="button"
                        data-review-photo-prev
                        onClick={() => stepPhoto(review.id, photoCount, -1)}
                        aria-label={t.product.prevPhoto}
                        className="glass-light absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#0F0F0F] transition-transform hover:scale-105"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        data-review-photo-next
                        onClick={() => stepPhoto(review.id, photoCount, 1)}
                        aria-label={t.product.nextPhoto}
                        className="glass-light absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#0F0F0F] transition-transform hover:scale-105"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Clickable Model Reference Strip */}
                <Link
                  href={localizePath(`/catalog/${review.productSlug}`, locale)}
                  className="mt-3 flex items-center justify-between gap-2 rounded-[14px] border border-[#0F0F0F]/10 bg-white/70 px-3.5 py-2 transition-colors hover:border-[#9A6344]/50 hover:bg-white"
                >
                  <span className="font-display truncate text-[15px] font-medium text-[#0F0F0F]">
                    {modelTitle}
                  </span>
                  {meta && (
                    <span className="font-mono-tech inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#9A6344]">
                      {formatPriceMdl(meta.priceMdl)}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </Link>

                {/* Author, City & Stars */}
                <div className="mt-3 flex items-start justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <h2 className="font-display truncate text-[16px] font-medium text-[#0F0F0F]">
                      {review.authorName}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#5A574F]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9A6344]" />
                      <span className="truncate">
                        {review.city[locale]} · {review.dateLabel[locale]}
                      </span>
                    </p>
                  </div>

                  <div
                    className="flex shrink-0 items-center gap-0.5 pt-0.5 text-[#9A6344]"
                    aria-label="5 / 5"
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <blockquote className="mt-3 flex-1 px-1 text-[14px] leading-relaxed text-[#0F0F0F]/88">
                  “{displayedText}”
                </blockquote>

                {/* Bilingual Toggle Footer */}
                {isCrossLang && (
                  <div className="mt-3 flex items-center justify-between border-t border-[#0F0F0F]/8 px-1 pt-2.5">
                    <button
                      type="button"
                      data-review-card-translate
                      onClick={() => toggleTranslation(review.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#9A6344]/35 bg-[#9A6344]/10 px-3 py-1 text-[11.5px] font-medium text-[#7D4B30] transition-colors hover:border-[#9A6344] hover:bg-[#9A6344]/18"
                    >
                      <Languages className="h-3.5 w-3.5" />
                      <span>
                        {isRo
                          ? isTranslated
                            ? "Original (RU)"
                            : "Tradu în română"
                          : isTranslated
                          ? "Оригинал (RO)"
                          : "Перевести на русский"}
                      </span>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Invite Banner */}
      <section className="glass-card-light mt-14 rounded-[24px] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EFE3DA] px-3 py-1 text-[12px] font-medium text-[#9A6344]">
              <Camera className="h-3.5 w-3.5" />
              <span>
                {isRo ? "Galerie reală Crispol" : "Живая галерея Crispol"}
              </span>
            </div>
            <h2 className="font-display mt-3 text-[24px] font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[28px]">
              {isRo ? "Aveți deja mobilier Crispol?" : "Уже купили мебель Crispol?"}
            </h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#5A574F]">
              {isRo
                ? "Trimiteți poze pe WhatsApp, Telegram sau Viber și vom adăuga recenzia dvs. pe site."
                : "Пришлите фото в WhatsApp, Telegram или Viber, и мы добавим ваш отзыв на сайт."}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn-dark inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-[14px] font-medium"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn-light inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-[14px] font-medium"
            >
              <Send className="h-4 w-4 text-[#9A6344]" />
              <span>Telegram</span>
            </a>
            <a
              href={BRAND.viberUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn-light inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-[14px] font-medium"
            >
              <MessageCircle className="h-4 w-4 text-[#9A6344]" />
              <span>Viber</span>
            </a>
          </div>
        </div>
      </section>

      {/* Deferred Lightbox for Multi-Photo Viewing */}
      {lightboxActivated && lightboxState && (
        <LightboxModal
          isOpen={Boolean(lightboxState)}
          images={lightboxState.images}
          activeIndex={lightboxState.activeIndex}
          title={lightboxState.title}
          closeLabel={t.product.closeLightbox}
          prevLabel={t.product.prevPhoto}
          nextLabel={t.product.nextPhoto}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(nextIdx) =>
            setLightboxState((prev) =>
              prev ? { ...prev, activeIndex: nextIdx } : prev
            )
          }
        />
      )}
    </div>
  );
}
