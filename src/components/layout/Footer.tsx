"use client";

import { useState } from "react";
import Link from "next/link";
import { CrispolLogo } from "@/components/brand/CrispolLogo";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";
import { localizePath } from "@/lib/format";

export function Footer() {
  const { locale, switchLocale } = useApp();
  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");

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

  const groups = [
    {
      title: isRo ? "Catalog" : "Каталог",
      links: [
        {
          label: isRo
            ? `Catalog (${allProducts.length})`
            : `Каталог (${allProducts.length})`,
          href: catalogHref,
        },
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
        { label: isRo ? "Stofe" : "Ткани", href: techHref + "#fabrics" },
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
        { label: "WhatsApp", href: BRAND.whatsappUrl, external: true },
        { label: "Telegram", href: BRAND.telegramUrl, external: true },
        {
          label: isRo ? "Bot Telegram (catalog)" : "Telegram-бот",
          href: BRAND.telegramBotUrl,
          external: true,
        },
        { label: "Viber", href: BRAND.viberUrl, external: true },
        { label: BRAND.phoneDisplay, href: BRAND.telHref },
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
    <footer id="contacts" className="sig-end">
      <div className="sig-split">
        <div>
          <h2 className="sig-title">
            {isRo ? "Mobilier din Bălți" : "Мебель из Бельц"}
          </h2>
          <p>
            {BRAND.factoryAddress[locale]} · {BRAND.phoneDisplay}
            <br />
            {isRo ? "Ridicare" : "Самовывоз"} · {BRAND.chisinauPickup[locale]}
          </p>
        </div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (status === "pending") return;
            const form = e.currentTarget;
            setStatus("pending");
            try {
              await handleCallbackSubmit(
                String(new FormData(form).get("phone")),
              );
              form.reset();
              setStatus("success");
            } catch {
              setStatus("error");
            }
          }}
        >
          <label htmlFor="footer-phone">
            {isRo
              ? "Lasă-ne numărul tău de telefon"
              : "Оставьте номер для обратного звонка"}
          </label>
          <div>
            <input
              id="footer-phone"
              type="tel"
              name="phone"
              required
              autoComplete="tel"
              placeholder="+373"
            />
            <button disabled={status === "pending"} className="sig-button">
              {status === "pending"
                ? isRo
                  ? "Trimitem…"
                  : "Отправляем…"
                : isRo
                  ? "Solicită apel"
                  : "Заказать звонок"}
            </button>
          </div>
          <p role="status">
            {status === "success"
              ? isRo
                ? "Cerere trimisă"
                : "Заявка отправлена"
              : status === "error"
                ? isRo
                  ? "Verifică numărul și încearcă din nou."
                  : "Проверьте номер и попробуйте ещё раз."
                : isRo
                  ? "Livrare gratuită până la scară în Bălți și Chișinău · Garanție 1,5 ani"
                  : "Бесплатная доставка до подъезда в Бельцах и Кишинёве · Гарантия 1,5 года"}
          </p>
        </form>
      </div>
      <nav>
        {groups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(({ label, href }) =>
              href.startsWith("/") ? (
                <Link key={label} href={href}>
                  {label}
                </Link>
              ) : (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              ),
            )}
          </div>
        ))}
      </nav>
      <div className="sig-row">
        <Link href={homeHref} aria-label="Crispol">
          <CrispolLogo className="w-40" />
        </Link>
        <span>
          © 2026 {BRAND.legalName} · IDNO {BRAND.idno} · {isRo ? "Din" : "С"}{" "}
          {BRAND.foundedYear}
        </span>
        <div>
          {(["ru", "ro"] as const).map((lang) => (
            <button
              key={lang}
              className="size-11"
              data-footer-lang={lang}
              aria-pressed={locale === lang}
              onClick={() => switchLocale(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
