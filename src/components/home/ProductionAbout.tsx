import { Heading, More } from "@/components/ui/Signature";
import { HomeLifestyleBanner } from "./HomeLifestyleBanner";
import { Origin } from "@/components/ui/Origin";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

export function ProductionAbout({ locale }: { locale: Locale }) {
  const ro = locale === "ro";
  return (
    <section id="about" className="sig-section sig-split sig-wrap">
      <div>
        <Heading
          label={<Origin locale={locale} />}
          title={ro ? "Atelierul din Bălți" : "Мастерская в Бельцах"}
        >
          <p>
            {ro
              ? "Aici croim husele, asamblăm cadrele și tapițăm mobilierul. Poți discuta direct cu noi despre dimensiunile patului sau despre nuanța stofei."
              : "Здесь мы собираем каркасы, шьём чехлы и обиваем мебель. С нами можно обсудить размер кровати под ваш матрас или попросить фото ткани при дневном свете."}
          </p>
        </Heading>
        <div className="mt-6">
          <More href={localizePath("/about", locale)}>
            {ro ? "Despre Crispol" : "О производстве"}
          </More>
        </div>
      </div>
      <HomeLifestyleBanner locale={locale} />
    </section>
  );
}
