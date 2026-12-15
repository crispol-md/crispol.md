"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface LifestyleSlide {
  src: string;
  altRu: string;
  altRo: string;
  objectPosition?: string;
}

const LIFESTYLE_SLIDES: LifestyleSlide[] = [
  {
    src: "/media/renders/neo/04.jpg",
    altRu: "Отдых дома рядом с золотистым ретривером на диване Neo Crispol",
    altRo: "Confort zilnic acasă alături de câine pe canapeaua Neo Crispol",
    objectPosition: "object-[50%_38%]",
  },
  {
    src: "/media/renders/vesta/04.jpg",
    altRu: "Котёнок на диване Vesta в износостойкой ткани Антикоготь",
    altRo: "Pisoi pe canapeaua Vesta cu stofă rezistentă Anti-gheare",
    objectPosition: "object-[50%_42%]",
  },
  {
    src: "/media/renders/nova/04.jpg",
    altRu: "Отец и сын собирают конструктор на диване Nova",
    altRo: "Tată și fiu construind împreună pe canapeaua Nova",
    objectPosition: "object-[50%_40%]",
  },
  {
    src: "/media/renders/luna/04.jpg",
    altRu: "Вечернее чтение с ребёнком на диване Luna в ткани букле",
    altRo: "Lectură de seară cu copilul pe canapeaua Luna în stofă bucle",
    objectPosition: "object-[50%_35%]",
  },
  {
    src: "/media/renders/plana/05.jpg",
    altRu: "Спокойное утро семьи в спальне на кровати Plana",
    altRo: "Dimineață liniștită în familie pe patul Plana",
    objectPosition: "object-[50%_32%]",
  },
  {
    src: "/media/renders/riva/06.jpg",
    altRu: "Запас прочности каркаса кровати Riva для активных детских игр",
    altRo: "Cadru rezistent al patului Riva pentru jocurile copiilor",
    objectPosition: "object-[50%_35%]",
  },
];

export function HomeLifestyleBanner({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const slide = LIFESTYLE_SLIDES[index];
  const ro = locale === "ro";
  const slug = slide.src.split("/")[3];
  return (
    <div data-lifestyle-slideshow>
      <Link
        className="sig-frame"
        href={localizePath("/catalog/" + slug, locale)}
      >
        <Image
          key={slug}
          className="sig-motion"
          src={slide.src}
          alt={ro ? slide.altRo : slide.altRu}
          sizes="(max-width:820px) 92vw,50vw"
          fill
        />
      </Link>
      <div className="sig-arrows">
        <button
          aria-label={ro ? "Imaginea precedentă" : "Предыдущее фото"}
          onClick={() =>
            setIndex(
              (index + LIFESTYLE_SLIDES.length - 1) % LIFESTYLE_SLIDES.length,
            )
          }
        >
          <ChevronLeft />
        </button>
        <button
          aria-label={ro ? "Imaginea următoare" : "Следующее фото"}
          onClick={() => setIndex((index + 1) % LIFESTYLE_SLIDES.length)}
        >
          <ChevronRight />
        </button>
        <Link
          className="capitalize"
          href={localizePath("/catalog/" + slug, locale)}
        >
          {slug} ↗
        </Link>
      </div>
    </div>
  );
}
