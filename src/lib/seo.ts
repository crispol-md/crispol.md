import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";
import { FAQ_ITEMS } from "@/data/faq";
import { CLIENT_REVIEWS, type ClientReview } from "@/data/reviews";
import { CATEGORY_SEO_CONTENT, DELIVERY_PAGE_CONTENT } from "@/data/seo-content";
import { MECHANISMS_DETAIL, TECHNOLOGIES } from "@/data/technologies";
import { formatDimension, localizePath } from "@/lib/format";
import type {
  Locale,
  Product,
  ProductCategory,
} from "@/types/catalog";

export const ENTITY_IDS = {
  organization: `${BRAND.siteUrl}/#organization`,
  store: `${BRAND.siteUrl}/#store`,
  website: `${BRAND.siteUrl}/#website`,
} as const;

export const DEFAULT_ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export const MOLDOVA_SERVICE_AREAS = [
  "Chișinău",
  "Bălți",
  "Orhei",
  "Ungheni",
  "Cahul",
  "Soroca",
  "Edineț",
  "Comrat",
  "Strășeni",
  "Hîncești",
  "Ialoveni",
  "Drochia",
  "Florești",
] as const;

const GEO_OTHER = {
  "geo.region": "MD",
  "geo.placename": "Bălți, Chișinău, Moldova",
} as const;

function getLangCode(locale: Locale): string {
  return locale === "ro" ? "ro-MD" : "ru-MD";
}

function getOgLocale(locale: Locale): string {
  return locale === "ro" ? "ro_MD" : "ru_MD";
}

function getCategorySingular(category: ProductCategory, locale: Locale): string {
  if (category === "sofas") {
    return locale === "ro" ? "Canapea" : "Диван";
  }
  return locale === "ro" ? "Pat" : "Кровать";
}

function getCategoryPlural(category: ProductCategory, locale: Locale): string {
  if (category === "sofas") {
    return locale === "ro" ? "Canapele" : "Диваны";
  }
  return locale === "ro" ? "Paturi" : "Кровати";
}

function formatAsciiPrice(price: number): string {
  return Math.round(price)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function pluralRu(n: number, one: string, few: string, many: string): string {
  const mod100 = n % 100;
  const mod10 = n % 10;
  if (mod100 >= 11 && mod100 <= 19) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

function clampMetaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (
    (lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).replace(
      /[.,;:\s]+$/,
      ""
    ) + "."
  );
}

export function buildCanonicalUrl(ruPath: string, locale: Locale): string {
  const localized = localizePath(ruPath, locale);
  if (localized === "/") {
    return BRAND.siteUrl;
  }
  return `${BRAND.siteUrl}${localized.replace(/\/+$/, "")}`;
}

export function buildAlternates(ruPath: string, locale: Locale): Metadata["alternates"] {
  const ruUrl = buildCanonicalUrl(ruPath, "ru");
  const roUrl = buildCanonicalUrl(ruPath, "ro");
  const canonical = locale === "ro" ? roUrl : ruUrl;

  return {
    canonical,
    languages: {
      "ru-MD": ruUrl,
      "ro-MD": roUrl,
      ru: ruUrl,
      ro: roUrl,
      "x-default": ruUrl,
    },
    types: {
      "text/plain": `${BRAND.siteUrl}/llms.txt`,
      "application/json": `${BRAND.siteUrl}/catalog.json`,
    },
  };
}

function buildSocialMetadata(
  title: string,
  description: string,
  canonical: string,
  locale: Locale,
  imagePath: string
): Pick<Metadata, "openGraph" | "twitter"> {
  const imageUrl = `${BRAND.siteUrl}${imagePath}`;
  return {
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND.name,
      locale: getOgLocale(locale),
      alternateLocale: [locale === "ro" ? "ru_MD" : "ro_MD"],
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1800,
          height: 1005,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@crispol_md",
      creator: "@crispol_md",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = buildCanonicalUrl("/", locale);
  const title = isRo
    ? "Crispol | Canapele și paturi de la producător în Moldova"
    : "Crispol | Диваны и кровати от производителя в Молдове";
  const description = isRo
    ? "Canapele și paturi Crispol direct de la fabrica din Bălți. Peste 30 de ani de experiență, 31 de modele, livrare gratuită în Chișinău și Bălți."
    : "Диваны и кровати Crispol напрямую с фабрики в Бельцах. Более 30 лет опыта, 31 модель, бесплатная доставка в Кишинёв и Бельцы, гарантия 1,5 года.";

  return {
    title,
    description,
    keywords: isRo
      ? [
          "Crispol",
          "mobilă Moldova",
          "canapele Chișinău",
          "paturi tapițate Moldova",
          "mobilă moale Bălți",
          "canapele la comandă",
          "stofă anti-gheare",
        ]
      : [
          "Crispol",
          "мягкая мебель Молдова",
          "диваны Кишинёв",
          "кровати с подъёмным механизмом Молдова",
          "мебельное производство Бельцы",
          "диваны от производителя MDL",
          "ткань антикоготь",
        ],
    alternates: buildAlternates("/", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/siena/01.jpg"),
  };
}

export function buildCatalogMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const count = getAllProducts().length;
  const canonical = buildCanonicalUrl("/catalog", locale);
  const title = isRo
    ? "Catalog canapele și paturi în Moldova | Crispol"
    : "Каталог диванов и кроватей в Молдове | Crispol";
  const description = isRo
    ? `Catalog complet Crispol: ${count} modele de canapele și paturi de la 5 500 MDL. Termen 1-2 săptămâni, livrare gratuită în Chișinău și Bălți.`
    : `Полный каталог Crispol: ${count} ${pluralRu(count, "модель", "модели", "моделей")} диванов и кроватей от 5 500 MDL. Срок 1-2 недели, бесплатная доставка до подъезда в Кишинёв и Бельцы.`;

  return {
    title,
    description,
    keywords: isRo
      ? [
          "catalog canapele Moldova",
          "catalog paturi Chișinău",
          "prețuri mobilă Moldova MDL",
          "Crispol catalog",
        ]
      : [
          "каталог диванов Молдова",
          "каталог кроватей Кишинёв",
          "цены на диваны MDL",
          "каталог Crispol",
        ],
    alternates: buildAlternates("/catalog", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/mars/01.jpg"),
  };
}

export function buildCategoryMetadata(
  category: ProductCategory,
  locale: Locale
): Metadata {
  const isRo = locale === "ro";
  const content = CATEGORY_SEO_CONTENT[category];
  const canonical = buildCanonicalUrl(content.ruPath, locale);
  const count = getAllProducts().filter((p) => p.category === category).length;

  const title =
    category === "sofas"
      ? isRo
        ? "Canapele de la producător în Moldova | Crispol"
        : "Диваны от производителя в Молдове | Crispol"
      : isRo
      ? "Paturi tapițate de la producător | Crispol"
      : "Кровати от производителя в Молдове | Crispol";

  const description =
    category === "sofas"
      ? isRo
        ? `Canapele Crispol de la fabrica din Bălți: ${count} modele de la 5 500 MDL. Eurocarte, stofe Anti-gheare și Waterproof, livrare gratuită în Chișinău.`
        : `Диваны Crispol с фабрики в Бельцах: ${count} ${pluralRu(count, "модель", "модели", "моделей")} от 5 500 MDL. Еврокнижка, ткани Антикоготь и Waterproof, бесплатная доставка в Кишинёв и Бельцы.`
      : isRo
      ? `Paturi tapițate Crispol: ${count} modele de la 5 500 MDL cu lamele stratificate și pistoane 1200N. Orice dimensiune, livrare gratuită în Chișinău.`
      : `Мягкие кровати Crispol: ${count} ${pluralRu(count, "модель", "модели", "моделей")} от 5 500 MDL с фанерными ламелями и газлифтом 1200N. Любой размер матраса, доставка в Кишинёв и Бельцы.`;

  const imagePath =
    category === "sofas"
      ? "/media/renders/mars/01.jpg"
      : "/media/renders/siena/01.jpg";

  return {
    title,
    description,
    keywords:
      category === "sofas"
        ? isRo
          ? ["canapele Moldova", "canapele extensibile Chișinău", "colțare Moldova", "Crispol canapele"]
          : ["диваны Молдова", "купить диван Кишинёв", "раскладные диваны Бельцы", "диваны Crispol"]
        : isRo
        ? ["paturi Moldova", "paturi tapițate Chișinău", "paturi cu mecanism de ridicare", "Crispol paturi"]
        : ["кровати Молдова", "купить кровать Кишинёв", "кровати с подъёмным механизмом", "кровати Crispol"],
    alternates: buildAlternates(content.ruPath, locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, imagePath),
  };
}

export function buildDeliveryMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = buildCanonicalUrl("/delivery", locale);
  const title = isRo
    ? "Livrare, urcare și montaj în Moldova | Crispol"
    : "Доставка, подъём и сборка по Молдове | Crispol";
  const description = isRo
    ? "Livrare gratuită la scară în Chișinău și Bălți (joi-vineri), în Moldova 9 MDL/km, urcare 50 MDL/etaj, montaj 200-300 MDL, garanție 1,5 ani."
    : "Бесплатная доставка до подъезда в Кишинёв и Бельцы (чт-пт), по Молдове 9 MDL/км, подъём 50 MDL/этаж, сборка 200-300 MDL, гарантия 1,5 года.";

  return {
    title,
    description,
    keywords: isRo
      ? ["livrare mobilă Chișinău", "livrare gratuită mobilă Bălți", "transport mobilă Moldova"]
      : ["доставка мебели Кишинёв", "бесплатная доставка мебели Бельцы", "мебель с доставкой по Молдове"],
    alternates: buildAlternates("/delivery", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(
      title,
      description,
      canonical,
      locale,
      "/media/clips/family-story-poster.jpg"
    ),
  };
}

export function buildTechnologiesMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = buildCanonicalUrl("/technologies", locale);
  const title = isRo
    ? "Cum construim mobilierul | Materiale | Crispol"
    : "Как устроена мебель Crispol | Материалы и ткани";
  const description = isRo
    ? "Carcasă din PAL și PFL, lamele stratificate, burete dens și arcuri, Eurocarte, pistoane 1200N, stofe Anti-gheare și Waterproof (+200 MDL/m²)."
    : "Каркас из ДСП и ДВП, фанерные ламели, плотный поролон и пружинный блок, Еврокнижка, газлифт 1200N, ткани Антикоготь и Waterproof (+200 MDL/м²).";

  return {
    title,
    description,
    keywords: isRo
      ? ["stofe anti-gheare", "mecanism eurocarte", "pistoane 1200N pat", "pat la comandă Moldova"]
      : ["ткань антикоготь Молдова", "механизм еврокнижка", "газлифт 1200N", "кровать на заказ Молдова"],
    alternates: buildAlternates("/technologies", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/alba/04.jpg"),
  };
}

export function buildAboutMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = buildCanonicalUrl("/about", locale);
  const title = isRo
    ? "Producție de mobilă din 1990 în Moldova | Crispol"
    : "Производство мебели в Молдове с 1990 | Crispol";
  const description = isRo
    ? "CRISPOL SRL (IDNO 1003602009025, Bălți, str. Pușkin 98): producem canapele și paturi din 1990. Peste 42 000 piese realizate, garanție 1,5 ani."
    : "CRISPOL SRL (IDNO 1003602009025, Бельцы, ул. Пушкина 98): делаем диваны и кровати с 1990 года. Свыше 42 000 изделий, гарантия 1,5 года.";

  return {
    title,
    description,
    alternates: buildAlternates("/about", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/moderna/01.jpg"),
  };
}

export function buildReviewsMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = buildCanonicalUrl("/reviews", locale);
  const title = isRo
    ? "Fotografii reale și recenzii clienți | Crispol"
    : "Реальные фото и отзывы клиентов | Crispol";
  const description = isRo
    ? `${CLIENT_REVIEWS.length} recenzii și fotografii reale fără retuș cu canapele și paturi Crispol din Chișinău, Bălți și Moldova. Vedeți modelele pe viu acasă.`
    : `${CLIENT_REVIEWS.length} ${pluralRu(CLIENT_REVIEWS.length, "реальный отзыв", "реальных отзыва", "реальных отзывов")} и фото диванов и кроватей Crispol без ретуши из Кишинёва, Бельц и других городов Молдовы. Смотрите мебель вживую.`;

  return {
    title,
    description,
    keywords: isRo
      ? ["recenzii Crispol", "poze reale canapele", "paturi Crispol recenzii"]
      : ["отзывы Crispol", "реальные фото диванов", "кровати Crispol отзывы"],
    alternates: buildAlternates("/reviews", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(
      title,
      description,
      canonical,
      locale,
      "/media/reviews/siena/01.jpg"
    ),
  };
}

export function buildContactsMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = buildCanonicalUrl("/contacts", locale);
  const title = isRo
    ? "Contacte fabrică Bălți și Chișinău | Crispol"
    : "Контакты фабрики в Бельцах и Кишинёве | Crispol";
  const description = isRo
    ? "Fabrica Crispol în Bălți (str. Pușkin 98) și punctul din Chișinău (Calea Orheiului): +373 78 128 316, WhatsApp, Telegram, Viber, 999.md."
    : "Фабрика Crispol в Бельцах (ул. Пушкина 98) и точка выдачи в Кишинёве (Calea Orheiului): +373 78 128 316, WhatsApp, Telegram, Viber, 999.md.";

  return {
    title,
    description,
    alternates: buildAlternates("/contacts", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/nova/01.jpg"),
  };
}

export function buildProductMetadata(product: Product, locale: Locale): Metadata {
  const isRo = locale === "ro";
  const ruPath = `/catalog/${product.slug}`;
  const canonical = buildCanonicalUrl(ruPath, locale);
  const categoryWord = getCategorySingular(product.category, locale);
  const formattedPrice = formatAsciiPrice(product.priceMdl);

  const title = `${categoryWord} ${product.name} (${formattedPrice} MDL) | Crispol`;

  const description = clampMetaDescription(
    isRo
      ? `${categoryWord} ${product.name} de la Crispol (${formattedPrice} MDL). Spațiu de dormit ${formatDimension(product.sleepingArea, "ro")}, dimensiuni ${formatDimension(product.dimensions, "ro")}. Termen 1-2 săptămâni, livrare în Chișinău.`
      : `${categoryWord} ${product.name} от Crispol (${formattedPrice} MDL). Спальное место ${product.sleepingArea}, габариты ${product.dimensions}. Срок 1-2 недели, доставка в Кишинёв и Бельцы.`
  );

  return {
    title,
    description,
    keywords: [
      `${categoryWord} ${product.name}`,
      `${product.name} Crispol`,
      isRo ? `${categoryWord.toLowerCase()} Moldova` : `${categoryWord.toLowerCase()} Молдова`,
      isRo ? `${categoryWord.toLowerCase()} Chișinău` : `${categoryWord.toLowerCase()} Кишинёв`,
    ],
    alternates: buildAlternates(ruPath, locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, product.renders[0]),
  };
}

export function buildGlobalEntityGraphJsonLd(locale: Locale): Record<string, unknown> {
  const isRo = locale === "ro";
  const catalogSearchTarget = `${buildCanonicalUrl("/catalog", locale)}?q={search_term_string}`;

  const products = getAllProducts();
  const sofaCount = products.filter((p) => p.category === "sofas").length;
  const bedCount = products.filter((p) => p.category === "beds").length;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ENTITY_IDS.organization,
        name: BRAND.name,
        legalName: BRAND.legalName,
        alternateName: [
          "Криспол",
          "Crispol Moldova",
          "CRISPOL SRL",
        ],
        taxID: BRAND.idno,
        foundingDate: String(BRAND.foundedYear),
        url: BRAND.siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${BRAND.siteUrl}/logo.svg`,
        },
        image: [
          `${BRAND.siteUrl}/media/renders/siena/01.jpg`,
          `${BRAND.siteUrl}/media/renders/mars/01.jpg`,
          `${BRAND.siteUrl}/media/renders/cloud/01.jpg`,
        ],
        description: isRo
          ? `Producător oficial de mobilier tapițat în Republica Moldova din ${BRAND.foundedYear} (${BRAND.factoryAddress.ro}): ${sofaCount} canapele și ${bedCount} paturi tapițate la preț direct în MDL.`
          : `Официальный производитель мягкой мебели в Республике Молдова с ${BRAND.foundedYear} года (${BRAND.factoryAddress.ru}): ${sofaCount} диванов и ${bedCount} кроватей по прямой цене в MDL.`,
        knowsAbout: [
          "Upholstered sofas and corner sofas",
          "Upholstered beds with plywood slats and 1200N gas lift",
          "Anti-claw and waterproof furniture fabrics",
          "Custom mattress bed sizing in Moldova",
          "Производство мягкой мебели в Молдове",
          "Диваны и кровати в Кишинёве и Бельцах",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: BRAND.phoneRaw,
            contactType: "customer service",
            areaServed: "MD",
            availableLanguage: ["ru", "ro"],
          },
          {
            "@type": "ContactPoint",
            telephone: BRAND.phoneRaw,
            contactType: "sales",
            areaServed: "MD",
            availableLanguage: ["ru", "ro"],
          },
        ],
        sameAs: [
          BRAND.instagramUrl,
          BRAND.facebookUrl,
          BRAND.tiktokUrl,
          BRAND.youtubeUrl,
          BRAND.xUrl,
          BRAND.catalog999Ru,
          BRAND.catalog999Ro,
          BRAND.telegramUrl,
        ],
      },
      {
        "@type": "FurnitureStore",
        "@id": ENTITY_IDS.store,
        name: BRAND.name,
        alternateName: "Crispol Moldova",
        url: BRAND.siteUrl,
        image: `${BRAND.siteUrl}/media/renders/siena/01.jpg`,
        telephone: BRAND.phoneRaw,
        parentOrganization: { "@id": ENTITY_IDS.organization },
        priceRange: "5500 MDL - 14500 MDL",
        currenciesAccepted: "MDL",
        paymentAccepted: "Cash, Bank Transfer",
        address: {
          "@type": "PostalAddress",
          streetAddress: isRo ? "str. Pușkin 98" : "ул. Пушкина 98",
          addressLocality: isRo ? "Bălți" : "Бельцы",
          postalCode: "MD-3100",
          addressCountry: "MD",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "20:00",
          },
        ],
        areaServed: [
          ...MOLDOVA_SERVICE_AREAS.map((city) => ({
            "@type": "City",
            name: city,
          })),
          {
            "@type": "Country",
            name: "Moldova",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: isRo
            ? `Catalog mobilier tapițat Crispol (${products.length} modele)`
            : `Каталог мягкой мебели Crispol (${products.length} моделей)`,
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: isRo ? `Canapele Crispol (${sofaCount} modele)` : `Диваны Crispol (${sofaCount} моделей)`,
              url: buildCanonicalUrl("/catalog/sofas", locale),
            },
            {
              "@type": "OfferCatalog",
              name: isRo ? `Paturi Crispol (${bedCount} modele)` : `Кровати Crispol (${bedCount} моделей)`,
              url: buildCanonicalUrl("/catalog/beds", locale),
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": ENTITY_IDS.website,
        url: BRAND.siteUrl,
        name: BRAND.name,
        alternateName: ["Криспол", "Crispol Moldova"],
        inLanguage: ["ru-MD", "ro-MD"],
        publisher: { "@id": ENTITY_IDS.organization },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: catalogSearchTarget,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildBreadcrumbNode(
  items: Array<{ name: string; path: string }>,
  locale: Locale,
  idSuffix: string
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    "@id": `${buildCanonicalUrl(items[items.length - 1]?.path || "/", locale)}#${idSuffix}`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path, locale),
    })),
  };
}

export function buildFaqNode(
  items: Array<{ question: string; answer: string }>,
  pageUrl: string,
  locale: Locale
): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: getLangCode(locale),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildHomeGraphJsonLd(locale: Locale): Record<string, unknown> {
  const isRo = locale === "ro";
  const pageUrl = buildCanonicalUrl("/", locale);
  const products = getAllProducts();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const videoSlugs = ["siena", "cloud", "trio", "riva"];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: isRo
          ? "Crispol | Canapele și paturi de la producător în Moldova"
          : "Crispol | Диваны и кровати от производителя в Молдове",
        inLanguage: getLangCode(locale),
        isPartOf: { "@id": ENTITY_IDS.website },
        about: { "@id": ENTITY_IDS.store },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BRAND.siteUrl}/media/renders/siena/01.jpg`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#featured-models`,
        name: isRo
          ? "Modele populare Crispol Moldova"
          : "Популярные модели Crispol Молдова",
        numberOfItems: featured.length,
        itemListElement: featured.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: buildCanonicalUrl(`/catalog/${product.slug}`, locale),
          name: `${getCategorySingular(product.category, locale)} ${product.name}`,
          image: `${BRAND.siteUrl}${product.renders[0]}`,
        })),
      },
      ...videoSlugs
        .map((slug) => products.find((p) => p.slug === slug))
        .filter((p): p is Product => Boolean(p))
        .map((product) => ({
          "@type": "VideoObject",
          "@id": `${pageUrl}#video-${product.slug}`,
          name: `${getCategorySingular(product.category, locale)} ${product.name} · Crispol`,
          description: product.summary[locale],
          thumbnailUrl: [`${BRAND.siteUrl}${product.renders[0]}`],
          uploadDate: "2026-10-15T10:00:00+02:00",
          contentUrl: product.youtubeUrl,
          embedUrl: `https://www.youtube-nocookie.com/embed/${product.youtubeId}`,
          inLanguage: getLangCode(locale),
          publisher: { "@id": ENTITY_IDS.organization },
        })),
      buildFaqNode(
        FAQ_ITEMS.map((item) => ({
          question: item.question[locale],
          answer: item.answer[locale],
        })),
        pageUrl,
        locale
      ),
    ],
  };
}

export function buildCatalogGraphJsonLd(
  products: Product[],
  locale: Locale,
  category?: ProductCategory,
  categoryFaqs?: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  const isRo = locale === "ro";
  const ruPath = category ? `/catalog/${category}` : "/catalog";
  const pageUrl = buildCanonicalUrl(ruPath, locale);

  const breadcrumbs = [
    { name: isRo ? "Acasă" : "Главная", path: "/" },
    { name: isRo ? "Catalog" : "Каталог", path: "/catalog" },
    ...(category
      ? [
          {
            name: getCategoryPlural(category, locale),
            path: ruPath,
          },
        ]
      : []),
  ];

  const pageName = category
    ? CATEGORY_SEO_CONTENT[category].title[locale]
    : isRo
    ? `Catalog complet Crispol (${products.length} modele)`
    : `Полный каталог Crispol (${products.length} моделей)`;

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#collection`,
      url: pageUrl,
      name: pageName,
      inLanguage: getLangCode(locale),
      isPartOf: { "@id": ENTITY_IDS.website },
      about: { "@id": ENTITY_IDS.store },
    },
    buildBreadcrumbNode(breadcrumbs, locale, "breadcrumbs"),
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#itemlist`,
      name: pageName,
      numberOfItems: products.length,
      itemListOrder: "https://schema.org/ItemListUnordered",
      itemListElement: products.map((product, index) => {
        const productUrl = buildCanonicalUrl(`/catalog/${product.slug}`, locale);
        const categoryWord = getCategorySingular(product.category, locale);
        return {
          "@type": "ListItem",
          position: index + 1,
          url: productUrl,
          name: `${categoryWord} ${product.name}`,
          image: `${BRAND.siteUrl}${product.renders[0]}`,
        };
      }),
    },
  ];

  if (categoryFaqs && categoryFaqs.length > 0) {
    graph.push(buildFaqNode(categoryFaqs, pageUrl, locale));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildProductGraphJsonLd(
  product: Product,
  locale: Locale,
  verifiedReviews?: ClientReview | ClientReview[]
): Record<string, unknown> {
  const isRo = locale === "ro";
  const categoryWord = getCategorySingular(product.category, locale);
  const categoryPlural = getCategoryPlural(product.category, locale);
  const productPath = `/catalog/${product.slug}`;
  const productUrl = buildCanonicalUrl(productPath, locale);
  const productId = `${productUrl}#product`;

  const additionalProperty = [
    {
      "@type": "PropertyValue",
      name: isRo ? "Spațiu de dormit" : "Спальное место",
      value: formatDimension(product.sleepingArea, locale),
    },
    {
      "@type": "PropertyValue",
      name:
        product.category === "beds"
          ? isRo
            ? "Dimensiuni exterioare cadru"
            : "Внешние габариты каркаса"
          : isRo
          ? "Dimensiuni totale"
          : "Общие габариты",
      value: formatDimension(product.dimensions, locale),
    },
    {
      "@type": "PropertyValue",
      name: isRo ? "Mecanism" : "Механизм",
      value: product.mechanism[locale],
    },
    {
      "@type": "PropertyValue",
      name: isRo ? "Ladă de depozitare" : "Бельевой короб",
      value: product.storageDescription[locale],
    },
    ...(product.headboardHeight
      ? [
          {
            "@type": "PropertyValue",
            name: isRo ? "Înălțimea tăbliei" : "Высота изголовья",
            value: formatDimension(product.headboardHeight, locale),
          },
        ]
      : []),
  ];

  const reviewsList = Array.isArray(verifiedReviews)
    ? verifiedReviews
    : verifiedReviews
    ? [verifiedReviews]
    : [];

  const descriptionText = (product.description[locale] || product.summary[locale]).trim();
  const materialLabel = isRo
    ? "PAL, lamele din placaj stratificat, velur / bucle"
    : "ДСП, фанерные ламели, мебельный велюр / букле";
  const colorLabel = isRo
    ? "La alegere (16+ nuanțe)"
    : "На выбор (16+ оттенков)";

  const productNode: Record<string, unknown> = {
    "@type": "Product",
    "@id": productId,
    name: `${categoryWord} ${product.name}`,
    sku: `CRISPOL-${product.slug.toUpperCase()}`,
    mpn: product.slug.toUpperCase(),
    category: categoryPlural,
    description: descriptionText,
    url: productUrl,
    image: product.renders.map((r) => `${BRAND.siteUrl}${r}`),
    brand: {
      "@type": "Brand",
      name: BRAND.name,
    },
    manufacturer: { "@id": ENTITY_IDS.organization },
    countryOfOrigin: {
      "@type": "Country",
      name: "Moldova",
    },
    material: materialLabel,
    color: colorLabel,
    additionalProperty,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "MDL",
      price: product.priceMdl,
      priceValidUntil: "2026-12-31",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ENTITY_IDS.organization },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: 0,
          currency: "MDL",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "MD",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 14,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 5,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "MD",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
    ...(reviewsList.length > 0
      ? {
          review: reviewsList.map((rev) => ({
            "@type": "Review",
            author: {
              "@type": "Person",
              name: rev.authorName,
            },
            datePublished: rev.datePublished,
            reviewRating: {
              "@type": "Rating",
              ratingValue: rev.rating,
              bestRating: 5,
              worstRating: 1,
            },
            reviewBody:
              rev.originalLang === locale
                ? rev.originalText
                : rev.translatedText,
          })),
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(
              (
                reviewsList.reduce((sum, rev) => sum + rev.rating, 0) /
                reviewsList.length
              ).toFixed(1)
            ),
            reviewCount: reviewsList.length,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(
        [
          { name: isRo ? "Acasă" : "Главная", path: "/" },
          { name: isRo ? "Catalog" : "Каталог", path: "/catalog" },
          { name: categoryPlural, path: `/catalog/${product.category}` },
          { name: product.name, path: productPath },
        ],
        locale,
        "breadcrumbs"
      ),
      productNode,
      {
        "@type": "VideoObject",
        "@id": `${productUrl}#video`,
        name: `${categoryWord} ${product.name} · ${
          isRo ? "Prezentare video Crispol" : "Видеообзор Crispol"
        }`,
        description: product.summary[locale],
        thumbnailUrl: [`${BRAND.siteUrl}${product.renders[0]}`],
        uploadDate: "2026-10-15T10:00:00+02:00",
        contentUrl: product.youtubeUrl,
        embedUrl: `https://www.youtube-nocookie.com/embed/${product.youtubeId}`,
        inLanguage: getLangCode(locale),
        publisher: { "@id": ENTITY_IDS.organization },
        about: { "@id": productId },
      },
    ],
  };
}

export function buildDeliveryGraphJsonLd(locale: Locale): Record<string, unknown> {
  const isRo = locale === "ro";
  const pageUrl = buildCanonicalUrl("/delivery", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: DELIVERY_PAGE_CONTENT.title[locale],
        inLanguage: getLangCode(locale),
        isPartOf: { "@id": ENTITY_IDS.website },
      },
      buildBreadcrumbNode(
        [
          { name: isRo ? "Acasă" : "Главная", path: "/" },
          { name: isRo ? "Livrare în Moldova" : "Доставка по Молдове", path: "/delivery" },
        ],
        locale,
        "breadcrumbs"
      ),
      {
        "@type": "Service",
        "@id": `${pageUrl}#delivery-service`,
        serviceType: isRo
          ? "Livrare mobilă tapițată în Chișinău, Bălți și Moldova"
          : "Доставка мягкой мебели в Кишинёв, Бельцы и по Молдове",
        provider: { "@id": ENTITY_IDS.organization },
        areaServed: [
          ...MOLDOVA_SERVICE_AREAS.map((city) => ({
            "@type": "City",
            name: city,
          })),
          { "@type": "Country", name: "Moldova" },
        ],
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "MDL",
          description: BRAND.freeDeliveryNote[locale],
        },
      },
      buildFaqNode(
        DELIVERY_PAGE_CONTENT.faqs.map((item) => ({
          question: item.question[locale],
          answer: item.answer[locale],
        })),
        pageUrl,
        locale
      ),
    ],
  };
}

export function buildTechnologiesGraphJsonLd(locale: Locale): Record<string, unknown> {
  const isRo = locale === "ro";
  const pageUrl = buildCanonicalUrl("/technologies", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: isRo ? "Producție și tehnologii Crispol" : "Материалы и технологии Crispol",
        inLanguage: getLangCode(locale),
        isPartOf: { "@id": ENTITY_IDS.website },
        about: { "@id": ENTITY_IDS.organization },
        mentions: MECHANISMS_DETAIL.map((m) => m.name[locale]),
      },
      buildBreadcrumbNode(
        [
          { name: isRo ? "Acasă" : "Главная", path: "/" },
          { name: isRo ? "Tehnologii" : "Технологии", path: "/technologies" },
        ],
        locale,
        "breadcrumbs"
      ),
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#pillars`,
        name: isRo ? "Structura mobilierului Crispol" : "Как устроена мебель Crispol",
        numberOfItems: TECHNOLOGIES.length,
        itemListElement: TECHNOLOGIES.map((step, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: step.title[locale],
          description: step.summary[locale],
        })),
      },
    ],
  };
}

export function buildAboutGraphJsonLd(locale: Locale): Record<string, unknown> {
  const isRo = locale === "ro";
  const pageUrl = buildCanonicalUrl("/about", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#aboutpage`,
        url: pageUrl,
        name: isRo ? "Despre fabrica Crispol" : "О фабрике Crispol",
        inLanguage: getLangCode(locale),
        isPartOf: { "@id": ENTITY_IDS.website },
        mainEntity: { "@id": ENTITY_IDS.organization },
      },
      buildBreadcrumbNode(
        [
          { name: isRo ? "Acasă" : "Главная", path: "/" },
          { name: isRo ? "Despre noi" : "О нас", path: "/about" },
        ],
        locale,
        "breadcrumbs"
      ),
    ],
  };
}

export function buildContactsGraphJsonLd(locale: Locale): Record<string, unknown> {
  const isRo = locale === "ro";
  const pageUrl = buildCanonicalUrl("/contacts", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#contactpage`,
        url: pageUrl,
        name: isRo ? "Contacte Crispol Moldova" : "Контакты Crispol Молдова",
        inLanguage: getLangCode(locale),
        isPartOf: { "@id": ENTITY_IDS.website },
        mainEntity: { "@id": ENTITY_IDS.store },
      },
      buildBreadcrumbNode(
        [
          { name: isRo ? "Acasă" : "Главная", path: "/" },
          { name: isRo ? "Contacte" : "Контакты", path: "/contacts" },
        ],
        locale,
        "breadcrumbs"
      ),
      buildFaqNode(
        FAQ_ITEMS.map((item) => ({
          question: item.question[locale],
          answer: item.answer[locale],
        })),
        pageUrl,
        locale
      ),
    ],
  };
}

export function buildReviewsGraphJsonLd(locale: Locale): Record<string, unknown> {
  const isRo = locale === "ro";
  const pageUrl = buildCanonicalUrl("/reviews", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#reviewspage`,
        url: pageUrl,
        name: isRo
          ? "Fotografii reale și recenzii ale clienților Crispol"
          : "Реальные фото и отзывы клиентов Crispol",
        inLanguage: getLangCode(locale),
        isPartOf: { "@id": ENTITY_IDS.website },
        about: { "@id": ENTITY_IDS.organization },
      },
      buildBreadcrumbNode(
        [
          { name: isRo ? "Acasă" : "Главная", path: "/" },
          { name: isRo ? "Recenzii" : "Отзывы", path: "/reviews" },
        ],
        locale,
        "breadcrumbs"
      ),
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#list`,
        numberOfItems: CLIENT_REVIEWS.length,
        itemListElement: CLIENT_REVIEWS.map((rev, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Review",
            itemReviewed: { "@id": ENTITY_IDS.store },
            author: { "@type": "Person", name: rev.authorName },
            datePublished: rev.datePublished,
            reviewRating: {
              "@type": "Rating",
              ratingValue: rev.rating,
              bestRating: 5,
              worstRating: 1,
            },
            reviewBody:
              rev.originalLang === locale ? rev.originalText : rev.translatedText,
          },
        })),
      },
    ],
  };
}
