import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@/app/globals.css";
import { CrispolLogo } from "@/components/brand/CrispolLogo";
import { BRAND } from "@/data/brand";
import { fontVariablesClassName } from "@/lib/fonts";

export const viewport: Viewport = {
  themeColor: "#F7F5EE",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: "404 — Страница не найдена | Crispol Moldova",
  description:
    "Запрашиваемая страница не найдена. Перейдите в каталог диванов и кроватей Crispol в Молдове.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="ru" className={fontVariablesClassName}>
      <body className="min-h-screen bg-[#F7F5EE] text-[#0F0F0F] antialiased">
        <main className="mx-auto flex min-h-screen max-w-[1200px] flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
          <Link href="/" aria-label="Crispol" className="mb-8 text-[#0F0F0F]">
            <CrispolLogo className="h-4 w-auto" />
          </Link>
          <div className="glass-card-light max-w-lg rounded-[24px] p-8 sm:p-10">
            <span className="font-mono-tech text-[12px] tracking-[0.06em] text-[#9A6344] uppercase">
              404 · Pagina nu a fost găsită / Страница не найдена
            </span>
            <h1 className="font-display mt-3 text-[30px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[36px]">
              Такой модели или страницы нет
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F]">
              Откройте каталог Crispol — там собрана 31 модель диванов и кроватей с
              доставкой по всей Молдове.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <Link
                href="/catalog"
                className="glass-btn-dark inline-flex min-h-[46px] items-center justify-center rounded-full px-6 text-[14px] font-medium"
              >
                Открыть каталог (RU)
              </Link>
              <Link
                href="/ro/catalog"
                className="glass-btn-light inline-flex min-h-[46px] items-center justify-center rounded-full px-6 text-[14px] font-medium"
              >
                Catalog (RO)
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
