import type { MetadataRoute } from "next";
import { BRAND } from "@/data/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND.name} — Мягкая мебель в Молдове`,
    short_name: BRAND.name,
    description:
      "Диваны и кровати Crispol напрямую с фабрики в Бельцах. Бесплатная доставка в Кишинёв и Бельцы, доставка по всей Молдове.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F5EE",
    theme_color: "#F7F5EE",
    icons: [
      {
        src: "/icon",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
