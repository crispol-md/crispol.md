"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Heading, More } from "@/components/ui/Signature";
import { getCategoryLabel, getProductBySlug } from "@/data/catalog";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

const selection = [
  "trio",
  "siena",
  "cloud",
  "mars",
  "alba",
  "luna",
  "linea",
].map((slug) => getProductBySlug(slug)!);

export function LookbookSection({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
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
          <Image
            key={item.slug}
            className="sig-motion"
            src={item.renders[0]}
            alt={item.name}
            fill
            sizes="(max-width:820px) 92vw, 58vw"
          />
          <span>
            {getCategoryLabel(item.category, locale)} {item.name}{" "}
            <ArrowUpRight />
          </span>
        </Link>
        <div className="sig-list">
          {selection.map((model, i) => (
            <button
              key={model.slug}
              onClick={() => setIndex(i)}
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
