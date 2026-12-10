import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import type { Locale, Product } from "@/types/catalog";
import { localizePath } from "@/lib/format";

export function buildHomeMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = isRo ? `${BRAND.siteUrl}/ro` : BRAND.siteUrl;
  const title = isRo
    ? "Crispol — Spațiul din care nu vrei să pleci | Canapele și paturi Moldova"
    : "Crispol — Пространство, из которого не хочется уходить | Диваны и кровати в Молдове";
  const description = isRo
    ? "Canapele și paturi Crispol în Moldova. Ergonomie gândită în detaliu, țesături tactile și preț onest de producție în MDL — adaptate dimensiunilor tale."
    : "Диваны и кровати Crispol в Молдове. Продуманная эргономика, тактильные ткани Антикоготь и честная цена производства в MDL — с адаптацией под ваши размеры.";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ru: BRAND.siteUrl,
        ro: `${BRAND.siteUrl}/ro`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: isRo ? "ro_MD" : "ru_MD",
      type: "website",
      images: [
        {
          url: `${BRAND.siteUrl}/media/renders/siena/01.jpg`,
          width: 1800,
          height: 1005,
          alt: title,
        },
      ],
    },
  };
}

export function buildCatalogMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = `${BRAND.siteUrl}${localizePath("/catalog", locale)}`;
  const title = isRo
    ? "Catalog canapele și paturi Crispol Moldova — 31 de modele"
    : "Каталог диванов и кроватей Crispol Молдова — 31 модель";
  const description = isRo
    ? "Catalog complet Crispol: 14 modele de canapele și 17 modele de paturi la preț direct de producție în MDL. Livrare în Chișinău și toată Moldova."
    : "Полный каталог Crispol: 14 диванов и 17 кроватей по честной цене производства в MDL. Индивидуальные размеры, ткани Антикоготь, доставка по Молдове.";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ru: `${BRAND.siteUrl}/catalog`,
        ro: `${BRAND.siteUrl}/ro/catalog`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: isRo ? "ro_MD" : "ru_MD",
      type: "website",
      images: [
        {
          url: `${BRAND.siteUrl}/media/renders/giga/01.jpg`,
          width: 1800,
          height: 1005,
          alt: title,
        },
      ],
    },
  };
}

export function buildTechnologiesMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = `${BRAND.siteUrl}${localizePath("/technologies", locale)}`;
  const title = isRo
    ? "Tehnologii și mecanisme Crispol — Stofe Anti-gheare, pistoane 1200N, dimensiuni individuale"
    : "Технологии и конструкции Crispol — Ткани Антикоготь, газлифт 1200N, точные размеры";
  const description = isRo
    ? "Descoperă mecanismele Eurocarte, Pantograf, Delfin, pistoanele pe gaz 1200N și țesăturile rezistente Crispol fabricate în Moldova."
    : "Инженерный разбор мебели Crispol: механизмы трансформации, газлифт 1200N, сравнение 4 видов тканей и индивидуальное изготовление с шагом до 5 см.";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ru: `${BRAND.siteUrl}/technologies`,
        ro: `${BRAND.siteUrl}/ro/technologies`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: isRo ? "ro_MD" : "ru_MD",
      type: "website",
      images: [
        {
          url: `${BRAND.siteUrl}/media/renders/alba/04.jpg`,
          width: 1800,
          height: 1005,
          alt: title,
        },
      ],
    },
  };
}

export function buildAboutMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = `${BRAND.siteUrl}${localizePath("/about", locale)}`;
  const title = isRo
    ? "Despre Crispol — Atelier de mobilier tapițat în Moldova | Livrare și garanție"
    : "О бренде Crispol — Производство мягкой мебели в Молдове | Доставка и гарантия";
  const description = isRo
    ? "Află cum producem canapelele și paturile Crispol în Moldova: control al calității în 4 etape, livrare națională și achitare la primire."
    : "История, философия и этапы создания мягкой мебели Crispol в Молдове. Контроль качества, доставка по Кишинёву и стране, оплата при получении.";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ru: `${BRAND.siteUrl}/about`,
        ro: `${BRAND.siteUrl}/ro/about`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: isRo ? "ro_MD" : "ru_MD",
      type: "website",
      images: [
        {
          url: `${BRAND.siteUrl}/media/renders/moderna/01.jpg`,
          width: 1800,
          height: 1005,
          alt: title,
        },
      ],
    },
  };
}

export function buildContactsMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = `${BRAND.siteUrl}${localizePath("/contacts", locale)}`;
  const title = isRo
    ? "Contacte Crispol Moldova — Telefon +373 78 128 316, Telegram, WhatsApp, 999.md"
    : "Контакты Crispol Молдова — Телефон +373 78 128 316, Telegram, WhatsApp, 999.md";
  const description = isRo
    ? "Contactează echipa Crispol în Chișinău și Moldova pentru consultare, dimensiuni individuale și mostre de stofă: +373 78 128 316, Telegram, WhatsApp, Viber."
    : "Свяжитесь с Crispol в Кишинёве и Молдове: +373 78 128 316, Telegram, WhatsApp, Viber, 999.md. Закажите живые образцы тканей или расчёт размеров.";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ru: `${BRAND.siteUrl}/contacts`,
        ro: `${BRAND.siteUrl}/ro/contacts`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: isRo ? "ro_MD" : "ru_MD",
      type: "website",
      images: [
        {
          url: `${BRAND.siteUrl}/media/renders/nova/01.jpg`,
          width: 1800,
          height: 1005,
          alt: title,
        },
      ],
    },
  };
}

export function buildProductMetadata(product: Product, locale: Locale): Metadata {
  const isRo = locale === "ro";
  const ruUrl = `${BRAND.siteUrl}/catalog/${product.slug}`;
  const roUrl = `${BRAND.siteUrl}/ro/catalog/${product.slug}`;
  const canonical = isRo ? roUrl : ruUrl;

  const categoryWord =
    product.category === "sofas"
      ? isRo
        ? "Canapea"
        : "Диван"
      : isRo
      ? "Pat"
      : "Кровать";

  const title = isRo
    ? `${categoryWord} ${product.name} — ${product.priceMdl} MDL | Crispol Moldova`
    : `${categoryWord} ${product.name} — ${product.priceMdl} MDL | Crispol Молдова`;

  const description = isRo
    ? `${categoryWord} ${product.name} Crispol Chișinău. ${product.summary.ro} Dimensiuni: ${product.dimensions}. Preț: ${product.priceMdl} MDL.`
    : `${categoryWord} ${product.name} Crispol Кишинёв. ${product.summary.ru} Габариты: ${product.dimensions}. Цена: ${product.priceMdl} MDL.`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ru: ruUrl,
        ro: roUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: isRo ? "ro_MD" : "ru_MD",
      type: "website",
      images: [
        {
          url: `${BRAND.siteUrl}${product.renders[0]}`,
          width: 1800,
          height: 1005,
          alt: `${categoryWord} ${product.name}`,
        },
      ],
    },
  };
}

export function buildLocalBusinessJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: BRAND.name,
    legalName: BRAND.legalName,
    taxID: BRAND.idno,
    foundingDate: "1997",
    url: BRAND.siteUrl,
    telephone: BRAND.phoneRaw,
    priceRange: "5500 MDL - 14500 MDL",
    areaServed: [
      { "@type": "City", name: "Chișinău" },
      { "@type": "City", name: "Bălți" },
      { "@type": "Country", name: "Moldova" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: locale === "ro" ? "str. Pușkin 98A" : "ул. Пушкина 98А",
      addressLocality: locale === "ro" ? "Bălți" : "Бельцы",
      addressCountry: "MD",
    },
    sameAs: [
      BRAND.instagramUrl,
      BRAND.facebookUrl,
      BRAND.tiktokUrl,
      BRAND.youtubeUrl,
      BRAND.xUrl,
      BRAND.catalog999Ru,
    ],
  };
}

export function buildProductJsonLd(product: Product, locale: Locale) {
  const isRo = locale === "ro";
  const categoryWord =
    product.category === "sofas"
      ? isRo
        ? "Canapea"
        : "Диван"
      : isRo
      ? "Pat"
      : "Кровать";
  const productUrl = `${BRAND.siteUrl}${localizePath(`/catalog/${product.slug}`, locale)}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${categoryWord} ${product.name}`,
    description: product.description[locale],
    image: product.renders.map((r) => `${BRAND.siteUrl}${r}`),
    brand: {
      "@type": "Brand",
      name: BRAND.name,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "MDL",
      price: product.priceMdl,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: BRAND.name,
      },
    },
  };
}

export function buildVideoObjectJsonLd(product: Product, locale: Locale) {
  const isRo = locale === "ro";
  const categoryWord =
    product.category === "sofas"
      ? isRo
        ? "Canapea"
        : "Диван"
      : isRo
      ? "Pat"
      : "Кровать";

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${categoryWord} ${product.name} — ${isRo ? "Prezentare video Crispol" : "Видеообзор Crispol"}`,
    description: product.summary[locale],
    thumbnailUrl: [`${BRAND.siteUrl}${product.renders[0]}`],
    uploadDate: "2026-10-15T10:00:00+02:00",
    contentUrl: product.youtubeUrl,
    embedUrl: `https://www.youtube-nocookie.com/embed/${product.youtubeId}`,
  };
}
