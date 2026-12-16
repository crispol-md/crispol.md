"use client";

import { useState } from "react";
import { Origin } from "@/components/ui/Origin";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { formatPriceMdl, getCategoryLabel, localizePath } from "@/lib/format";
import type { Locale, VideoFeaturedItem } from "@/types/catalog";

interface HeroProps {
  locale: Locale;
  slides: VideoFeaturedItem[];
  copy: {
    title: string;
    subtitle: string;
    ctaCatalog: string;
    ctaSelect: string;
  };
}

export function HeroSection({ locale, slides, copy }: HeroProps) {
  const { openConsultation } = useApp();
  const [index, setIndex] = useState(0);
  // Keep the current frame visible until the next one has decoded.
  const [visible, setVisible] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const product = slides[index];
  const ro = locale === "ro";
  const step = (delta: number) => {
    const next = (index + delta + slides.length) % slides.length;
    if (next === previous) {
      setPrevious(visible);
      setVisible(next);
    }
    setIndex(next);
  };
  return (
    <section id="hero-section" className="showroom">
      {slides.map((slide, i) =>
        i === index || i === visible || i === previous ? (
          <Image
            key={slide.slug}
            src={slide.posterImage}
            alt={i === index ? slide.name : ""}
            fill
            sizes="(max-width: 820px) 1250px, (max-width: 1200px) 1450px, 100vw"
            quality={85}
            fetchPriority="high"
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
            onLoad={() => {
              if (i === index && visible !== i) {
                setPrevious(visible);
                setVisible(i);
              }
            }}
            style={{
              animation: "none",
              opacity: i === visible ? 1 : 0,
              objectPosition: slide.slug === "cloud" ? "69% center" : "center",
            }}
          />
        ) : null,
      )}
      <div className="showroom-copy">
        <p className="kicker">
          <Origin locale={locale} />
        </p>
        <h1>{copy.title}</h1>
        <p>{copy.subtitle}</p>
        <div className="showroom-actions">
          <Link href={localizePath("/catalog", locale)}>
            {copy.ctaCatalog}
            <ArrowRight size={20} />
          </Link>
          <button onClick={() => openConsultation()}>{copy.ctaSelect}</button>
        </div>
      </div>
      <div className="showroom-foot">
        <div className="slide-controls">
          <button
            aria-label={ro ? "Modelul anterior" : "Предыдущая модель"}
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label={ro ? "Modelul următor" : "Следующая модель"}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
          <span>0{index + 1}</span>
          <div className="slide-track">
            <div style={{ width: ((index + 1) / slides.length) * 100 + "%" }} />
          </div>
          <span>0{slides.length}</span>
        </div>
        <Link
          aria-live="polite"
          href={localizePath("/catalog/" + product.slug, locale)}
        >
          <div>
            {getCategoryLabel(product.category, locale)} {product.name}
            <small>{formatPriceMdl(product.priceMdl)}</small>
          </div>
          <ArrowUpRight strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
