import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProducts } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface CategoriesSectionProps {
  locale: Locale;
}

export function CategoriesSection({ locale }: CategoriesSectionProps) {
  const t = UI_COPY[locale];
  const catalogHref = localizePath("/catalog", locale);
  const allProducts = getAllProducts();
  const sofas = allProducts.filter((p) => p.category === "sofas");
  const beds = allProducts.filter((p) => p.category === "beds");
  const minSofaPrice = sofas.length ? Math.min(...sofas.map((p) => p.priceMdl)) : 5500;
  const minBedPrice = beds.length ? Math.min(...beds.map((p) => p.priceMdl)) : 5500;

  const categories = [
    {
      id: "sofas",
      title: t.home.sofasTitle,
      meta:
        locale === "ro"
          ? `${sofas.length} modele · de la ${formatPriceMdl(minSofaPrice)}`
          : `${sofas.length} моделей · от ${formatPriceMdl(minSofaPrice)}`,
      image: "/media/renders/prado/01.jpg",
      href: `${catalogHref}/sofas`,
    },
    {
      id: "beds",
      title: t.home.bedsTitle,
      meta:
        locale === "ro"
          ? `${beds.length} modele · de la ${formatPriceMdl(minBedPrice)}`
          : `${beds.length} моделей · от ${formatPriceMdl(minBedPrice)}`,
      image: "/media/renders/siena/01.jpg",
      href: `${catalogHref}/beds`,
    },
  ];

  return (
    <section id="categories" className="collections">
      <h2 className="sr-only">{t.home.categoriesTitle}</h2>
      {categories.map(cat => (
        <Link key={cat.id} href={cat.href}>
          <Image src={cat.image} alt={cat.title} fill sizes="(max-width: 680px) 94vw, 46vw" />
          <div>
            <h3>{cat.title}</h3>
            <p>{cat.meta}</p>
          </div>
          <ArrowUpRight />
        </Link>
      ))}
    </section>
  );
}
