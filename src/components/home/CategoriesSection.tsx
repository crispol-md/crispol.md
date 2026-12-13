import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealMedia } from "@/components/ui/MotionReveal";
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
      index: "01",
      title: t.home.sofasTitle,
      meta:
        locale === "ro"
          ? `${sofas.length} modele · de la ${formatPriceMdl(minSofaPrice)}`
          : `${sofas.length} моделей · от ${formatPriceMdl(minSofaPrice)}`,
      desc: t.home.sofasDesc,
      image: "/media/renders/mars/01.jpg",
      href: `${catalogHref}/sofas`,
    },
    {
      id: "beds",
      index: "02",
      title: t.home.bedsTitle,
      meta:
        locale === "ro"
          ? `${beds.length} modele · de la ${formatPriceMdl(minBedPrice)}`
          : `${beds.length} моделей · от ${formatPriceMdl(minBedPrice)}`,
      desc: t.home.bedsDesc,
      image: "/media/renders/siena/01.jpg",
      href: `${catalogHref}/beds`,
    },
  ];

  return (
    <section
      id="categories"
      className="mx-auto max-w-[1200px] px-4 pt-16 sm:px-6 sm:pt-24"
    >
      <Reveal y={20}>
        <div>
          <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
            {t.home.categoriesEyebrow}
          </span>
          <h2 className="font-display mt-2 text-[30px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[42px]">
            {t.home.categoriesTitle}
          </h2>
        </div>
      </Reveal>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
        {categories.map((cat, idx) => (
          <RevealMedia key={cat.id} delay={idx * 0.1} y={22}>
            <Link
              href={cat.href}
              className="glass-card-light group relative flex h-full flex-col rounded-[20px] p-3 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,15,15,0.1)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#EFECE4]">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 768px) 94vw, 580px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
                  <span className="glass-pill-photo font-mono-tech rounded-full px-3 py-1 text-[11px] font-medium">
                    {cat.index}
                  </span>
                  <span className="glass-pill-photo font-mono-tech rounded-full px-3 py-1 text-[11px] font-medium">
                    {cat.meta}
                  </span>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4 px-2 pt-4 pb-2">
                <div>
                  <h3 className="font-display text-[26px] font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[30px]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-[#5A574F]">
                    {cat.desc}
                  </p>
                </div>

                <span className="glass-btn-light glass-btn-light-group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </RevealMedia>
        ))}
      </div>
    </section>
  );
}
