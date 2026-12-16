import { Film } from "@/components/ui/Film";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/MotionReveal";
import { getAllProducts, toCatalogCardItem } from "@/data/catalog";
import { CATEGORY_SEO_CONTENT } from "@/data/seo-content";
import { localizePath } from "@/lib/format";
import { buildCatalogGraphJsonLd } from "@/lib/seo";
import type { Locale, ProductCategory } from "@/types/catalog";

interface CatalogCategoryPageViewProps {
  category: ProductCategory;
  locale: Locale;
}

export function CatalogCategoryPageView({
  category,
  locale,
}: CatalogCategoryPageViewProps) {
  const isRo = locale === "ro";
  const content = CATEGORY_SEO_CONTENT[category];
  const allProducts = getAllProducts();
  const categoryProducts = allProducts.filter((p) => p.category === category);
  const cards = allProducts.map((p) => toCatalogCardItem(p, locale));
  const sisterCategory: ProductCategory = category === "sofas" ? "beds" : "sofas";
  const sisterContent = CATEGORY_SEO_CONTENT[sisterCategory];

  const categoryFaqs = content.faqs.map((item) => ({
    question: item.question[locale],
    answer: item.answer[locale],
  }));

  const graphLd = buildCatalogGraphJsonLd(
    categoryProducts,
    locale,
    category,
    categoryFaqs
  );

  return (
    <>
      <JsonLd data={graphLd} />
      <CatalogExplorer
        locale={locale}
        products={cards}
        initialCategory={category}
        breadcrumbCategoryLabel={content.breadcrumbLabel[locale]}
        heroOverride={{
          eyebrow: content.eyebrow[locale],
          title: content.title[locale],
          subtitle: content.subtitle[locale],
          videoSrc: content.heroVideo,
          posterSrc: content.heroPoster,
        }}
      />

      <div className="sig-wrap sig-guide">
        {/* Technical Buying Guide */}
        <section aria-labelledby="category-guide-heading" className="cv-section pt-8 sm:pt-12">
          <Reveal y={18}>
            <div className="glass-card-light rounded-[24px] p-6 sm:p-8">
              <div className="sig-split"><div><span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
                {content.guideEyebrow[locale]}
              </span>
              <h2
                id="category-guide-heading"
                className="font-display mt-2 text-[28px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[36px]"
              >
                {content.guideTitle[locale]}
              </h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#5A574F] sm:text-[16px]">
                {content.guideBody[locale]}
              </p></div><Film name={category==="sofas"?"couple-chess":"cat-bedroom"} title={content.breadcrumbLabel[locale]} locale={locale}/></div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {content.highlights.map((item) => (
                  <div
                    key={isRo ? item.badge.replace("Кишинёв и Бельцы","Chișinău și Bălți").replace("Газлифт","Piston cu gaz").replace("м²","m²").replace("см","cm") : item.badge}
                    className="border-t border-stone-300 py-5"
                  >
                    <span className="font-mono-tech text-[14px] font-medium text-[#9A6344] uppercase">
                      {isRo ? item.badge.replace("Кишинёв и Бельцы","Chișinău și Bălți").replace("Газлифт","Piston cu gaz").replace("м²","m²").replace("см","cm") : item.badge}
                    </span>
                    <h3 className="font-display mt-1.5 text-[19px] font-medium text-[#0F0F0F]">
                      {item.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#5A574F]">
                      {item.desc[locale]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#0F0F0F]/8 pt-5">
                <Link
                  href={localizePath(sisterContent.ruPath, locale)}
                  className="glass-btn-dark group inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[15px] font-medium"
                >
                  <span>
                    {isRo
                      ? `Vezi și ${sisterContent.breadcrumbLabel.ro}`
                      : `Смотреть также ${sisterContent.breadcrumbLabel.ru}`}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={localizePath("/technologies", locale)}
                  className="glass-btn-light inline-flex min-h-[44px] items-center rounded-full px-5 text-[15px] font-medium"
                >
                  {isRo ? "Tehnologii și stofe" : "Технологии и ткани"}
                </Link>
                <Link
                  href={localizePath("/delivery", locale)}
                  className="glass-btn-light inline-flex min-h-[44px] items-center rounded-full px-5 text-[15px] font-medium"
                >
                  {isRo ? "Livrare în Moldova" : "Доставка по Молдове"}
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Visible Category FAQ synced with FAQPage JSON-LD */}
        <section aria-labelledby="category-faq-heading" className="cv-section mt-10">
          <h2
            id="category-faq-heading"
            className="font-display text-[24px] font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[30px]"
          >
            {isRo ? "Întrebări frecvente despre categorie" : "Частые вопросы по категории"}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {categoryFaqs.map((faq) => (
              <div
                key={faq.question}
                className="glass-card-light rounded-[20px] p-5 sm:p-6"
              >
                <h3 className="font-display text-[18px] leading-snug font-medium text-[#0F0F0F]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5A574F]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
