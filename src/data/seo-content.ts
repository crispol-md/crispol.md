import type { LocalizedText, ProductCategory } from "@/types/catalog";

export interface SeoFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface CategorySeoContent {
  category: ProductCategory;
  ruPath: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  breadcrumbLabel: LocalizedText;
  heroVideo: string;
  heroPoster: string;
  guideEyebrow: LocalizedText;
  guideTitle: LocalizedText;
  guideBody: LocalizedText;
  highlights: Array<{
    badge: string;
    title: LocalizedText;
    desc: LocalizedText;
  }>;
  faqs: SeoFaqItem[];
}

export const CATEGORY_SEO_CONTENT: Record<ProductCategory, CategorySeoContent> = {
  sofas: {
    category: "sofas",
    ruPath: "/catalog/sofas",
    eyebrow: {
      ru: "Диваны Crispol · Молдова",
      ro: "Canapele Crispol · Moldova",
    },
    title: {
      ru: "Диваны от производителя в Молдове — 14 моделей",
      ro: "Canapele de la producător în Moldova — 14 modele",
    },
    subtitle: {
      ru: "Прямые, угловые и компактные диваны для ежедневного сна с механизмами Еврокнижка, Пантограф и Дельфин, тканями Антикоготь и бесплатной доставкой в Бельцы и Кишинёв.",
      ro: "Canapele drepte, colțare și modele compacte pentru somn zilnic cu mecanisme Eurocarte, Pantograf și Delfin, stofe Anti-gheare și livrare gratuită în Bălți și Chișinău.",
    },
    breadcrumbLabel: {
      ru: "Диваны",
      ro: "Canapele",
    },
    heroVideo: "/media/clips/couple-chess.mp4",
    heroPoster: "/media/clips/couple-chess-poster.jpg",
    guideEyebrow: {
      ru: "Инженерный гид по выбору дивана",
      ro: "Ghid tehnic pentru alegerea canapelei",
    },
    guideTitle: {
      ru: "Как выбрать диван в Молдове без салонной переплаты",
      ro: "Cum alegi o canapea în Moldova fără adaos comercial",
    },
    guideBody: {
      ru: "Все 14 моделей диванов Crispol собираются на собственной фабрике F.P.C. CRISPOL S.R.L. в Бельцах (ул. Пушкина 98А) с 1997 года. Выбирайте прямые флагманы Giga, Nova и Orion для просторной гостиной, угловой Cruz или компактные Klick, Luna и Scandi — с адаптацией габаритов с шагом ±5 см.",
      ro: "Toate cele 14 modele de canapele Crispol sunt produse la fabrica proprie F.P.C. CRISPOL S.R.L. din Bălți (str. Pușkin 98A) din 1997. Alegeți modelele ample Giga, Nova și Orion pentru living, colțarul Cruz sau compactele Klick, Luna și Scandi — cu adaptarea dimensiunilor cu pas de ±5 cm.",
    },
    highlights: [
      {
        badge: "5 500 — 14 500 MDL",
        title: {
          ru: "Механизмы на каждый день",
          ro: "Mecanisme pentru uz zilnic",
        },
        desc: {
          ru: "Еврокнижка, шаговый Пантограф («Тик-Так», 0% трения по паркету), выкатной Дельфин и Клик-Кляк с ровным спальным местом до 2.60 × 1.65 м.",
          ro: "Eurocarte, Pantograf pas cu pas (fără frecare pe parchet), Delfin și Clic-Clac cu suprafață dreaptă de dormit până la 2.60 × 1.65 m.",
        },
      },
      {
        badge: "100 000+ Martindale",
        title: {
          ru: "Ткани Антикоготь и Waterproof",
          ro: "Stofe Anti-gheare și Waterproof",
        },
        desc: {
          ru: "Велюр Soft Touch, скульптурное букле, рогожка Nordic и плотный микровелюр Антикоготь в 10 базовых оттенках и 50+ вариантах обивки.",
          ro: "Velur Soft Touch, bucle, stofă Nordic și microfibră densă Anti-gheare în 10 nuanțe de bază și peste 50 de opțiuni.",
        },
      },
      {
        badge: "0 MDL · Кишинёв и Бельцы",
        title: {
          ru: "Доставка и оплата после осмотра",
          ro: "Livrare și achitare după verificare",
        },
        desc: {
          ru: "Бесплатная доставка собственным транспортом с фабрики в Бельцах в Кишинёв и по Бельцам, оплата при получении после проверки дивана дома.",
          ro: "Livrare gratuită de la fabrică în Bălți și Chișinău, achitare la primire doar după verificarea canapelei acasă.",
        },
      },
    ],
    faqs: [
      {
        question: {
          ru: "Сколько стоят диваны Crispol в Молдове?",
          ro: "Cât costă canapelele Crispol în Moldova?",
        },
        answer: {
          ru: "Прямая цена фабрики — от 5 500 MDL за компактный диван-кровать Klick до 14 500 MDL за флагманскую модель Nova с полноценным двуспальным местом 1.85 × 2.00 м.",
          ro: "Prețul direct de fabrică pornește de la 5 500 MDL pentru modelul compact Klick până la 14 500 MDL pentru modelul Nova cu zonă de dormit de 1.85 × 2.00 m.",
        },
      },
      {
        question: {
          ru: "Какой диван выбрать для ежедневного сна и с защитой паркета?",
          ro: "Ce canapea este recomandată pentru somn zilnic fără a zgâria parchetul?",
        },
        answer: {
          ru: "Для ежедневного сна подходят модели с шаговым механизмом Пантограф (сиденье перешагивает по дуге без трения о пол), а также усиленная Еврокнижка и выкатные модели Giga, Nova и Orion.",
          ro: "Pentru somn zilnic recomandăm modelele cu mecanism Pantograf pas cu pas (care nu atinge parchetul), precum și modelele Eurocarte sau extensibile Giga, Nova și Orion.",
        },
      },
      {
        question: {
          ru: "Можно ли заказать диван в ткани Антикоготь или по своим размерам?",
          ro: "Pot comanda o canapea cu stofă Anti-gheare sau la dimensiuni individuale?",
        },
        answer: {
          ru: "Да. Любой из 14 диванов можно изготовить в микровелюре Антикоготь (100 000+ циклов Мартиндейла), букле, рогожке или велюре, а также скорректировать длину и глубину с шагом от 5 см.",
          ro: "Da. Orice canapea dintre cele 14 modele poate fi realizată în stofă Anti-gheare (100 000+ Martindale), bucle, rogojină sau velur, cu ajustarea dimensiunilor de la 5 cm.",
        },
      },
      {
        question: {
          ru: "Сколько стоит доставка дивана в Кишинёв и другие города Молдовы?",
          ro: "Cât costă livrarea unei canapele în Chișinău și în alte orașe din Moldova?",
        },
        answer: {
          ru: "Доставка в Кишинёв и Бельцы полностью бесплатная (0 MDL). В Орхей, Унгены, Кагул, Сороки, Комрат и другие районы Молдовы привозим собственным транспортом фабрики.",
          ro: "Livrarea în Chișinău și Bălți este gratuită (0 MDL). Livrăm cu transport propriu și în Orhei, Ungheni, Cahul, Soroca, Comrat și toate raioanele Moldovei.",
        },
      },
    ],
  },
  beds: {
    category: "beds",
    ruPath: "/catalog/beds",
    eyebrow: {
      ru: "Кровати Crispol · Молдова",
      ro: "Paturi Crispol · Moldova",
    },
    title: {
      ru: "Мягкие кровати с подъёмным механизмом — 17 моделей",
      ro: "Paturi tapițate cu mecanism de ridicare — 17 modele",
    },
    subtitle: {
      ru: "Двуспальные и односпальные мягкие кровати с газлифтом 1200N, ортопедическими буковыми ламелями и глубоким бельевым коробом — доставка по всей Молдове.",
      ro: "Paturi duble și single tapițate cu pistoane pe gaz 1200N, somieră ortopedică din fag și ladă amplă de depozitare — livrare în toată Moldova.",
    },
    breadcrumbLabel: {
      ru: "Кровати",
      ro: "Paturi",
    },
    heroVideo: "/media/clips/cat-bedroom.mp4",
    heroPoster: "/media/clips/cat-bedroom-poster.jpg",
    guideEyebrow: {
      ru: "Конструктив кроватей Crispol",
      ro: "Construcția paturilor Crispol",
    },
    guideTitle: {
      ru: "Надёжные мягкие кровати под любой матрас и планировку",
      ro: "Paturi tapițate solide pentru orice saltea și dormitor",
    },
    guideBody: {
      ru: "В каталоге 17 моделей: 14 двуспальных кроватей (Siena, Alba, Riva, Domino, Verona, Plana, Moderna и др.) и 3 односпальные модели (Lineo, Urban, Loft) для детских и подростковых комнат. Прочный каркас не скрипит и комплектуется ортопедической рамой и ящиком под всей площадью.",
      ro: "Catalogul include 17 modele: 14 paturi duble (Siena, Alba, Riva, Domino, Verona, Plana, Moderna etc.) și 3 modele single (Lineo, Urban, Loft) pentru camere de tineret. Carcasa rigidă nu scârțâie și include somieră ortopedică și spațiu complet de depozitare.",
    },
    highlights: [
      {
        badge: "Газлифт 1200N",
        title: {
          ru: "Плавный подъём и буковые ламели",
          ro: "Ridicare lină și lamele din fag",
        },
        desc: {
          ru: "Пневматический механизм 1200N компенсирует вес тяжёлого ортопедического матраса и открывает вместительный бельевой короб одним движением.",
          ro: "Pistoanele pneumatice 1200N preiau greutatea saltelei ortopedice și deschid fără efort lada încăpătoare de sub pat.",
        },
      },
      {
        badge: "90×200 — 200×200 см",
        title: {
          ru: "Адаптация размера и высоты изголовья",
          ro: "Adaptare dimensiuni și înălțime tăblie",
        },
        desc: {
          ru: "Изготавливаем кровати под матрасы 90×200, 140×200, 160×200, 180×200 и 200×200 см, а также корректируем высоту мягкой спинки с шагом ±5 см.",
          ro: "Fabricăm paturi pentru saltele 90×200, 140×200, 160×200, 180×200 și 200×200 cm și ajustăm înălțimea tăbliei moi cu pas de ±5 cm.",
        },
      },
      {
        badge: "5 500 — 9 700 MDL",
        title: {
          ru: "Прямая цена без посредников",
          ro: "Preț direct de fabrică în MDL",
        },
        desc: {
          ru: "Односпальные и двуспальные кровати с гарантией производителя F.P.C. CRISPOL S.R.L., бесплатной доставкой в Бельцы и Кишинёв и оплатой после осмотра.",
          ro: "Paturi single și duble cu garanție oficială F.P.C. CRISPOL S.R.L., livrare gratuită în Bălți și Chișinău și plată la primire.",
        },
      },
    ],
    faqs: [
      {
        question: {
          ru: "Сколько стоят кровати с подъёмным механизмом в Crispol?",
          ro: "Care este prețul paturilor cu mecanism de ridicare Crispol?",
        },
        answer: {
          ru: "Стоимость двуспальных моделей начинается от 5 500 MDL (Moderna, Ligna) до 9 700 MDL (Domino); флагманская линейка с газлифтом 1200N и мягким изголовьем (Siena, Riva, Verona, Linea, Como) — 9 500 MDL, односпальные Lineo/Urban/Loft — 6 000 MDL.",
          ro: "Prețul paturilor duble începe de la 5 500 MDL (Moderna, Ligna) până la 9 700 MDL (Domino); gama cu pistoane 1200N și tăblie moale (Siena, Riva, Verona, Linea, Como) este 9 500 MDL, iar paturile single Lineo/Urban/Loft — 6 000 MDL.",
        },
      },
      {
        question: {
          ru: "Выдержит ли подъёмный механизм тяжёлый ортопедический матрас?",
          ro: "Susține mecanismul de ridicare o saltea ortopedică grea?",
        },
        answer: {
          ru: "Да. Мы комплектуем кровати усиленными газлифтами на 1200 Ньютон и цельнометаллической рамой с ортопедическими буковыми ламелями — матрас поднимается плавно и фиксируется в верхнем положении.",
          ro: "Da. Folosim pistoane pneumatice de 1200 Newton și somieră metalică cu lamele elastice din fag, care ridică lin și susțin în siguranță orice saltea.",
        },
      },
      {
        question: {
          ru: "Какие размеры спального места можно заказать?",
          ro: "Ce dimensiuni ale spațiului de dormit pot fi comandate?",
        },
        answer: {
          ru: "Базовый стандарт для двуспальных кроватей — 160 × 200 см (для односпальных 90 × 200 или 105 × 200 см), при этом на производстве собираем любой вариант: 140×200, 180×200 или 200×200 см, с корректировкой общих габаритов под простенки.",
          ro: "Standardul de bază pentru paturi duble este 160 × 200 cm (single 90 × 200 sau 105 × 200 cm), iar la fabrică executăm și 140×200, 180×200 sau 200×200 cm, cu ajustarea gabaritului exterior.",
        },
      },
      {
        question: {
          ru: "Есть ли у кроватей мягкие борта, безопасные для детей, и ткань от когтей животных?",
          ro: "Există paturi cu margini moi sigure pentru copii și stofă anti-gheare?",
        },
        answer: {
          ru: "Да, модели Linea, Siena, Plana и односпальные Lineo/Urban/Loft имеют полностью мягкие скруглённые царги, а любая кровать может быть выполнена в плотной ткани Антикоготь или моющемся велюре.",
          ro: "Da, modelele Linea, Siena, Plana și paturile single Lineo/Urban/Loft au laterale complet capitonate, iar orice model poate fi tapițat cu stofă Anti-gheare sau velur ușor de curățat.",
        },
      },
    ],
  },
};

export const DELIVERY_PAGE_CONTENT = {
  eyebrow: {
    ru: "Логистика и сервис · Молдова",
    ro: "Logistică și livrare · Moldova",
  },
  title: {
    ru: "Бесплатная доставка мебели в Бельцы и Кишинёв и отправка по всей Молдове",
    ro: "Livrare gratuită în Bălți și Chișinău și transport în toată Moldova",
  },
  subtitle: {
    ru: "Собственный транспорт фабрики F.P.C. CRISPOL S.R.L. привозит диваны и кровати напрямую из Бельц, помогает занести и собрать, а оплата за стандартные модели — только после осмотра.",
    ro: "Transportul propriu al fabricii F.P.C. CRISPOL S.R.L. livrează direct din Bălți în toată Moldova, iar achitarea modelelor standard se face doar după verificare acasă.",
  },
  heroVideo: "/media/clips/family-story.mp4",
  heroPoster: "/media/clips/family-story-poster.jpg",
  zones: [
    {
      badge: "0 MDL",
      title: {
        ru: "Кишинёв и пригород",
        ro: "Chișinău și suburbii",
      },
      areas: {
        ru: "Ботаника, Центр, Буюканы, Рышкановка, Чеканы, Телецентр, Старая Почта, Скулянка, Дурлешты, Ставчены, Кодру.",
        ro: "Botanica, Centru, Buiucani, Rîșcani, Ciocana, Telecentru, Poșta Veche, Sculeni, Durlești, Stăuceni, Codru.",
      },
      note: {
        ru: "Бесплатная доставка собственным транспортом с фабрики. Срок изготовления 7–14 рабочих дней.",
        ro: "Livrare gratuită cu transport propriu direct de la fabrică. Termen de execuție 7–14 zile lucrătoare.",
      },
    },
    {
      badge: "0 MDL",
      title: {
        ru: "Бельцы (муниципий и фабрика)",
        ro: "Bălți (municipiu și fabrică)",
      },
      areas: {
        ru: "Все районы мун. Бельцы, а также личный осмотр моделей и подбор живых тканей на ул. Пушкина 98А (Пн–Сб 09:00–19:00).",
        ro: "Toate sectoarele mun. Bălți și vizitarea showroomului de pe str. Pușkin 98A (Lun–Sâm 09:00–19:00).",
      },
      note: {
        ru: "Бесплатная доставка по городу или самовывоз с фабрики по предварительной договорённости.",
        ro: "Livrare gratuită în oraș sau ridicare direct de la fabrică.",
      },
    },
    {
      badge: {
        ru: "По всей стране",
        ro: "Național MD",
      },
      title: {
        ru: "Все города и районы Молдовы",
        ro: "Toate orașele și raioanele Moldovei",
      },
      areas: {
        ru: "Орхей, Унгены, Сорока, Единец, Дрокия, Флорешты, Фалешты, Сынжерей, Страшены, Яловены, Хынчешты, Каушаны, Кагул, Комрат.",
        ro: "Orhei, Ungheni, Soroca, Edineț, Drochia, Florești, Fălești, Sîngerei, Strășeni, Ialoveni, Hîncești, Căușeni, Cahul, Comrat.",
      },
      note: {
        ru: "Стоимость регионального рейса прозрачно согласуется менеджером заранее при оформлении заказа.",
        ro: "Costul exact al transportului regional este comunicat transparent înainte de confirmare.",
      },
    },
  ],
  steps: [
    {
      step: "01",
      title: {
        ru: "Заявка и проверка размеров",
        ro: "Comandă și verificare dimensiuni",
      },
      desc: {
        ru: "Выбираете модель в каталоге или просите изменить габариты на ±5 см. Менеджер присылает фото и видео тканей при дневном свете и уточняет ширину проёмов и лифта.",
        ro: "Alegeți modelul sau solicitați ajustarea cu ±5 cm. Managerul trimite imagini cu stofa la lumină naturală și verifică accesul în apartament.",
      },
    },
    {
      step: "02",
      title: {
        ru: "Производство в Бельцах (7–14 дней)",
        ro: "Producție la Bălți (7–14 zile)",
      },
      desc: {
        ru: "Мастера F.P.C. CRISPOL S.R.L. собирают каркас, устанавливают механизм и обивают мебель выбранной тканью. Многие ходовые модели изготавливаются ещё быстрее.",
        ro: "Echipa F.P.C. CRISPOL S.R.L. asamblează carcasa, montează mecanismul și tapițează modelul ales.",
      },
    },
    {
      step: "03",
      title: {
        ru: "Доставка в удобный день",
        ro: "Livrare la data stabilită",
      },
      desc: {
        ru: "Согласовываем точное время приезда машины в Кишинёв, Бельцы или ваш город по Молдове. Водитель звонит заранее перед прибытием.",
        ro: "Stabilim intervalul exact de livrare în Chișinău, Bălți sau în raionul dumneavoastră, cu apel prealabil.",
      },
    },
    {
      step: "04",
      title: {
        ru: "Осмотр дома и оплата при получении",
        ro: "Verificare acasă și plată la primire",
      },
      desc: {
        ru: "На стандартные модели оплата в MDL происходит уже после того, как вы проверили швы, оттенок обивки и плавность раскладывания. Выдаём официальную гарантию.",
        ro: "Pentru modelele standard achitați în MDL abia după verificarea cusăturilor, nuanței și a mecanismului, primind certificat de garanție.",
      },
    },
  ],
  faqs: [
    {
      question: {
        ru: "Действительно ли доставка в Кишинёв бесплатная?",
        ro: "Livrarea în Chișinău este cu adevărat gratuită?",
      },
      answer: {
        ru: "Да, доставка мебели Crispol с фабрики в Бельцах в Кишинёв (все 8 секторов) и по Бельцам — 0 MDL.",
        ro: "Da, livrarea mobilierului Crispol de la fabrica din Bălți către Chișinău (toate sectoarele) și în Bălți costă 0 MDL.",
      },
    },
    {
      question: {
        ru: "Нужна ли предоплата перед заказом дивана или кровати?",
        ro: "Este necesar avans la comanda unei canapele sau a unui pat?",
      },
      answer: {
        ru: "Нет, на стандартные модели каталога предоплата не требуется — вы оплачиваете заказ в леях (MDL) при получении после личного осмотра. Для нестандартных индивидуальных размеров условия согласуются отдельно.",
        ro: "Nu, pentru modelele standard nu este nevoie de avans — achitați în lei (MDL) la livrare după inspecție. Pentru dimensiuni atipice condițiile se discută individual.",
      },
    },
    {
      question: {
        ru: "Доставляете ли вы мебель за пределы Кишинёва и Бельц?",
        ro: "Livrați și în alte orașe sau sate din Moldova?",
      },
      answer: {
        ru: "Да, доставляем заказы по всей территории Республики Молдова, включая Орхей, Унгены, Сороки, Кагул, Комрат, Единец, Дрокию и ближайшие сёла.",
        ro: "Da, livrăm pe întreg teritoriul Republicii Moldova, inclusiv Orhei, Ungheni, Soroca, Cahul, Comrat, Edineț, Drochia și localitățile învecinate.",
      },
    },
    {
      question: {
        ru: "Какая гарантия предоставляется на мебель Crispol?",
        ro: "Ce garanție are mobilierul Crispol?",
      },
      answer: {
        ru: "На всю мебель оформляется официальная гарантия производителя F.P.C. CRISPOL S.R.L. (IDNO 1003602009025) и обеспечивается послепродажная поддержка.",
        ro: "Fiecare produs beneficiază de garanția oficială a producătorului F.P.C. CRISPOL S.R.L. (IDNO 1003602009025) și asistență post-livrare.",
      },
    },
  ],
} as const;
