import type { MetadataRoute } from "next";
import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";

const LAST_MODIFIED = "2026-12-10T00:00:00.000Z";

export default function sitemap(): MetadataRoute.Sitemap {
  const products = getAllProducts();

  const staticPaths = [
    {
      path: "",
      priority: 1,
      freq: "weekly" as const,
      images: [
        `${BRAND.siteUrl}/media/renders/siena/01.jpg`,
        `${BRAND.siteUrl}/media/renders/giga/01.jpg`,
        `${BRAND.siteUrl}/media/renders/nova/01.jpg`,
      ],
    },
    {
      path: "/catalog",
      priority: 0.94,
      freq: "weekly" as const,
      images: [`${BRAND.siteUrl}/media/renders/giga/01.jpg`],
    },
    {
      path: "/catalog/sofas",
      priority: 0.92,
      freq: "weekly" as const,
      images: [`${BRAND.siteUrl}/media/renders/giga/01.jpg`],
    },
    {
      path: "/catalog/beds",
      priority: 0.92,
      freq: "weekly" as const,
      images: [`${BRAND.siteUrl}/media/renders/siena/01.jpg`],
    },
    {
      path: "/delivery",
      priority: 0.88,
      freq: "monthly" as const,
      images: [`${BRAND.siteUrl}/media/clips/family-story-poster.jpg`],
    },
    {
      path: "/technologies",
      priority: 0.85,
      freq: "monthly" as const,
      images: [`${BRAND.siteUrl}/media/renders/alba/04.jpg`],
    },
    {
      path: "/about",
      priority: 0.84,
      freq: "monthly" as const,
      images: [`${BRAND.siteUrl}/media/renders/moderna/01.jpg`],
    },
    {
      path: "/contacts",
      priority: 0.84,
      freq: "monthly" as const,
      images: [`${BRAND.siteUrl}/media/renders/nova/01.jpg`],
    },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((item) => {
    const ruUrl = `${BRAND.siteUrl}${item.path}`;
    const roUrl = `${BRAND.siteUrl}/ro${item.path}`;
    const alternates = {
      languages: {
        "ru-MD": ruUrl,
        "ro-MD": roUrl,
        ru: ruUrl,
        ro: roUrl,
        "x-default": ruUrl,
      },
    };
    return [
      {
        url: ruUrl,
        lastModified: LAST_MODIFIED,
        changeFrequency: item.freq,
        priority: item.priority,
        images: item.images,
        alternates,
      },
      {
        url: roUrl,
        lastModified: LAST_MODIFIED,
        changeFrequency: item.freq,
        priority: Number((item.priority - 0.04).toFixed(2)),
        images: item.images,
        alternates,
      },
    ];
  });

  const productEntries: MetadataRoute.Sitemap = products.flatMap((product) => {
    const ruUrl = `${BRAND.siteUrl}/catalog/${product.slug}`;
    const roUrl = `${BRAND.siteUrl}/ro/catalog/${product.slug}`;
    const images = product.renders.map((r) => `${BRAND.siteUrl}${r}`);
    const alternates = {
      languages: {
        "ru-MD": ruUrl,
        "ro-MD": roUrl,
        ru: ruUrl,
        ro: roUrl,
        "x-default": ruUrl,
      },
    };
    const ruTitle = `${product.category === "sofas" ? "Диван" : "Кровать"} ${product.name} — Crispol`;
    const roTitle = `${product.category === "sofas" ? "Canapea" : "Pat"} ${product.name} — Crispol`;

    return [
      {
        url: ruUrl,
        lastModified: LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.82,
        images,
        videos: [
          {
            title: ruTitle,
            thumbnail_loc: `${BRAND.siteUrl}${product.renders[0]}`,
            description: product.summary.ru,
            player_loc: `https://www.youtube-nocookie.com/embed/${product.youtubeId}`,
          },
        ],
        alternates,
      },
      {
        url: roUrl,
        lastModified: LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.82,
        images,
        videos: [
          {
            title: roTitle,
            thumbnail_loc: `${BRAND.siteUrl}${product.renders[0]}`,
            description: product.summary.ro,
            player_loc: `https://www.youtube-nocookie.com/embed/${product.youtubeId}`,
          },
        ],
        alternates,
      },
    ];
  });

  return [...staticEntries, ...productEntries];
}
