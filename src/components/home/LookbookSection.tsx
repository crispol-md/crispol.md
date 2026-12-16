"use client";
import { PhotoTransition } from "@/components/ui/PhotoTransition";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Heading, More } from "@/components/ui/Signature";

import { getCategoryLabel, formatPriceMdl, localizePath } from "@/lib/format";
import type { Locale, Product } from "@/types/catalog";

type Selection = Pick<Product, "name" | "slug" | "category" | "priceMdl"> & {
  poster: string;
};
export function LookbookSection({
  locale,
  selection,
}: {
  locale: Locale;
  selection: Selection[];
}) {
  const [index, setIndex] = useState(0);
  const [explored, setExplored] = useState(false);
  const ro = locale === "ro";
  const item = selection[index];
  const base = localizePath("/catalog", locale);
  return (
    <section id="lookbook" className="sig-wrap sig-section">
      <div className="sig-row">
        <Heading
          label={ro ? "Selecția Crispol" : "Выбор Crispol"}
          title={ro ? "Șapte interioare" : "Семь интерьеров"}
        />
        <More href={base}>{ro ? "Tot catalogul" : "Весь каталог"}</More>
      </div>
      <div className="sig-split sig-book">
        <Link className="sig-frame" href={base + "/" + item.slug}>
          <PhotoTransition
            src={item.poster}
            alt={item.name}
            sizes="(max-width:820px) 92vw, 58vw"
          />
          {!explored && item.slug === "trio" && (
            <div className="trio-study" aria-hidden="true">
              <div className="trio-model">
                <Image
                  src="/media/catalog/cutouts/trio.webp"
                  alt=""
                  fill
                  sizes="(max-width:820px) 80vw,45vw"
                />
              </div>
            </div>
          )}
          <span>
            {getCategoryLabel(item.category, locale)} {item.name}{" "}
            <ArrowUpRight />
          </span>
        </Link>
        <div className="sig-list">
          {selection.map((model, i) => (
            <button
              key={model.slug}
              onClick={() => {
                setExplored(true);
                setIndex(i);
              }}
              aria-pressed={i === index}
            >
              <span>{model.name}</span>
              <small>{formatPriceMdl(model.priceMdl)}</small>
            </button>
          ))}
          <More href={base + "/" + item.slug}>
            {ro ? "Vezi" : "Смотреть"} {item.name}
          </More>
        </div>
      </div>
    </section>
  );
}
