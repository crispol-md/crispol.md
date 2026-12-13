import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Truck } from "lucide-react";
import { ConsultActionButton } from "@/components/ui/ConsultActionButton";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { Reveal } from "@/components/ui/MotionReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";
import { DELIVERY_PAGE_CONTENT } from "@/data/seo-content";
import { localizePath } from "@/lib/format";
import { buildDeliveryGraphJsonLd } from "@/lib/seo";
import type { Locale } from "@/types/catalog";

interface DeliveryPageViewProps {
  locale: Locale;
}

export function DeliveryPageView({ locale }: DeliveryPageViewProps) {
  const isRo = locale === "ro";
  const content = DELIVERY_PAGE_CONTENT;
  const deliveryLd = buildDeliveryGraphJsonLd(locale);
  const allProducts = getAllProducts();
  const sofaCount = allProducts.filter((p) => p.category === "sofas").length;
  const bedCount = allProducts.filter((p) => p.category === "beds").length;

  return (
    <>
      <JsonLd data={deliveryLd} />
      <div className="pb-16">
        <FullBleedBanner
          id="page-hero-banner"
          videoSrc={content.heroVideo}
          posterSrc={content.heroPoster}
          imageAlt={content.title[locale]}
          eyebrow={content.eyebrow[locale]}
          title={content.title[locale]}
          subtitle={content.subtitle[locale]}
          headingAs="h1"
          heightClassName="min-h-[340px] sm:min-h-[420px]"
          bottomSlot={
            <div className="flex flex-wrap gap-3">
              <Link
                href={localizePath("/catalog", locale)}
                className="glass-btn-white group inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-[14px] font-medium"
              >
                <span>{isRo ? "Deschide catalogul" : "Выбрать модель"}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <ConsultActionButton
                label={isRo ? "Verifică livrarea în orașul tău" : "Уточнить доставку в ваш город"}
              />
            </div>
          }
        />

        <div className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6 sm:pt-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-[#5A574F]"
          >
            <Link href={localizePath("/", locale)} className="hover:text-[#0F0F0F]">
              {isRo ? "Acasă" : "Главная"}
            </Link>
            <span>/</span>
            <span className="font-medium text-[#0F0F0F]">
              {isRo ? "Livrare în Moldova" : "Доставка по Молдове"}
            </span>
          </nav>

          {/* Delivery Zones */}
          <section aria-labelledby="delivery-zones-heading">
            <Reveal y={18}>
              <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
                {isRo ? "Geografia livrărilor" : "География доставки"}
              </span>
              <h2
                id="delivery-zones-heading"
                className="font-display mt-2 text-[28px] leading-tight font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[38px]"
              >
                {isRo
                  ? "De la atelierul din Bălți în Chișinău și toată Moldova"
                  : "С производства в Бельцах в Кишинёв и любой город Молдовы"}
              </h2>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {content.zones.map((zone, idx) => (
                <Reveal key={zone.title.ru} delay={idx * 0.06} y={18}>
                  <article className="glass-card-light flex h-full flex-col justify-between rounded-[22px] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#9A6344]/12 text-[#9A6344]">
                          <Truck className="h-4 w-4" />
                        </span>
                        <span className="glass-btn-light font-mono-tech rounded-full px-3 py-1 text-[11px] font-medium !text-[#9A6344]">
                          {typeof zone.badge === "string"
                            ? zone.badge
                            : zone.badge[locale]}
                        </span>
                      </div>
                      <h3 className="font-display mt-4 text-[22px] font-medium text-[#0F0F0F]">
                        {zone.title[locale]}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#0F0F0F]/85">
                        {zone.areas[locale]}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-[#0F0F0F]/8 pt-3 text-[13px] leading-relaxed text-[#5A574F]">
                      {zone.note[locale]}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* 4-Step Order -> Inspection Process */}
          <section aria-labelledby="delivery-steps-heading" className="cv-section mt-16">
            <h2
              id="delivery-steps-heading"
              className="font-display text-[28px] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[36px]"
            >
              {isRo ? "Cum decurge comanda și achitarea" : "Как проходит заказ и оплата"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {content.steps.map((step) => (
                <div
                  key={step.step}
                  className="glass-card-light rounded-[20px] p-5"
                >
                  <span className="font-mono-tech text-[12px] font-medium text-[#9A6344]">
                    {step.step}
                  </span>
                  <h3 className="font-display mt-2 text-[19px] font-medium text-[#0F0F0F]">
                    {step.title[locale]}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A574F]">
                    {step.desc[locale]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Official Warranty & Factory Verification Strip */}
          <section className="cv-section mt-14">
            <div className="glass-card-light grid gap-6 rounded-[24px] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-2 lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#9A6344]">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-mono-tech uppercase">
                    {BRAND.legalName} · IDNO {BRAND.idno}
                  </span>
                </div>
                <h2 className="font-display text-[24px] font-medium text-[#0F0F0F] sm:text-[30px]">
                  {isRo
                    ? "Garanție 1,5 ani, urcare 50 MDL/etaj și montaj 200-300 MDL"
                    : "Гарантия 1,5 года, подъём 50 MDL/этаж и сборка 200-300 MDL"}
                </h2>
                <p className="flex items-start gap-2 text-[14.5px] text-[#5A574F]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6344]" />
                  <span>
                    {BRAND.factoryAddress[locale]} · {BRAND.chisinauPickup[locale]} ·{" "}
                    {BRAND.workingHours[locale]} · {BRAND.phoneDisplay}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href={localizePath("/catalog/sofas", locale)}
                  className="glass-btn-dark inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[13.5px] font-medium"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isRo ? `Canapele (${sofaCount})` : `Диваны (${sofaCount})`}</span>
                </Link>
                <Link
                  href={localizePath("/catalog/beds", locale)}
                  className="glass-btn-light inline-flex min-h-[44px] items-center rounded-full px-5 text-[13.5px] font-medium"
                >
                  {isRo ? `Paturi (${bedCount})` : `Кровати (${bedCount})`}
                </Link>
              </div>
            </div>
          </section>

          {/* Delivery FAQs matching JSON-LD */}
          <section aria-labelledby="delivery-faq-heading" className="cv-section mt-14">
            <h2
              id="delivery-faq-heading"
              className="font-display text-[24px] font-medium text-[#0F0F0F] sm:text-[30px]"
            >
              {isRo ? "Întrebări despre livrare și achitare" : "Частые вопросы о доставке и оплате"}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {content.faqs.map((faq) => (
                <div
                  key={faq.question.ru}
                  className="glass-card-light rounded-[20px] p-5 sm:p-6"
                >
                  <h3 className="font-display text-[18px] font-medium text-[#0F0F0F]">
                    {faq.question[locale]}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5A574F]">
                    {faq.answer[locale]}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
