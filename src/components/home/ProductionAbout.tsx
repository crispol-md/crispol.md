import { Heading, More } from "@/components/ui/Signature";
import { HomeLifestyleBanner } from "./HomeLifestyleBanner";
import { BRAND } from "@/data/brand";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

export function ProductionAbout({ locale }: { locale: Locale }) {
  const ro = locale === "ro";
  return (
    <section id="about" className="sig-section sig-split sig-wrap">
      <div>
        <Heading
          label={(ro ? "Din " : "С ") + BRAND.foundedYear}
          title={ro ? "Atelierul din Bălți" : "Мастерская в Бельцах"}
        >
          <p>
            {ro
              ? "De la debitarea panourilor până la cusutul huselor și tapițare, toate etapele au loc în atelierul nostru. Livrăm mobila în toată Moldova."
              : "Здесь мы раскраиваем плиты, собираем каркасы, шьём чехлы и обиваем мебель. Готовые диваны и кровати доставляем по всей Молдове."}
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
