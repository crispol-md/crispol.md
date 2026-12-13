import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, MapPin, Truck } from "lucide-react";
import { MoldovaTestimonialsMap } from "@/components/home/MoldovaTestimonialsMap";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { MountReveal } from "@/components/ui/MountReveal";
import { Reveal, RevealMedia } from "@/components/ui/MotionReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND } from "@/data/brand";
import { getProductBySlug } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import { MAP_REVIEWS } from "@/data/reviews";
import { localizePath } from "@/lib/format";
import { buildAboutGraphJsonLd } from "@/lib/seo";
import type { Locale, TestimonialProductMeta } from "@/types/catalog";

const LIFESTYLE_GALLERY = [
  {
    src: "/media/renders/plana/05.jpg",
    slug: "plana",
    name: "Plana",
    tagRu: "Утреннее тепло семьи",
    tagRo: "Căldura dimineților în familie",
  },
  {
    src: "/media/renders/nova/04.jpg",
    slug: "nova",
    name: "Nova",
    tagRu: "Игры с детьми",
    tagRo: "Joacă alături de copii",
  },
  {
    src: "/media/renders/neo/04.jpg",
    slug: "neo",
    name: "Neo",
    tagRu: "Уют с питомцем",
    tagRo: "Confort cu animalul de companie",
  },
  {
    src: "/media/renders/riva/06.jpg",
    slug: "riva",
    name: "Riva",
    tagRu: "Запас прочности",
    tagRo: "Rezistență pentru joacă",
  },
  {
    src: "/media/renders/luna/04.jpg",
    slug: "luna",
    name: "Luna",
    tagRu: "Сказки перед сном",
    tagRo: "Povești înainte de somn",
  },
  {
    src: "/media/renders/vesta/04.jpg",
    slug: "vesta",
    name: "Vesta",
    tagRu: "Ткани Антикоготь",
    tagRo: "Stofe Anti-gheare",
  },
];

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const t = UI_COPY[locale];
  const copy = t.pages.about;
  const isRo = locale === "ro";
  const catalogHref = localizePath("/catalog", locale);
  const contactsHref = localizePath("/contacts", locale);

  const productMetaBySlug: Record<string, TestimonialProductMeta> = {};
  for (const item of MAP_REVIEWS) {
    const product = getProductBySlug(item.productSlug);
    if (product) {
      productMetaBySlug[product.slug] = {
        slug: product.slug,
        name: product.name,
        category: product.category,
        priceMdl: product.priceMdl,
      };
    }
  }

  const aboutLd = buildAboutGraphJsonLd(locale);

  return (
    <>
      <JsonLd data={aboutLd} />
      <div>
      {/* Full-Bleed Emotional Video Hero */}
      <FullBleedBanner
        id="page-hero-banner"
        videoSrc="/media/clips/mom-toddler.mp4"
        posterSrc="/media/clips/mom-toddler-poster.jpg"
        imageAlt={copy.title}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        headingAs="h1"
        heightClassName="min-h-[460px] sm:min-h-[540px] lg:min-h-[580px]"
        bottomSlot={
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {t.home.aboutStats.map((stat, idx) => (
              <MountReveal
                key={stat.label}
                delay={0.34 + idx * 0.06}
                y={14}
                duration={0.52}
                className="glass-dark rounded-[18px] px-4 py-3.5 text-white"
              >
                <span className="font-display block text-[26px] font-medium tracking-[-0.03em] sm:text-[32px]">
                  {stat.value}
                </span>
                <span className="mt-0.5 block text-[12px] text-white/85 sm:text-[13px]">
                  {stat.label}
                </span>
              </MountReveal>
            ))}
          </div>
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6 sm:pt-16">
        {/* 1997–2026 Factory Heritage & Official Company Credentials */}
        <section className="grid gap-6 lg:grid-cols-12">
          <Reveal y={22} className="lg:col-span-7">
            <div className="glass-card-light h-full rounded-[24px] p-6 sm:p-8">
              <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
                {isRo ? "1990 - 2026 · Peste 30 de ani de experiență" : "1990 - 2026 · Более 30 лет опыта"}
              </span>
              <h2 className="font-display mt-2 text-[28px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[34px]">
                {isRo
                  ? "De la atelierul din Bălți până la case din toată Moldova"
                  : "От цеха в Бельцах до тысяч квартир по всей Молдове"}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F]">
                {isRo
                  ? "Facem mobilier tapițat din 1990 (înregistrare oficială CRISPOL SRL în 1997). Peste 30 de ani am crescut prin recomandări directe și puncte locale de vânzare: clienții care au luat mobilier acum 15-20 de ani revin la noi. Controlăm întregul ciclu la Bălți: debitare PAL/PFL, asamblare carcasă, croitorie, tapițare și transport propriu, fără adaosul saloanelor scumpe din Chișinău."
                  : "Мы делаем мягкую мебель с 1990 года (официальная регистрация CRISPOL SRL в 1997 году). Более 30 лет работали по сарафанному радио и через локальные точки продаж: к нам возвращаются клиенты, которые брали мебель 15 и 20 лет назад. Полный цикл держим в Бельцах: распил, сборка каркаса, пошив чехлов, обивка и своя доставка без наценок дорогих кишинёвских салонов."}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} y={22} className="lg:col-span-5">
            <div className="glass-card-light h-full rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#9A6344]">
                <Building2 className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.08em] uppercase">
                  {isRo ? "Date oficiale ale companiei" : "Официальные реквизиты"}
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-[14px]">
                <div className="border-b border-[#0F0F0F]/10 pb-2.5">
                  <dt className="text-[11px] text-[#5A574F] uppercase">
                    {isRo ? "Companie" : "Юридическое лицо"}
                  </dt>
                  <dd className="font-display mt-0.5 text-[18px] font-medium text-[#0F0F0F]">
                    {BRAND.legalName}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-3 border-b border-[#0F0F0F]/10 pb-2.5">
                  <div>
                    <dt className="text-[11px] text-[#5A574F] uppercase">IDNO</dt>
                    <dd className="font-mono-tech mt-0.5 font-medium text-[#0F0F0F]">
                      {BRAND.idno}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#5A574F] uppercase">
                      {isRo ? "Experiență" : "Опыт и регистрация"}
                    </dt>
                    <dd className="font-mono-tech mt-0.5 font-medium text-[#0F0F0F]">
                      {isRo
                        ? `Din ${BRAND.foundedYear} (reg. ${BRAND.registeredYear})`
                        : `С ${BRAND.foundedYear} (рег. ${BRAND.registeredYear})`}
                    </dd>
                  </div>
                </div>
                <div className="border-b border-[#0F0F0F]/10 pb-2.5">
                  <dt className="text-[11px] text-[#5A574F] uppercase">
                    {isRo ? "Producție și salon" : "Производство и салон"}
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-[#0F0F0F]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9A6344]" />
                    <span>{BRAND.factoryAddress[locale]}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#5A574F] uppercase">
                    {isRo ? "Punct ridicare și depozitare Chișinău" : "Точка выдачи и хранения в Кишинёве"}
                  </dt>
                  <dd className="mt-0.5 text-[#5A574F]">{BRAND.chisinauPickup[locale]}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </section>

        {/* 4 Production Stages */}
        <section className="cv-section mt-20">
          <Reveal y={18}>
            <h2 className="font-display text-[30px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
              {copy.stagesTitle}
            </h2>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {copy.stages.map((stage, i) => (
              <Reveal
                key={stage.step}
                y={20}
                delay={i * 0.07}
                duration={0.6}
                className="glass-card-light rounded-[20px] p-6"
              >
                <span className="font-mono-tech text-[13px] font-medium text-[#9A6344]">
                  {stage.step}
                </span>
                <h3 className="font-display mt-2 text-[22px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5A574F]">
                  {stage.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Chișinău Reviews Map */}
      <MoldovaTestimonialsMap locale={locale} productMetaBySlug={productMetaBySlug} />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Moldova Delivery & Warranty Banner */}
        <Reveal y={20}>
          <section className="glass-card-light mt-20 rounded-[24px] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="glass-btn-light inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium !text-[#9A6344]">
                  <Truck className="h-4 w-4" />
                  <span>Bălți · Chișinău · Moldova</span>
                </div>
                <h2 className="font-display mt-4 text-[28px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[36px]">
                  {copy.deliveryTitle}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#0F0F0F]/85 sm:text-[16px]">
                  {copy.deliveryBody}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={catalogHref}
                  className="glass-btn-dark group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium"
                >
                  <span>{copy.ctaCatalog}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={contactsHref}
                  className="glass-btn-light inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#9A6344]" />
                  <span>{copy.ctaContacts}</span>
                </Link>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal y={18} className="mt-20 mb-6 flex items-end justify-between gap-4">
          <h2 className="font-display text-[28px] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]">
            {isRo ? "Viață fericită pe mobilierul Crispol" : "Счастливые моменты на мебели Crispol"}
          </h2>
        </Reveal>
      </div>

      {/* Edge-to-Edge Real Family Life Full-Bleed Mosaic */}
      <section className="cv-section grid w-full grid-cols-1 gap-1.5 bg-[#F7F5EE] sm:grid-cols-2 lg:grid-cols-3">
        {LIFESTYLE_GALLERY.map((item, idx) => (
          <RevealMedia key={item.slug} delay={(idx % 3) * 0.07} y={20}>
            <Link
              href={localizePath(`/catalog/${item.slug}`, locale)}
              className="group relative block aspect-[16/10] overflow-hidden bg-[#1D1B18]"
            >
              <Image
                src={item.src}
                alt={`${item.name} · ${isRo ? item.tagRo : item.tagRu}`}
                fill
                quality={90}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent"
              />
              <div className="glass-dark absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-white">
                <span className="font-display text-[14px]">{item.name}</span>
                <span className="text-white/50">·</span>
                <span className="text-white/90">{isRo ? item.tagRo : item.tagRu}</span>
              </div>
            </Link>
          </RevealMedia>
        ))}
      </section>
    </div>
    </>
  );
}
