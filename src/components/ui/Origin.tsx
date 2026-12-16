import { BRAND } from "@/data/brand";
import type { Locale } from "@/types/catalog";

// Keep the origin in plain text until the country mark has usage approval.
export function Origin({ locale }: { locale: Locale }) {
  return (
    <span data-origin="MD">
      {locale === "ro"
        ? `Fabricat în Moldova · Din ${BRAND.foundedYear}`
        : `Сделано в Молдове · С ${BRAND.foundedYear} года`}
    </span>
  );
}
