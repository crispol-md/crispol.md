"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { formatPriceMdl, getCategoryLabel, localizePath } from "@/lib/format";
import type { Locale, VideoFeaturedItem } from "@/types/catalog";

interface HeroProps {
  locale: Locale;
  slides: VideoFeaturedItem[];
  copy: { ctaCatalog: string; ctaSelect: string };
}

export function HeroSection({ locale, slides, copy }: HeroProps) {
  const { openConsultation } = useApp();
  const [index, setIndex] = useState(0);
  const product = slides[index];
  const ro = locale === "ro";
  const step = (delta: number) => setIndex(i => (i + delta + slides.length) % slides.length);
  return (
    <section id="hero-section" className="showroom">
      <Image key={product.slug} src={product.posterImage} alt={product.name}
        fill unoptimized fetchPriority="high" preload={index === 0} loading={index ? "eager" : undefined}
        style={{animation: index === 0 ? "none" : undefined, objectPosition: product.slug === "cloud" ? "69% center" : "center"}} />
      <div className="showroom-copy">
        <p className="kicker">{ro ? "Bălți, Moldova · Din 1990" : "Бельцы, Молдова · С 1990 года"}</p>
        <h1>{ro ? "Canapele și paturi" : "Диваны и кровати"}<br/>
          {ro ? "din Moldova" : "из Молдовы"}</h1>
        <p>{ro ? "Direct de la producător. Din stoc sau la comandă în 1–2 săptămâni." :
          "Напрямую с производства. Из наличия или под заказ за 1–2 недели."}</p>
        <div className="showroom-actions">
          <Link href={localizePath("/catalog",locale)}>{copy.ctaCatalog}<ArrowRight size={20}/></Link>
          <button onClick={() => openConsultation()}>{copy.ctaSelect}</button>
        </div>
      </div>
      <div className="showroom-foot">
        <div className="slide-controls">
          <button aria-label={ro ? "Modelul anterior" : "Предыдущая модель"} onClick={() => step(-1)}><ArrowLeft/></button>
          <button aria-label={ro ? "Modelul următor" : "Следующая модель"} onClick={() => step(1)}><ArrowRight/></button>
          <span>0{index+1}</span>
          <div className="slide-track"><div style={{width: ((index+1)/slides.length)*100+"%"}}/></div>
          <span>0{slides.length}</span>
        </div>
        <Link aria-live="polite" href={localizePath("/catalog/"+product.slug,locale)}>
          <div>{getCategoryLabel(product.category,locale)} {product.name}
            <small>{formatPriceMdl(product.priceMdl)}</small>
          </div><ArrowUpRight strokeWidth={1.5}/>
        </Link>
      </div>
    </section>
  );
}
