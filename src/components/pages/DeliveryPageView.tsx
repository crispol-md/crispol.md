import Image from "next/image";
import React from "react";
import { DeliveryStudy } from "@/components/ui/DeliveryStudy";
import { Heading, More } from "@/components/ui/Signature";
import { ConsultActionButton } from "@/components/ui/ConsultActionButton";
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
      <article className="sig-page sig-wrap">
        <div className="sig-row">
          <Heading
            page
            label={isRo ? "Moldova" : "Молдова"}
            title={isRo ? "Livrare și montaj" : "Доставка и сборка"}
          >
            <p>
              {isRo
                ? "În Bălți și Chișinău livrăm gratuit până la scară. Pentru alte adrese, confirmăm tariful pe traseu din Bălți."
                : "В Бельцах и Кишинёве до подъезда бесплатно. Для других городов уточним стоимость по маршруту из Бельц."}
            </p>
          </Heading>
          <div className="flex flex-wrap gap-5">
            <More href="#routes">{isRo ? "Tarife" : "Тарифы"}</More>
            <More href="#warranty">{isRo ? "Garanție" : "Гарантия"}</More>
          </div>
        </div>
        <DeliveryStudy locale={locale} />
        <div id="routes" className="sig-split sig-section items-start">
          <Heading title={isRo ? "Unde livrăm" : "Куда доставляем"}>
            <p>{content.subtitle[locale]}</p>
          </Heading>
          <div>
            <div className="sig-list">
              {content.zones.map((zone, i) => (
                <details key={zone.title.ru} open={i === 0}>
                  <summary>{zone.title[locale]}</summary>
                  <p>
                    <strong>{zone.badge[locale]}</strong>
                  </p>
                  <p>{zone.areas[locale]}</p>
                  <p>{zone.note[locale]}</p>
                </details>
              ))}
            </div>

            <div className="mt-6">
              <ConsultActionButton
                label={isRo ? "Întreabă despre livrare" : "Уточнить доставку"}
              />
            </div>
          </div>
        </div>
        <section className="sig-section">
          <Heading
            title={isRo ? "De la comandă la livrare" : "От заказа до доставки"}
          />
          <div className="sig-steps journey">
            {content.steps.map((step, i) => (
              <div key={step.step}>
                <div className="sig-frame">
                  <Image
                    fill
                    sizes="(max-width:600px) 42vw,22vw"
                    alt=""
                    src={
                      [
                        "/media/renders/cloud/02.jpg",
                        "/media/renders/siena/02.jpg",
                        "/media/renders/plana/03.jpg",
                        "/media/renders/trio/01.jpg",
                      ][i]
                    }
                  />
                </div>
                <span>{step.step}</span>
                <h3>{step.title[locale]}</h3>
                <p>{step.desc[locale]}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="warranty" className="sig-section sig-split">
          <div>
            <Heading
              label={BRAND.legalName + " · IDNO " + BRAND.idno}
              title={isRo ? "Garanție de 18 luni" : "Гарантия 18 месяцев"}
            >
              <p>
                {isRo
                  ? "Pentru structură și mecanisme, în condiții de utilizare atentă."
                  : "На конструкцию и механизмы при бережной эксплуатации."}
                <br />
                {BRAND.factoryAddress[locale]} · {BRAND.chisinauPickup[locale]}
                <br />
                {BRAND.workingHours[locale]} · {BRAND.phoneDisplay}
              </p>
            </Heading>
            <div className="flex gap-5 flex-wrap mt-4">
              <More href={localizePath("/catalog", locale)}>
                {isRo ? "Catalog" : "Каталог"}
              </More>
              <More href={localizePath("/catalog/sofas", locale)}>
                {isRo ? "Canapele" : "Диваны"} ({sofaCount})
              </More>
              <More href={localizePath("/catalog/beds", locale)}>
                {isRo ? "Paturi" : "Кровати"} ({bedCount})
              </More>
            </div>
          </div>
          <div className="sig-list">
            {content.faqs.map((faq) => (
              <details key={faq.question.ru}>
                <summary>{faq.question[locale]}</summary>
                <p>{faq.answer[locale]}</p>
              </details>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
