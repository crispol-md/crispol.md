import { BedAnatomy } from "@/components/ui/BedAnatomy";
import { Film } from "@/components/ui/Film";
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
                ? "Cum se extinde canapeaua, unde încape lenjeria și ce stofă să alegi dacă ai o pisică."
                : "Как раскладывается диван, где хранить бельё и какую ткань выбрать, если дома кошка."}
            </p>
          </Heading>
          <div className="flex flex-wrap gap-6 mt-6">
            <More href="#fabrics">{ro ? "Stofe" : "Ткани"}</More>
            <More href="#mechanisms">{ro ? "Mecanisme" : "Механизмы"}</More>
          </div>
        </div>
        <Film
          name="tech-architecture"
          title={copy.title}
          locale={locale}
          priority
        />
      </div>
      <MaterialsSection locale={locale} library />
      <section className="sig-wrap sig-section sig-split">
        <BedAnatomy locale={locale} />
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
        <Film
          name="kitten-anticlaw"
          title={TECHNOLOGIES[2].alt[locale]}
          locale={locale}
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
        <Film name="cat-bedroom" title={copy.customTitle} locale={locale} />
      </section>
      <section className="sig-wrap sig-section sig-split">
        <div className="sig-frame">
          <Image
            fill
            sizes="(max-width:820px) 92vw,45vw"
            src={TECHNOLOGIES[4].image}
            alt={TECHNOLOGIES[4].alt[locale]}
          />
        </div>
        <div>
          <Heading label="05" title={TECHNOLOGIES[4].title[locale]}>
            <p>{TECHNOLOGIES[4].detail[locale]}</p>
          </Heading>
          <More href={localizePath("/about", locale)}>
            {ro ? "Despre noi" : "О нас"}
          </More>
        </div>
      </section>
    </article>
  );
}
