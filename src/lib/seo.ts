import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { CATALOG } from "@/data/catalog";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { FAQ_ITEMS } from "@/data/faq";
import { CATEGORY_SEO_CONTENT, DELIVERY_PAGE_CONTENT } from "@/data/seo-content";
import { MECHANISMS_DETAIL, TECHNOLOGIES } from "@/data/technologies";
import type { MoldovaTestimonial } from "@/data/testimonials";
import { localizePath } from "@/lib/format";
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

export function buildAlternates(ruPath: string, locale: Locale): Metadata["alternates"] {
  const normalizedRu = ruPath === "/" ? "" : ruPath;
  const ruUrl = `${BRAND.siteUrl}${normalizedRu}`;
  const roUrl = `${BRAND.siteUrl}/ro${normalizedRu}`;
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
  const canonical = isRo ? `${BRAND.siteUrl}/ro` : BRAND.siteUrl;
  const title = isRo
    ? "Crispol Moldova — Canapele și paturi de la producător în Chișinău și Bălți"
    : "Crispol Молдова — Диваны и кровати от производителя в Кишинёве и Бельцах";
  const description = isRo
    ? "Fabrica de mobilă moale Crispol (din 1997, Bălți): 31 de modele de canapele extensibile și paturi tapițate la preț direct în MDL. Stofe Anti-gheare, dimensiuni ±5 cm, livrare gratuită în Bălți și Chișinău."
    : "Мебельная фабрика Crispol (с 1997 года, Бельцы): 31 модель диванов и кроватей по прямой цене в MDL. Ткани Антикоготь, адаптация размеров ±5 см, бесплатная доставка в Кишинёв и Бельцы, оплата при получении.";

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
          "canapele extensibile la comandă",
          "stofă anti-gheare",
        ]
      : [
          "Crispol",
          "мягкая мебель Молдова",
          "диваны Кишинёв",
          "кровати с подъёмным механизмом Молдова",
          "мебельная фабрика Бельцы",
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
  const canonical = `${BRAND.siteUrl}${localizePath("/catalog", locale)}`;
  const title = isRo
    ? "Catalog mobilă moale Crispol Moldova — 14 canapele și 17 paturi (MDL)"
    : "Каталог мебели Crispol Молдова — 14 диванов и 17 кроватей в MDL";
  const description = isRo
    ? "Catalog complet Crispol: 31 de modele de canapele și paturi la preț direct de fabrică de la 5 500 MDL. Stofe Anti-gheare, pistoane 1200N, livrare în Chișinău și toată Moldova."
    : "Полный каталог фабрики Crispol: 31 модель диванов и кроватей по прямой цене от 5 500 MDL. Ткани Антикоготь, газлифт 1200N, доставка по Кишинёву и всей Молдове.";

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
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/giga/01.jpg"),
  };
}

export function buildCategoryMetadata(
  category: ProductCategory,
  locale: Locale
): Metadata {
  const isRo = locale === "ro";
  const content = CATEGORY_SEO_CONTENT[category];
  const canonical = `${BRAND.siteUrl}${localizePath(content.ruPath, locale)}`;

  const title =
    category === "sofas"
      ? isRo
        ? "Canapele în Moldova de la producător — 14 modele extensibile | Crispol"
        : "Диваны в Молдове от производителя — 14 моделей с доставкой в Кишинёв | Crispol"
      : isRo
      ? "Paturi tapițate cu ladă în Moldova — 17 modele 1200N | Crispol"
      : "Кровати с подъёмным механизмом в Молдове — 17 моделей | Crispol";

  const description =
    category === "sofas"
      ? isRo
        ? "Cumpără canapele extensibile Crispol în Chișinău și Moldova de la 5 500 la 14 500 MDL: Eurocarte, Pantograf, Delfin, stofe Anti-gheare, livrare gratuită în Bălți și Chișinău."
        : "Купить диваны в Молдове напрямую с фабрики Crispol от 5 500 до 14 500 MDL: Еврокнижка, Пантограф, Дельфин, ткань Антикоготь, бесплатная доставка в Кишинёв и Бельцы."
      : isRo
      ? "Paturi duble și single Crispol cu pistoane pe gaz 1200N și somieră ortopedică în Moldova de la 5 500 MDL. Dimensiuni 90×200 — 200×200 cm, livrare în Chișinău și toată țara."
      : "Двуспальные и односпальные мягкие кровати Crispol с газлифтом 1200N и бельевым коробом в Молдове от 5 500 MDL. Размеры 90×200 — 200×200 см, бесплатная доставка в Кишинёв и Бельцы.";

  const imagePath =
    category === "sofas"
      ? "/media/renders/giga/01.jpg"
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
  const canonical = `${BRAND.siteUrl}${localizePath("/delivery", locale)}`;
  const title = isRo
    ? "Livrare mobilă în Chișinău, Bălți și toată Moldova — Gratuit | Crispol"
    : "Доставка мебели в Кишинёв, Бельцы и по всей Молдове | Crispol";
  const description = isRo
    ? "Livrare gratuită a canapelelor și paturilor Crispol din Bălți în Chișinău și Bălți, transport în toate raioanele Moldovei, achitare la primire după verificare și garanție oficială."
    : "Бесплатная доставка диванов и кроватей с фабрики Crispol в Бельцах по Бельцам и в Кишинёв. Отправка по всей Молдове, оплата при получении после осмотра и гарантия.";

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
  const canonical = `${BRAND.siteUrl}${localizePath("/technologies", locale)}`;
  const title = isRo
    ? "Tehnologii Crispol — Stofe Anti-gheare 100 000+, pistoane 1200N, dimensiuni ±5 cm"
    : "Технологии Crispol — Ткани Антикоготь 100 000+, газлифт 1200N, размеры ±5 см";
  const description = isRo
    ? "Descoperă mecanismele Eurocarte, Pantograf, Delfin, pistoanele pe gaz 1200N și țesăturile Anti-gheare și Waterproof fabricate de Crispol în Moldova."
    : "Инженерный разбор мебели Crispol: механизмы трансформации Еврокнижка, Пантограф и Дельфин, газлифт 1200N, сравнение 4 тканей и изготовление с шагом ±5 см.";

  return {
    title,
    description,
    keywords: isRo
      ? ["stofe anti-gheare", "mecanism pantograf", "pistoane 1200N pat", "mobilă la comandă Moldova"]
      : ["ткань антикоготь Молдова", "механизм пантограф", "газлифт 1200N", "мебель по индивидуальным размерам"],
    alternates: buildAlternates("/technologies", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/alba/04.jpg"),
  };
}

export function buildAboutMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = `${BRAND.siteUrl}${localizePath("/about", locale)}`;
  const title = isRo
    ? "Despre fabrica Crispol — Producător de mobilier tapițat în Moldova din 1997"
    : "О фабрике Crispol — Производство мягкой мебели в Молдове с 1997 года";
  const description = isRo
    ? "F.P.C. CRISPOL S.R.L. (IDNO 1003602009025, Bălți): aproape 30 de ani de experiență în producția de canapele și paturi în Moldova, control al calității și livrare națională."
    : "F.P.C. CRISPOL S.R.L. (IDNO 1003602009025, Бельцы, ул. Пушкина 98А): с 1997 года производим мягкую мебель в Молдове с контролем качества и бесплатной доставкой в Кишинёв и Бельцы.";

  return {
    title,
    description,
    alternates: buildAlternates("/about", locale),
    robots: DEFAULT_ROBOTS,
    other: GEO_OTHER,
    ...buildSocialMetadata(title, description, canonical, locale, "/media/renders/moderna/01.jpg"),
  };
}

export function buildContactsMetadata(locale: Locale): Metadata {
  const isRo = locale === "ro";
  const canonical = `${BRAND.siteUrl}${localizePath("/contacts", locale)}`;
  const title = isRo
    ? "Contacte Crispol Moldova — Bălți, str. Pușkin 98A · +373 78 128 316"
    : "Контакты Crispol Молдова — Бельцы, ул. Пушкина 98А · +373 78 128 316";
  const description = isRo
    ? "Contactează fabrica Crispol în Bălți și Chișinău: +373 78 128 316, Telegram, WhatsApp, Viber, 999.md. Consultare dimensiuni și mostre de stofe."
    : "Свяжитесь с фабрикой Crispol (Бельцы и доставка по всей Молдове): +373 78 128 316, Telegram, WhatsApp, Viber, 999.md. Консультация по размерам и образцы тканей.";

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
  const canonical = `${BRAND.siteUrl}${localizePath(ruPath, locale)}`;
  const categoryWord = getCategorySingular(product.category, locale);

  const title = isRo
    ? `${categoryWord} ${product.name} — ${product.priceMdl} MDL | Crispol Moldova`
    : `${categoryWord} ${product.name} — ${product.priceMdl} MDL | Crispol Молдова`;

  const description = isRo
    ? `${categoryWord} ${product.name} de la fabrica Crispol Moldova. ${product.summary.ro} Dimensiuni: ${product.dimensions}, mecanism: ${product.mechanism.ro}. Preț: ${product.priceMdl} MDL, livrare gratuită în Bălți și Chișinău.`
    : `${categoryWord} ${product.name} от фабрики Crispol Молдова. ${product.summary.ru} Габариты: ${product.dimensions}, механизм: ${product.mechanism.ru}. Цена: ${product.priceMdl} MDL, бесплатная доставка в Кишинёв и Бельцы.`;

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
  const catalogSearchTarget = `${BRAND.siteUrl}${localizePath("/catalog", locale)}?q={search_term_string}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ENTITY_IDS.organization,
        name: BRAND.name,
        legalName: BRAND.legalName,
        alternateName: [
          "Crispol Moldova",
          "F.P.C. CRISPOL S.R.L.",
          "Мебельная фабрика Crispol",
          "Fabrica de mobilă Crispol",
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
          `${BRAND.siteUrl}/media/renders/giga/01.jpg`,
          `${BRAND.siteUrl}/media/renders/nova/01.jpg`,
        ],
        description: isRo
          ? "Producător oficial de mobilier tapițat în Republica Moldova din 1997 (Bălți, str. Pușkin 98A): 14 canapele și 17 paturi tapițate la preț direct în MDL."
          : "Официальный производитель мягкой мебели в Республике Молдова с 1997 года (Бельцы, ул. Пушкина 98А): 14 диванов и 17 мягких кроватей по прямой цене в MDL.",
        knowsAbout: [
          "Upholstered sofas and corner sofas",
          "Orthopedic upholstered beds with 1200N gas lift",
          "Anti-claw 100 000+ Martindale waterproof furniture fabrics",
          "Custom dimensions furniture manufacturing in Moldova",
          "Мебельная фабрика в Молдове",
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
        name: `${BRAND.name} Moldova`,
        url: BRAND.siteUrl,
        image: `${BRAND.siteUrl}/media/renders/siena/01.jpg`,
        telephone: BRAND.phoneRaw,
        parentOrganization: { "@id": ENTITY_IDS.organization },
        priceRange: "5500 MDL - 14500 MDL",
        currenciesAccepted: "MDL",
        paymentAccepted: "Cash, Bank Transfer",
        address: {
          "@type": "PostalAddress",
          streetAddress: isRo ? "str. Pușkin 98A" : "ул. Пушкина 98А",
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
            ],
            opens: "09:00",
            closes: "19:00",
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
            ? "Catalog mobilier tapițat Crispol (31 modele)"
            : "Каталог мягкой мебели Crispol (31 модель)",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: isRo ? "Canapele Crispol (14 modele)" : "Диваны Crispol (14 моделей)",
              url: `${BRAND.siteUrl}${localizePath("/catalog/sofas", locale)}`,
            },
            {
              "@type": "OfferCatalog",
              name: isRo ? "Paturi Crispol (17 modele)" : "Кровати Crispol (17 моделей)",
              url: `${BRAND.siteUrl}${localizePath("/catalog/beds", locale)}`,
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": ENTITY_IDS.website,
        url: BRAND.siteUrl,
        name: BRAND.name,
        alternateName: "Crispol Moldova",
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
    "@id": `${BRAND.siteUrl}${localizePath(items[items.length - 1]?.path || "/", locale)}#${idSuffix}`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BRAND.siteUrl}${localizePath(item.path, locale)}`,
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
  const pageUrl = `${BRAND.siteUrl}${localizePath("/", locale)}`;
  const featured = CATALOG.filter((p) => p.featured).slice(0, 8);
  const videoSlugs = ["nova", "siena", "cruz", "monza"];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: isRo
          ? "Crispol Moldova — Canapele și paturi de la producător"
          : "Crispol Молдова — Диваны и кровати от производителя",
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
          ? "Modele reprezentative Crispol Moldova"
          : "Популярные модели Crispol Молдова",
        numberOfItems: featured.length,
        itemListElement: featured.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${BRAND.siteUrl}${localizePath(`/catalog/${product.slug}`, locale)}`,
          name: `${getCategorySingular(product.category, locale)} ${product.name}`,
          image: `${BRAND.siteUrl}${product.renders[0]}`,
        })),
      },
      ...videoSlugs
        .map((slug) => CATALOG.find((p) => p.slug === slug))
        .filter((p): p is Product => Boolean(p))
        .map((product) => ({
          "@type": "VideoObject",
          "@id": `${pageUrl}#video-${product.slug}`,
          name: `${getCategorySingular(product.category, locale)} ${product.name} — Crispol`,
          description: product.summary[locale],
          thumbnailUrl: [`${BRAND.siteUrl}${product.renders[1] || product.renders[0]}`],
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
  const pageUrl = `${BRAND.siteUrl}${localizePath(ruPath, locale)}`;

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
    ? "Catalog complet Crispol — 31 de modele"
    : "Полный каталог Crispol — 31 модель";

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
        const productUrl = `${BRAND.siteUrl}${localizePath(`/catalog/${product.slug}`, locale)}`;
        const categoryWord = getCategorySingular(product.category, locale);
        return {
          "@type": "ListItem",
          position: index + 1,
          url: productUrl,
          name: `${categoryWord} ${product.name}`,
          item: {
            "@type": "Product",
            name: `${categoryWord} ${product.name}`,
            url: productUrl,
            image: `${BRAND.siteUrl}${product.renders[0]}`,
            brand: { "@type": "Brand", name: BRAND.name },
            offers: {
              "@type": "Offer",
              url: productUrl,
              priceCurrency: "MDL",
              price: product.priceMdl,
              availability: "https://schema.org/InStock",
            },
          },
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
  verifiedReview?: MoldovaTestimonial
): Record<string, unknown> {
  const isRo = locale === "ro";
  const categoryWord = getCategorySingular(product.category, locale);
  const categoryPlural = getCategoryPlural(product.category, locale);
  const productPath = `/catalog/${product.slug}`;
  const productUrl = `${BRAND.siteUrl}${localizePath(productPath, locale)}`;
  const productId = `${productUrl}#product`;

  const additionalProperty = [
    {
      "@type": "PropertyValue",
      name: isRo ? "Dimensiuni totale" : "Общие габариты",
      value: product.dimensions,
    },
    {
      "@type": "PropertyValue",
      name: isRo ? "Suprafață de dormit" : "Спальное место",
      value: product.sleepingArea,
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
            value: product.headboardHeight,
          },
        ]
      : []),
    {
      "@type": "PropertyValue",
      name: isRo ? "Adaptare la comandă" : "Индивидуальный размер",
      value: isRo ? "Pas ±5 cm la comandă" : "Шаг ±5 см на заказ",
    },
  ];

  const reviewText = verifiedReview
    ? verifiedReview.originalLang === locale
      ? verifiedReview.originalText
      : verifiedReview.translatedText
    : undefined;

  const productNode: Record<string, unknown> = {
    "@type": "Product",
    "@id": productId,
    name: `${categoryWord} ${product.name}`,
    sku: `CRISPOL-${product.slug.toUpperCase()}`,
    mpn: product.slug.toUpperCase(),
    category: categoryPlural,
    description: product.description[locale],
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
    material: FABRIC_TEXTURES.map((tex) => tex.name[locale]),
    color: FABRIC_COLORS.map((col) => col.name[locale]),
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
            minValue: 7,
            maxValue: 14,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "MD",
        returnPolicyCategory: "https://schema.org/MerchantReturnUnspecified",
      },
    },
    ...(verifiedReview && reviewText
      ? {
          review: {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: verifiedReview.authorName,
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: verifiedReview.rating,
              bestRating: 5,
              worstRating: 1,
            },
            reviewBody: reviewText,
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
        name: `${categoryWord} ${product.name} — ${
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
  const pageUrl = `${BRAND.siteUrl}${localizePath("/delivery", locale)}`;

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
  const pageUrl = `${BRAND.siteUrl}${localizePath("/technologies", locale)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: isRo ? "Tehnologii și materiale Crispol" : "Технологии и материалы Crispol",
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
        name: isRo ? "Tehnologii Crispol" : "Инженерные стандарты Crispol",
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
  const pageUrl = `${BRAND.siteUrl}${localizePath("/about", locale)}`;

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
  const pageUrl = `${BRAND.siteUrl}${localizePath("/contacts", locale)}`;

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
