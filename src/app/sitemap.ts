import type { MetadataRoute } from "next";
import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const products = getAllProducts();

  const staticPaths = [
    { path: "", priority: 1, freq: "weekly" as const },
    { path: "/catalog", priority: 0.92, freq: "weekly" as const },
    { path: "/technologies", priority: 0.85, freq: "monthly" as const },
    { path: "/about", priority: 0.82, freq: "monthly" as const },
    { path: "/contacts", priority: 0.82, freq: "monthly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((item) => {
    const ruUrl = `${BRAND.siteUrl}${item.path}`;
    const roUrl = `${BRAND.siteUrl}/ro${item.path}`;
    const alternates = {
      languages: {
        ru: ruUrl,
        ro: roUrl,
      },
    };
    return [
      {
        url: ruUrl,
        lastModified: now,
        changeFrequency: item.freq,
        priority: item.priority,
        alternates,
      },
      {
        url: roUrl,
        lastModified: now,
        changeFrequency: item.freq,
        priority: Number((item.priority - 0.05).toFixed(2)),
        alternates,
      },
    ];
  });

  const productEntries: MetadataRoute.Sitemap = products.flatMap((product) => {
    const ruUrl = `${BRAND.siteUrl}/catalog/${product.slug}`;
    const roUrl = `${BRAND.siteUrl}/ro/catalog/${product.slug}`;
    const alternates = {
      languages: {
        ru: ruUrl,
        ro: roUrl,
      },
    };
    return [
      {
        url: ruUrl,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates,
      },
      {
        url: roUrl,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates,
      },
    ];
  });

  return [...staticEntries, ...productEntries];
}
