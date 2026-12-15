"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CLIENT_REVIEWS } from "@/data/reviews";
import { Heading, More } from "@/components/ui/Signature";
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
}: {
  locale: Locale;
  productMetaBySlug: Record<string, TestimonialProductMeta>;
}) {
  const [map, setMap] = useState(false);
  const ro = locale === "ro";
  const story =
    CLIENT_REVIEWS.find(
      (r) =>
        r.originalLang === locale &&
        r.realPhotos.length &&
        productMetaBySlug[r.productSlug],
    ) ?? CLIENT_REVIEWS[0];
  const url = localizePath("/catalog/" + story.productSlug, locale);
  return (
    <section className="sig-section sig-wrap" id="reviews">
      <div className="sig-row">
        <Heading
          label={ro ? "Recenzii" : "Отзывы"}
          title={ro ? "Acasă la clienți" : "Дома у покупателей"}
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
        <MapView locale={locale} productMetaBySlug={productMetaBySlug} />
      ) : (
        <div className="sig-split">
          <Link href={url} className="sig-frame">
            <Image
              src={story.realPhotos[0]}
              alt={story.productSlug}
              fill
              sizes="(max-width:820px) 92vw,45vw"
            />
          </Link>
          <div>
            <blockquote lang={story.originalLang}>
              {story.originalText}
            </blockquote>
            <p className="sig-body">
              {story.authorName} · {story.city[locale]}
            </p>
            <div className="mt-5 flex flex-wrap gap-6">
              <More href={url}>
                {productMetaBySlug[story.productSlug]?.name}
              </More>
              <More href={localizePath("/reviews", locale)}>
                {ro ? "Toate recenziile" : "Все отзывы"}
              </More>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
