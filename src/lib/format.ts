import type { Locale, ProductCategory } from "@/types/catalog";

export function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `CR-${y}${m}${d}-${suffix}`;
}

export function formatPriceMdl(price: number): string {
  const formatted = Math.round(price)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${formatted} MDL`;
}

export function localizePath(path: string, targetLocale: Locale): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const stripped =
    cleanPath === "/ro" ? "/" : cleanPath.replace(/^\/ro(?=\/|$)/, "") || "/";

  if (targetLocale === "ro") {
    return stripped === "/" ? "/ro" : `/ro${stripped}`;
  }
  return stripped;
}

export function getCategoryLabel(category: ProductCategory, locale: Locale): string {
  if (category === "sofas") {
    return locale === "ro" ? "Canapea" : "Диван";
  }
  return locale === "ro" ? "Pat" : "Кровать";
}

export function formatDimension(value: string, locale: Locale): string {
  if (locale !== "ro") return value;
  return value.replace(/см/g, "cm").replace(/м/g, "m");
}
