"use client";
import { PhotoTransition } from "@/components/ui/PhotoTransition";

import dynamic from "next/dynamic";
import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { MAP_REVIEWS } from "@/data/reviews";
import { UI_COPY } from "@/data/i18n";
import { Heading, More } from "@/components/ui/Signature";
import { LightboxModal } from "@/components/product/LightboxModal";
import type { Locale, TestimonialProductMeta } from "@/types/catalog";
import { localizePath } from "@/lib/format";

const MapView = dynamic(
  () =>
    import("./MoldovaTestimonialsMap").then((m) => m.MoldovaTestimonialsMap),
  { loading: () => <progress aria-label="Crispol" /> },
);

export function HomeReviews({
  locale,
  productMetaBySlug,
  page = false,
  count,
}: {
  locale: Locale;
  productMetaBySlug: Record<string, TestimonialProductMeta>;
  page?: boolean;
  count?: string;
}) {
  const [map, setMap] = useState(false);
  const [index, setIndex] = useState(0);
  const [photoIndex, setPhoto] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const ro = locale === "ro";
  const t = UI_COPY[locale].product;
  const firstModel = ro ? "cloud" : "alba";
  const stories = MAP_REVIEWS.filter(
    (r) =>
      r.originalLang === locale &&
      r.realPhotos.length &&
      productMetaBySlug[r.productSlug],
  );
  stories.sort(
    (a, b) =>
      Number(b.productSlug === firstModel) -
      Number(a.productSlug === firstModel),
  );
  if (!stories.length) return null;
  const story = stories[index];
  const photo = Math.min(photoIndex, story.realPhotos.length - 1);
  const model = productMetaBySlug[story.productSlug];
  function next(step: number) {
    setIndex((i) => (i + step + stories.length) % stories.length);
    setPhoto(1);
  }
  return (
    <section
      className={page ? "story-gallery" : "story-gallery sig-section sig-wrap"}
      id="reviews"
    >
      <div className="sig-row">
        <Heading
          page={page}
          label={count ?? (ro ? "Recenzii" : "Отзывы")}
          title={ro ? "Poveștile clienților" : "Истории покупателей"}
        />
        <button
          className="sig-more"
          aria-expanded={map}
          onClick={() => setMap(!map)}
        >
          {map
            ? ro
              ? "Închide harta"
              : "Скрыть карту"
            : ro
              ? "Harta recenziilor"
              : "Карта отзывов"}
        </button>
      </div>
      {map ? (
        <MapView
          archive={page}
          initialId={story.id}
          locale={locale}
          productMetaBySlug={productMetaBySlug}
        />
      ) : (
        <div className="sig-split story-layout">
          <div>
            <button
              className="sig-frame story-photo"
              aria-label={t.fullscreen}
              onClick={() => setExpanded(true)}
            >
              <PhotoTransition
                src={story.realPhotos[photo]}
                alt={model.name}
                preload={page && !index && photo === 1}
                sizes="(max-width:820px) 92vw,50vw"
              />
              <Expand />
            </button>
            <p className="mt-3 text-sm text-stone-600">
              {model.name} ·{" "}
              {ro
                ? "Fotografii ale modelului din arhiva Crispol"
                : "Фото модели из архива Crispol"}
            </p>
            <div className="story-strip">
              {story.realPhotos.map((src, i) => (
                <button
                  key={src}
                  aria-pressed={i === photo}
                  aria-label={model.name + " · " + (i + 1)}
                  onClick={() => setPhoto(i)}
                >
                  <Image src={src} alt="" fill sizes="76px" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="sig-arrows">
              <button
                onClick={() => next(-1)}
                aria-label={ro ? "Recenzia precedentă" : "Предыдущая история"}
              >
                <ArrowLeft />
              </button>
              <span>
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(stories.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => next(1)}
                aria-label={ro ? "Recenzia următoare" : "Следующая история"}
              >
                <ArrowRight />
              </button>
            </div>
            <div aria-live="polite" aria-atomic="true">
              <div key={story.id} className="sig-motion">
                <blockquote lang={story.originalLang}>
                  {story.originalText}
                </blockquote>
                <p className="sig-body">
                  {story.initials} · {story.city[locale]}
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-6">
              <More
                href={localizePath("/catalog/" + story.productSlug, locale)}
              >
                {ro ? "Vezi" : "Смотреть"} {model.name}
              </More>
              <More
                href={page ? "#review-list" : localizePath("/reviews", locale)}
              >
                {ro ? "Toate recenziile" : "Все отзывы"}
              </More>
            </div>
          </div>
        </div>
      )}
      <LightboxModal
        isOpen={expanded}
        images={story.realPhotos}
        activeIndex={photo}
        title={model.name}
        closeLabel={t.closeLightbox}
        prevLabel={t.prevPhoto}
        nextLabel={t.nextPhoto}
        onClose={() => setExpanded(false)}
        onChangeIndex={setPhoto}
      />
    </section>
  );
}
