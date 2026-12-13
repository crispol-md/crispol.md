"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { CrispolMark } from "@/components/brand/CrispolLogo";
import {
  LiquidGlassWordmarkFooter,
  type GlassFooterLinkGroup,
} from "@/components/ui/liquid-glass-wordmark-footer";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";
import { localizePath } from "@/lib/format";

const FOOTER_SCENE_IMAGE = "/media/renders/nova/01.jpg";
const FOOTER_SCENE_OVERLAY = "rgba(16, 12, 9, 0.48)";

export function Footer() {
  const { locale, switchLocale } = useApp();
  const sceneRef = useRef<HTMLDivElement>(null);

  const isRo = locale === "ro";
  const allProducts = getAllProducts();
  const sofaCount = allProducts.filter((p) => p.category === "sofas").length;
  const bedCount = allProducts.filter((p) => p.category === "beds").length;
  const homeHref = localizePath("/", locale);
  const catalogHref = localizePath("/catalog", locale);
  const techHref = localizePath("/technologies", locale);
  const aboutHref = localizePath("/about", locale);
  const contactsHref = localizePath("/contacts", locale);
  const catalog999 = isRo ? BRAND.catalog999Ro : BRAND.catalog999Ru;

  const groups: GlassFooterLinkGroup[] = [
    {
      title: isRo ? "Catalog" : "Каталог",
      links: [
        { label: isRo ? `Toate ${allProducts.length} modele` : `Все ${allProducts.length} моделей`, href: catalogHref },
        {
          label: isRo ? `Canapele (${sofaCount})` : `Диваны (${sofaCount})`,
          href: `${catalogHref}/sofas`,
        },
        {
          label: isRo ? `Paturi (${bedCount})` : `Кровати (${bedCount})`,
          href: `${catalogHref}/beds`,
        },
      ],
    },
    {
      title: "Crispol",
      links: [
        { label: isRo ? "Tehnologii" : "Технологии", href: techHref },
        {
          label: isRo ? "Recenzii și poze" : "Отзывы и фото",
          href: localizePath("/reviews", locale),
        },
        {
          label: isRo ? "Livrare în Moldova" : "Доставка по Молдове",
          href: localizePath("/delivery", locale),
        },
        { label: isRo ? "Despre noi" : "О нас", href: aboutHref },
        { label: isRo ? "Contacte" : "Контакты", href: contactsHref },
      ],
    },
    {
      title: isRo ? "Contact & Social" : "Связь и соцсети",
      links: [
        { label: BRAND.phoneDisplay, href: BRAND.telHref },
        { label: "Telegram", href: BRAND.telegramUrl, external: true },
        { label: isRo ? "Bot Telegram (catalog)" : "Telegram-бот", href: BRAND.telegramBotUrl, external: true },
        { label: "WhatsApp", href: BRAND.whatsappUrl, external: true },
        { label: "Viber", href: BRAND.viberUrl, external: true },
        { label: "999.md", href: catalog999, external: true },
        { label: "Instagram", href: BRAND.instagramUrl, external: true },
        { label: "Facebook", href: BRAND.facebookUrl, external: true },
        { label: "TikTok", href: BRAND.tiktokUrl, external: true },
        { label: "YouTube", href: BRAND.youtubeUrl, external: true },
        { label: "X (Twitter)", href: BRAND.xUrl, external: true },
      ],
    },
  ];

  const handleCallbackSubmit = async (phoneValue: string) => {
    const cleanPhone = phoneValue.trim();
    if (cleanPhone.replace(/\D/g, "").length < 6) {
      throw new Error("Invalid phone");
    }

    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "callback",
        locale,
        customer: {
          name: isRo ? "Apel din subsol" : "Обратный звонок (футер)",
          phone: cleanPhone,
          contactMethod: "phone",
          comment: isRo
            ? "Solicitare din formularul de subsol (alegere stofă și dimensiuni)."
            : "Быстрая заявка из формы подвала на подбор ткани и размеров.",
        },
        items: [],
      }),
    });

    if (!res.ok) {
      throw new Error("Callback submission failed");
    }
  };

  return (
    <section
      id="contacts"
      className="relative mt-20 w-full overflow-x-clip sm:mt-28"
    >
      {/* Same-origin warm sunlit architectural backdrop sampled by WebGL 3D lettering */}
      <div
        ref={sceneRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src={FOOTER_SCENE_IMAGE}
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          quality={80}
          sizes="100vw"
          className="object-cover object-[50%_48%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16, 12, 9, 0.36) 0%, rgba(16, 12, 9, 0.52) 55%, rgba(12, 9, 7, 0.62) 100%)",
        }}
      />

      {/* >= 32px surrounding breathing space on desktop for elastic glass edges */}
      <div className="relative z-10 mx-auto max-w-[1264px] px-4 pt-12 pb-10 sm:px-10 sm:pt-20 sm:pb-14 lg:px-12">
        <LiquidGlassWordmarkFooter
          wordmark="Crispol"
          brand="Crispol"
          brandHref={homeHref}
          brandIcon={<CrispolMark className="h-[18px] w-auto" />}
          theme="dark"
          accent="#9A6344"
          glass={{
            blur: 14,
            opacity: 0.22,
            saturation: 1.35,
            edge: 0.85,
            distortion: 36,
            tint: "#eee9df",
          }}
          depth={0.3}
          motionIntensity={1}
          rippleStrength={1}
          cursorSize={32}
          showCursor={false}
          refractionImage={FOOTER_SCENE_IMAGE}
          refractionTargetRef={sceneRef}
          refractionOverlay={FOOTER_SCENE_OVERLAY}
          title={
            isRo
              ? "Mobilier direct de la atelierul din Bălți."
              : "Мебель напрямую с производства в Бельцах."
          }
          description={
            isRo
              ? `Din ${BRAND.foundedYear} în Moldova · ${BRAND.factoryAddress.ro} · Ridicare: ${BRAND.chisinauPickup.ro} · ${BRAND.phoneDisplay}`
              : `В Молдове с ${BRAND.foundedYear} года · ${BRAND.factoryAddress.ru} · Точка выдачи: ${BRAND.chisinauPickup.ru} · ${BRAND.phoneDisplay}`
          }
          groups={groups}
          inputType="tel"
          inputName="phone"
          inputPlaceholder="+373 78 ..."
          inputLabel={isRo ? "Număr de telefon" : "Номер телефона"}
          inputAutoComplete="tel"
          submitAriaLabel={isRo ? "Solicită apel" : "Заказать звонок"}
          subscriptionNote={
            isRo
              ? "Livrare gratuită până la scară în Bălți și Chișinău · Garanție 1,5 ani"
              : "Бесплатная доставка до подъезда в Бельцы и Кишинёв · Гарантия 1,5 года"
          }
          statusMessages={
            isRo
              ? {
                  pending: "Trimitem cererea...",
                  success: "Mulțumim! Revenim cu un apel în cel mai scurt timp.",
                  error: "Verificați numărul de telefon și încercați din nou.",
                }
              : {
                  pending: "Отправляем заявку...",
                  success: "Спасибо! Скоро перезвоним и уточним детали.",
                  error: "Проверьте номер телефона и повторите попытку.",
                }
          }
          onSubscribe={handleCallbackSubmit}
          copyright={
            isRo
              ? `© 2026 ${BRAND.legalName} · IDNO ${BRAND.idno} · Din ${BRAND.foundedYear}`
              : `© 2026 ${BRAND.legalName} · IDNO ${BRAND.idno} · С ${BRAND.foundedYear} года`
          }
          bottomRight={
            <div className="flex items-center gap-2">
              <span className="text-[11px] opacity-80">
                {isRo ? "Limba" : "Язык"}
              </span>
              <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 p-0.5 text-[11px] font-medium">
                <button
                  type="button"
                  data-footer-lang="ru"
                  onClick={() => switchLocale("ru")}
                  className={`rounded-full px-2.5 py-0.5 transition-colors ${
                    locale === "ru"
                      ? "bg-[#F7F5EE] text-[#0F0F0F]"
                      : "text-[#F7F5EE]/75 hover:text-[#F7F5EE]"
                  }`}
                >
                  RU
                </button>
                <button
                  type="button"
                  data-footer-lang="ro"
                  onClick={() => switchLocale("ro")}
                  className={`rounded-full px-2.5 py-0.5 transition-colors ${
                    locale === "ro"
                      ? "bg-[#F7F5EE] text-[#0F0F0F]"
                      : "text-[#F7F5EE]/75 hover:text-[#F7F5EE]"
                  }`}
                >
                  RO
                </button>
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}
