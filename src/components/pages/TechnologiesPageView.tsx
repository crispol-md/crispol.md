import Image from "next/image";
import { ConsultActionButton } from "@/components/ui/ConsultActionButton";
import { Heading, More } from "@/components/ui/Signature";
import { MaterialsSection } from "@/components/home/MaterialsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { UI_COPY } from "@/data/i18n";
import { MECHANISMS_DETAIL, TECHNOLOGIES } from "@/data/technologies";
import { localizePath } from "@/lib/format";
import { buildTechnologiesGraphJsonLd } from "@/lib/seo";
import type { Locale } from "@/types/catalog";

export function TechnologiesPageView({ locale }: { locale: Locale }) {
  const ro = locale === "ro";
  const copy = UI_COPY[locale].pages.technologies;
  return (
    <article className="sig-page sig-engineering">
      <JsonLd data={buildTechnologiesGraphJsonLd(locale)} />
      <div className="sig-wrap sig-split">
        <div>
          <Heading
            page
            label={ro ? "Tehnologii" : "Технологии"}
            title={ro ? "Sub tapițerie" : "Под обивкой"}
          >
            <p>
              {ro
                ? "Cum alegi structura, mecanismul și stofa potrivită pentru mobilierul tău."
                : "Каркас, механизмы и ткани. Разберитесь в деталях до выбора модели."}
            </p>
          </Heading>
          <div className="flex flex-wrap gap-6 mt-6">
            <More href="#fabrics">{ro ? "Stofe" : "Ткани"}</More>
            <More href="#mechanisms">{ro ? "Mecanisme" : "Механизмы"}</More>
          </div>
        </div>
        <video
          className="sig-clip"
          controls
          playsInline
          preload="none"
          muted
          poster="/media/clips/tech-architecture-poster.jpg"
          src="/media/clips/tech-architecture.mp4"
          aria-label={copy.title}
        />
      </div>
      <MaterialsSection locale={locale} library />
      <section className="sig-wrap sig-section sig-split">
        <div className="sig-frame">
          <Image
            src={TECHNOLOGIES[0].image}
            alt={TECHNOLOGIES[0].alt[locale]}
            fill
            sizes="(max-width:820px) 92vw,48vw"
          />
        </div>
        <Heading label="01" title={TECHNOLOGIES[0].title[locale]}>
          <p>
            {TECHNOLOGIES[0].summary[locale]} {TECHNOLOGIES[0].detail[locale]}
          </p>
          <div className="mt-5">
            <More href={localizePath("/catalog/riva", locale)}>Riva</More>
          </div>
        </Heading>
      </section>
      <section className="sig-wrap sig-section sig-split" id="mechanisms">
        <div>
          <Heading label="02" title={ro ? "Mecanisme" : "Механизмы"}>
            <p>{TECHNOLOGIES[1].detail[locale]}</p>
          </Heading>
          <div className="sig-list mt-6">
            {MECHANISMS_DETAIL.map((mech) => (
              <details key={mech.id}>
                <summary>{mech.name[locale]}</summary>
                <p>
                  {mech.category[locale]} · {mech.spec[locale]}
                </p>
                <p>{mech.summary[locale]}</p>
                <p>
                  {mech.bestFor[locale]} · {mech.durability[locale]} ·{" "}
                  {mech.comfort[locale]}
                </p>
              </details>
            ))}
          </div>
        </div>
        <div>
          <div className="sig-frame">
            <Image
              src={TECHNOLOGIES[1].image}
              alt={TECHNOLOGIES[1].alt[locale]}
              fill
              sizes="(max-width:820px) 92vw,48vw"
            />
          </div>
          <More href={localizePath("/catalog/alba", locale)}>Alba</More>
        </div>
      </section>
      <section className="sig-wrap sig-section sig-split">
        <video
          className="sig-clip"
          muted
          controls
          playsInline
          preload="none"
          src="/media/clips/kitten-anticlaw.mp4"
          poster="/media/clips/kitten-anticlaw-poster.jpg"
          aria-label={TECHNOLOGIES[2].alt[locale]}
        />
        <Heading
          label="03"
          title={ro ? "Cu animale acasă" : "Если дома питомцы"}
        >
          <p>{TECHNOLOGIES[2].detail[locale]}</p>
          <p>
            {ro
              ? "Scenă ilustrativă. Verifică proprietățile stofei alese înainte de comandă."
              : "Ролик иллюстративный. Свойства конкретной ткани уточните до заказа."}
          </p>
          <More href="#fabrics">
            {ro ? "Compară stofele" : "Сравнить ткани"}
          </More>
        </Heading>
      </section>
      <section className="sig-wrap sig-section sig-split">
        <Heading label="04" title={TECHNOLOGIES[3].title[locale]}>
          <p>{TECHNOLOGIES[3].detail[locale]}</p>
          <p>{copy.customBody}</p>
          <div className="flex flex-wrap gap-6 mt-5">
            <More href={localizePath("/catalog", locale)}>
              {copy.ctaCatalog}
            </More>
            <ConsultActionButton label={copy.ctaConsult} />
          </div>
        </Heading>
        <video
          className="sig-clip"
          controls
          playsInline
          muted
          preload="none"
          src="/media/clips/cat-bedroom.mp4"
          poster="/media/clips/cat-bedroom-poster.jpg"
          aria-label={copy.customTitle}
        />
      </section>
      <section className="sig-wrap sig-section">
        <Heading label="05" title={TECHNOLOGIES[4].title[locale]}>
          <p>{TECHNOLOGIES[4].detail[locale]}</p>
        </Heading>
        <More href={localizePath("/about", locale)}>
          {ro ? "Despre noi" : "О нас"}
        </More>
      </section>
    </article>
  );
}
