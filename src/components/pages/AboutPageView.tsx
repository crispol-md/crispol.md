import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heading, More } from "@/components/ui/Signature";
import { HomeReviews } from "@/components/home/HomeReviews";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND } from "@/data/brand";
import { getProductBySlug } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { MAP_REVIEWS } from "@/data/reviews";
import { localizePath } from "@/lib/format";
import { buildAboutGraphJsonLd } from "@/lib/seo";
import type { Locale, TestimonialProductMeta } from "@/types/catalog";

const LIFESTYLE_GALLERY = [
  {
    src: "/media/renders/plana/05.jpg",
    slug: "plana",
    name: "Plana",
    tagRu: "Утреннее тепло семьи",
    tagRo: "Căldura dimineților în familie",
  },
  {
    src: "/media/renders/nova/04.jpg",
    slug: "nova",
    name: "Nova",
    tagRu: "Игры с детьми",
    tagRo: "Joacă alături de copii",
  },
  {
    src: "/media/renders/neo/04.jpg",
    slug: "neo",
    name: "Neo",
    tagRu: "Уют с питомцем",
    tagRo: "Confort cu animalul de companie",
  },
  {
    src: "/media/renders/riva/06.jpg",
    slug: "riva",
    name: "Riva",
    tagRu: "Запас прочности",
    tagRo: "Rezistență pentru joacă",
  },
  {
    src: "/media/renders/luna/04.jpg",
    slug: "luna",
    name: "Luna",
    tagRu: "Сказки перед сном",
    tagRo: "Povești înainte de somn",
  },
  {
    src: "/media/renders/vesta/04.jpg",
    slug: "vesta",
    name: "Vesta",
    tagRu: "Ткани Антикоготь",
    tagRo: "Stofe Anti-gheare",
  },
];

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const t = UI_COPY[locale];
  const copy = t.pages.about;
  const isRo = locale === "ro";
  const catalogHref = localizePath("/catalog", locale);
  const contactsHref = localizePath("/contacts", locale);

  const productMetaBySlug: Record<string, TestimonialProductMeta> = {};
  for (const item of MAP_REVIEWS) {
    const product = getProductBySlug(item.productSlug);
    if (product) {
      productMetaBySlug[product.slug] = {
        slug: product.slug,
        name: product.name,
        category: product.category,
        priceMdl: product.priceMdl,
      };
    }
  }

  const aboutLd = buildAboutGraphJsonLd(locale);

  return (
    <>
      <JsonLd data={aboutLd} />
      <article className="sig-page">
        <div className="sig-wrap sig-split">
          <div>
            <Heading
              page
              label={"Crispol · " + BRAND.foundedYear}
              title={isRo ? "Mobilier din Bălți" : "Мебель из Бельц"}
            >
              <p>
                {isRo
                  ? "În atelierul nostru, drumul unei canapele începe cu debitarea panourilor. Aici asamblăm structura, coasem husele și tapițăm fiecare piesă."
                  : "Диван начинается с раскроя плит. Здесь же, в нашей мастерской, мы собираем каркас, шьём чехлы и обиваем каждое изделие."}
              </p>
            </Heading>
            <div className="mt-6">
              <More href={localizePath("/technologies", locale)}>
                {isRo ? "Materiale și mecanisme" : "Материалы и механизмы"}
              </More>
            </div>
          </div>
          <div className="sig-frame">
            <Image
              fill
              preload
              sizes="(max-width:820px) 92vw,45vw"
              src="/media/renders/prado/02.jpg"
              alt="Prado"
            />
          </div>
        </div>
        <div className="sig-wrap sig-steps">
          {t.home.aboutStats.map((stat) => (
            <div key={stat.label}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
        <section className="sig-section sig-wrap sig-split">
          <video
            className="sig-clip"
            controls
            muted
            playsInline
            preload="none"
            poster="/media/clips/dad-son-lego-poster.jpg"
            src="/media/clips/dad-son-lego.mp4"
            aria-label={isRo ? "Acasă" : "Дома"}
          />
          <div>
            <Heading
              title={isRo ? "Cum decurge comanda" : "Как проходит заказ"}
            />
            <div className="sig-list mt-6">
              {copy.stages.map((stage, i) => (
                <details key={stage.step} open={i === 0}>
                  <summary>
                    {stage.step} · {stage.title}
                  </summary>
                  <p>{stage.desc}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <HomeReviews locale={locale} productMetaBySlug={productMetaBySlug} />
        <section className="sig-section sig-wrap sig-split">
          <Heading
            title={
              isRo ? "Din atelier până acasă" : "Из мастерской к вам домой"
            }
          >
            <p>{copy.deliveryBody}</p>
          </Heading>
          <div>
            <p className="sig-body">
              {BRAND.legalName} · IDNO {BRAND.idno} ·{" "}
              {isRo ? "Înregistrată în " : "Регистрация в "}
              {BRAND.registeredYear}
              <br />
              {BRAND.factoryAddress[locale]}
              <br />
              {isRo ? "Ridicare" : "Самовывоз"} · {BRAND.chisinauPickup[locale]}
            </p>
            <div className="flex flex-wrap gap-5 mt-4">
              <More href={contactsHref}>{copy.ctaContacts}</More>
              <More href={catalogHref}>{copy.ctaCatalog}</More>
            </div>
          </div>
        </section>
        <div className="sig-wrap sig-section grid grid-cols-2 md:grid-cols-3 gap-4">
          {LIFESTYLE_GALLERY.map((item) => (
            <Link key={item.slug} href={catalogHref + "/" + item.slug}>
              <div className="sig-frame mb-3">
                <Image
                  fill
                  sizes="(max-width:768px) 45vw,30vw"
                  alt={isRo ? item.tagRo : item.tagRu}
                  src={item.src}
                />
              </div>
              {item.name} ↗
            </Link>
          ))}
        </div>
      </article>
    </>
  );
}
