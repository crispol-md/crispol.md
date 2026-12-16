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
      ru: "Диваны от производителя в Молдове (14 моделей)",
      ro: "Canapele de la producător în Moldova (14 modele)",
    },
    subtitle: {
      ru: "Сравните габариты дивана и размер спального места. Нужен ящик для белья? Выберите «С коробом».",
      ro: "Compară dimensiunile canapelei cu spațiul de dormit. Dacă vrei loc pentru lenjerie, filtrează modelele cu ladă.",
    },
    breadcrumbLabel: {
      ru: "Диваны",
      ro: "Canapele",
    },
    heroVideo: "/media/clips/couple-chess.mp4",
    heroPoster: "/media/clips/couple-chess-poster.jpg",
    guideEyebrow: {
      ru: "Перед заказом",
      ro: "Înainte de comandă",
    },
    guideTitle: {
      ru: "Куда будет раскладываться диван?",
      ro: "În ce direcție se deschide canapeaua?",
    },
    guideBody: {
      ru: "Измерьте свободное место перед сиденьем. У Nova спальная часть выдвигается вперёд, у Cloud сиденье делает шаг и освобождает место для спинки. Уточните полный размер разложенной модели с учётом подлокотников.",
      ro: "Măsoară locul liber din fața șezutului. Nova se extinde în față, iar la Cloud șezutul se ridică și înaintează ca să facă loc spătarului. Verifică dimensiunile totale cu tot cu cotiere.",
    },
    highlights: [
      {
        badge: "5 500 - 14 500 MDL",
        title: {
          ru: "«Еврокнижка» и механизмы на каждый день",
          ro: "«Eurocarte» și mecanisme pentru somn zilnic",
        },
        desc: {
          ru: "Надёжная «Еврокнижка» в разных модификациях (выкатная и шаговый пантограф), а также выкатной блок, «Дельфин», «Книжка» и «Клик-Кляк».",
          ro: "«Eurocarte» în mai multe variante (extensibil și pantograf pas cu pas), alături de sisteme extensibile, «Delfin», «Carte» și «Clic-Clac».",
        },
      },
      {
        badge: "Waterproof +200 MDL/м²",
        title: {
          ru: "Любые ткани с фото при дневном свете",
          ro: "Orice stofe cu poze la lumină naturală",
        },
        desc: {
          ru: "Велюр, букле, рогожка, Антикоготь и Waterproof (+200 MDL/м²). Высылаем фото и видео ткани при дневном свете.",
          ro: "Velur, bucle, rogojină, Anti-gheare și Waterproof (+200 MDL/m²). Trimitem poze și video ale stofei la lumină naturală.",
        },
      },
      {
        badge: "0 MDL · Кишинёв и Бельцы",
        title: {
          ru: "Когда платить за мебель",
          ro: "Livrare proprie și condiții transparente",
        },
        desc: {
          ru: "В Кишинёв машина едет каждый четверг или пятницу (доставка до подъезда 0 MDL). Из наличия оплата при получении, под заказ аванс 20%.",
          ro: "Mașina merge spre Chișinău săptămânal joi sau vineri (0 MDL până la scară). Din stoc achitare la primire, la comandă avans 20%.",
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
          ru: "Цены от производителя: от 5 500 MDL за компактный диван Klick, 7 300-7 500 MDL за хиты Trio и Mars до 14 500 MDL за большой диван Nova со спальным местом 1.85 × 2.00 м.",
          ro: "Prețuri de producător: de la 5 500 MDL pentru modelul compact Klick, 7 300-7 500 MDL pentru Trio și Mars, până la 14 500 MDL pentru Nova cu pat de 1.85 × 2.00 m.",
        },
      },
      {
        question: {
          ru: "Какой диван выбрать для ежедневного сна?",
          ro: "Ce canapea este potrivită pentru somn zilnic?",
        },
        answer: {
          ru: "Для сна каждый день чаще всего берут диваны с механизмом «Еврокнижка» (например, Cloud, Trio, Polo, Giga, Luna), а также выкатные Nova и Orion с плотным поролоном и пружинным блоком.",
          ro: "Pentru somn zilnic cele mai căutate sunt canapelele cu mecanism «Eurocarte» (Cloud, Trio, Polo, Giga, Luna) sau modelele extensibile Nova și Orion cu burete dens și bloc de arcuri.",
        },
      },
      {
        question: {
          ru: "Есть ли диваны в наличии или сколько ждать под заказ?",
          ro: "Aveți canapele în stoc sau cât durează la comandă?",
        },
        answer: {
          ru: "Часть диванов есть готовыми на складе (привезём в ближайший рейс с оплатой при получении). Под заказ в выбранной ткани шьём за 1–2 недели с предоплатой 20%.",
          ro: "O parte din canapele sunt gata în stoc și le livrăm la următoarea cursă cu plată la primire. La comandă în stofa aleasă producem în 1–2 săptămâni cu avans 20%.",
        },
      },
      {
        question: {
          ru: "Сколько стоит доставка дивана в Кишинёв, Бельцы и другие города?",
          ro: "Cât costă livrarea unei canapele în Chișinău, Bălți și alte orașe?",
        },
        answer: {
          ru: "По Бельцам и Кишинёву (каждый четверг-пятницу) доставка до подъезда бесплатная. По остальной Молдове: 9 MDL/км в одну сторону (18 MDL/км туда-обратно от Бельц). Подъём 50 MDL/этаж, сборка дивана 200 MDL.",
          ro: "În Bălți și Chișinău (în fiecare joi-vineri) livrarea până la scară este gratuită. În restul Moldovei: 9 MDL/km într-un sens (18 MDL/km tur-retur din Bălți). Urcare 50 MDL/etaj, montaj canapea 200 MDL.",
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
      ru: "Кровати с мягким изголовьем, с коробом и без",
      ro: "Paturi cu tăblie tapițată, cu sau fără ladă",
    },
    subtitle: {
      ru: "Сначала выберите размер матраса. Сравните ширину каркасов, чтобы оставить место для тумб и прохода.",
      ro: "Pornește de la dimensiunea saltelei. Compară lățimea cadrelor ca să rămână loc pentru noptiere și pentru trecere.",
    },
    breadcrumbLabel: {
      ru: "Кровати",
      ro: "Paturi",
    },
    heroVideo: "/media/clips/cat-bedroom.mp4",
    heroPoster: "/media/clips/cat-bedroom-poster.jpg",
    guideEyebrow: {
      ru: "Конструкция кроватей Crispol",
      ro: "Construcția paturilor Crispol",
    },
    guideTitle: {
      ru: "Сколько места займёт кровать?",
      ro: "Cât loc va ocupa patul?",
    },
    guideBody: {
      ru: "Для одного матраса 160 × 200 см подойдут разные каркасы. Ширина Ligna — 165 см, Siena — 175 см, Como — 185 см. Для другого размера матраса уточните внешние габариты до заказа.",
      ro: "Pentru aceeași saltea de 160 × 200 cm poți alege cadre diferite. Ligna are 165 cm lățime, Siena 175 cm, iar Como 185 cm. Pentru altă saltea, verifică dimensiunile exterioare înainte de comandă.",
    },
    highlights: [
      {
        badge: "Газлифт 1200N",
        title: {
          ru: "Фанерные ламели и большой короб",
          ro: "Lamele stratificate și ladă mare",
        },
        desc: {
          ru: "Металлическая рама с упругими фанерными ламелями и газлифтом 1200N легко поднимает матрас и открывает вместительный ящик под всей кроватью.",
          ro: "Rama metalică cu lamele elastice din placaj stratificat și pistoane 1200N ridică ușor salteaua spre lada de depozitare.",
        },
      },
      {
        badge: "90×200 - 200×200 см",
        title: {
          ru: "Любой размер под ваш матрас",
          ro: "Orice dimensiune pentru saltea",
        },
        desc: {
          ru: "Собираем односпальные кровати, 140×200, 160×200, 180×200 и 200×200 см с любой понравившейся спинкой из каталога за 1–2 недели.",
          ro: "Producem paturi single, 140×200, 160×200, 180×200 și 200×200 cm cu orice tăblie din catalog în 1–2 săptămâni.",
        },
      },
      {
        badge: "5 500 - 9 700 MDL",
        title: {
          ru: "Прямая цена и сборка на месте",
          ro: "Preț direct și montaj la domiciliu",
        },
        desc: {
          ru: "Гарантия CRISPOL SRL 1,5 года (18 месяцев). Бесплатная доставка до подъезда в Бельцах и Кишинёве. Сборка кровати: 200 или 300 MDL.",
          ro: "Garanție CRISPOL SRL 1,5 ani (18 luni). Livrare gratuită până la scară în Bălți și Chișinău. Montaj pat: 200 sau 300 MDL.",
        },
      },
    ],
    faqs: [
      {
        question: {
          ru: "Сколько стоят кровати Crispol?",
          ro: "Care este prețul paturilor Crispol?",
        },
        answer: {
          ru: "Базовые двуспальные кровати без механизма (Moderna, Ligna) стоят 5 500 MDL, односпальные Lineo, Urban, Loft стоят 6 000 MDL, модели с газлифтом 1200N и коробом (Alba, Siena, Riva, Linea, Como, Verona, Cube, Vertex, Monza) от 8 700 до 9 500 MDL, Domino 9 700 MDL.",
          ro: "Paturile duble fără mecanism (Moderna, Ligna) costă 5 500 MDL, modelele single Lineo, Urban, Loft costă 6 000 MDL, iar paturile cu pistoane 1200N și ladă (Alba, Siena, Riva, Linea, Como, Verona, Cube, Vertex, Monza) între 8 700 și 9 500 MDL, Domino 9 700 MDL.",
        },
      },
      {
        question: {
          ru: "В чём разница между спальным местом и внешними габаритами каркаса?",
          ro: "Care este diferența între spațiul de dormit și dimensiunile exterioare ale cadrului?",
        },
        answer: {
          ru: "Спальное место: это размер самого матраса (например, 160 × 200 см). Внешние габариты каркаса немного больше из-за мягкого изголовья и царг (например, 175 × 215 см). Обе цифры мы указываем отдельно на каждой карточке.",
          ro: "Spațiul de dormit reprezintă dimensiunea saltelei (de exemplu 160 × 200 cm). Dimensiunile exterioare ale cadrului includ tăblia moale și lateralele (de exemplu 175 × 215 cm). Ambele măsuri sunt afișate clar pe fiecare model.",
        },
      },
      {
        question: {
          ru: "Можно ли заказать кровать другого размера под уже купленный матрас?",
          ro: "Pot comanda patul pentru o altă dimensiune de saltea?",
        },
        answer: {
          ru: "Да. Сделаем любой размер под ваш матрас: односпальную, 140×200, 160×200, 180×200 или 200×200 см с любой понравившейся спинкой из каталога.",
          ro: "Da. Putem realiza orice dimensiune pentru salteaua ta: single, 140×200, 160×200, 180×200 sau 200×200 cm cu orice tăblie din catalog.",
        },
      },
      {
        question: {
          ru: "Сколько стоит сборка кровати на месте?",
          ro: "Cât costă montajul patului la domiciliu?",
        },
        answer: {
          ru: "Сборка кровати без подъёмного механизма стоит 200 MDL, кровати с подъёмным механизмом 300 MDL. Подъём на этаж: 50 MDL/этаж (с лифтом или без).",
          ro: "Montajul unui pat fără mecanism de ridicare costă 200 MDL, iar al unui pat cu mecanism de ridicare 300 MDL. Urcarea la etaj costă 50 MDL/etaj (cu sau fără lift).",
        },
      },
    ],
  },
};

export const DELIVERY_PAGE_CONTENT = {
  eyebrow: {
    ru: "Доставка, подъём и сборка · Молдова",
    ro: "Livrare, urcare și montaj · Moldova",
  },
  title: {
    ru: "Прозрачные тарифы на доставку и сборку по всей Молдове",
    ro: "Tarife transparente de livrare și montaj în toată Moldova",
  },
  subtitle: {
    ru: "За пределами Бельц и Кишинёва доставку считаем по маршруту и согласуем с вами до заказа.",
    ro: "Pentru alte localități calculăm costul în funcție de traseu și îl confirmăm înainte de comandă.",
  },
  heroVideo: "/media/clips/family-story.mp4",
  heroPoster: "/media/clips/family-story-poster.jpg",
  zones: [
    {
      badge: { ru: "0 MDL до подъезда", ro: "0 MDL până la scară" },
      title: {
        ru: "Кишинёв",
        ro: "Chișinău",
      },
      areas: {
        ru: "Едем из Бельц каждый четверг или пятницу. Заранее сообщим номер водителя. Самовывоз и хранение — на Calea Orheiului. По пригороду уточните адрес.",
        ro: "Plecăm din Bălți joi sau vineri, în fiecare săptămână. Îți dăm din timp numărul șoferului. Poți păstra sau ridica mobila pe Calea Orheiului. Pentru suburbii, confirmă adresa cu noi.",
      },
      note: {
        ru: "Подъём в квартиру: 50 MDL/этаж (с лифтом или без). Сборка дивана или кровати без механизма: 200 MDL, кровать с подъёмником: 300 MDL.",
        ro: "Urcare în apartament: 50 MDL/etaj (cu sau fără lift). Montaj canapea sau pat fără mecanism: 200 MDL, pat cu mecanism: 300 MDL.",
      },
    },
    {
      badge: { ru: "0 MDL до подъезда", ro: "0 MDL până la scară" },
      title: {
        ru: "Бельцы (производство и салон)",
        ro: "Bălți (producție și salon)",
      },
      areas: {
        ru: "Можно забрать мебель из мастерской по договорённости. Адрес салона — ул. Пушкина 98, ежедневно с 09:00 до 20:00.",
        ro: "Poți ridica mobila de la atelier cu o programare. Salonul de pe str. Pușkin 98 este deschis zilnic între 09:00 și 20:00.",
      },
      note: {
        ru: "Подъём на этаж: 50 MDL/этаж. Возможен самовывоз с производства по договорённости.",
        ro: "Urcare la etaj: 50 MDL/etaj. Posibilă și ridicarea directă de la atelier.",
      },
    },
    {
      badge: {
        ru: "9 MDL/км · Вся Молдова",
        ro: "9 MDL/km · Toată Moldova",
      },
      title: {
        ru: "Другие города и сёла Молдовы",
        ro: "Alte orașe și sate din Moldova",
      },
      areas: {
        ru: "Орхей, Унгены, Сорока, Единец, Дрокия, Флорешты, Фалешты, Сынжерей, Страшены, Яловены, Хынчешты, Каушаны, Кагул, Комрат и другие населённые пункты.",
        ro: "Orhei, Ungheni, Soroca, Edineț, Drochia, Florești, Fălești, Sîngerei, Strășeni, Ialoveni, Hîncești, Căușeni, Cahul, Comrat și alte localități.",
      },
      note: {
        ru: "Тариф по Молдове: 9 MDL/км в одну сторону (18 MDL/км туда и обратно от Бельц). Точную сумму считаем сразу до заказа.",
        ro: "Tarif în Moldova: 9 MDL/km într-un sens (18 MDL/km tur-retur din Bălți). Calculăm exact suma înainte de comandă.",
      },
    },
  ],
  steps: [
    {
      step: "01",
      title: {
        ru: "Выбор обивки",
        ro: "Alegerea stofei",
      },
      desc: {
        ru: "Проверяем наличие готовой модели на складе либо согласуем размер кровати и отправляем фото/видео ткани при дневном свете.",
        ro: "Verificăm stocul disponibil sau stabilim dimensiunea patului și trimitem poze/video cu stofa la lumină naturală.",
      },
    },
    {
      step: "02",
      title: {
        ru: "Предоплата",
        ro: "Avansul",
      },
      desc: {
        ru: "Из наличия — без аванса. Под заказ — 20% до начала работы. Срок изготовления 1–2 недели, до 3 недель для сложных заказов.",
        ro: "Din stoc, fără avans. La comandă, 20% înainte de producție. Termenul este de 1–2 săptămâni, până la 3 pentru lucrări complexe.",
      },
    },
    {
      step: "03",
      title: {
        ru: "День доставки",
        ro: "Ziua livrării",
      },
      desc: {
        ru: "В Кишинёв машина ходит каждую неделю в четверг или пятницу. Заранее даём контакт водителя, чтобы вам было удобно встретить груз.",
        ro: "Spre Chișinău plecăm joi sau vineri. Îți dăm numărul șoferului ca să stabiliți ora.",
      },
    },
    {
      step: "04",
      title: {
        ru: "Осмотр и оплата",
        ro: "Verificarea și plata",
      },
      desc: {
        ru: "Осмотрите мебель, затем внесите остаток. Гарантия на конструкцию и механизмы — 18 месяцев при бережной эксплуатации.",
        ro: "Verifică mobila, apoi achită restul. Structura și mecanismele au o garanție de 18 luni în condiții de utilizare atentă.",
      },
    },
  ],
  faqs: [
    {
      question: {
        ru: "Когда машина едет в Кишинёв и как узнать время?",
        ro: "Când merge mașina spre Chișinău și cum aflu ora?",
      },
      answer: {
        ru: "Рейс из Бельц в Кишинёв ходит каждую неделю (четверг или пятница). Заранее даём номер телефона водителя, а доставка до подъезда стоит 0 MDL. Есть также точка выдачи на Calea Orheiului.",
        ro: "Cursa din Bălți spre Chișinău are loc săptămânal (joi sau vineri). Oferim din timp numărul șoferului, iar livrarea până la scară este 0 MDL. Există și punct de ridicare pe Calea Orheiului.",
      },
    },
    {
      question: {
        ru: "Нужна ли предоплата перед пошивом?",
        ro: "Este necesar avans înainte de producție?",
      },
      answer: {
        ru: "Готовую мебель оплачиваете после осмотра. Под заказ — аванс 20%, остальное при получении после осмотра.",
        ro: "Pentru mobilierul din stoc plătești după verificare. La comandă achiți un avans de 20%, iar restul la primire, după verificare.",
      },
    },
    {
      question: {
        ru: "Сколько стоит доставка в другие города Молдовы, подъём и сборка?",
        ro: "Cât costă livrarea în alte orașe, urcarea și montajul?",
      },
      answer: {
        ru: "Доставка по Молдове за пределами Бельц и Кишинёва: 9 MDL/км в одну сторону (18 MDL/км туда-обратно от Бельц). Подъём: 50 MDL/этаж (с лифтом или без). Сборка: диван 200 MDL, кровать без механизма 200 MDL, кровать с подъёмным механизмом 300 MDL.",
        ro: "Livrarea în afara Bălțiului și Chișinăului: 9 MDL/km într-un sens (18 MDL/km tur-retur din Bălți). Urcare: 50 MDL/etaj (cu sau fără lift). Montaj: canapea 200 MDL, pat fără mecanism 200 MDL, pat cu mecanism de ridicare 300 MDL.",
      },
    },
    {
      question: {
        ru: "Какая гарантия на мебель Crispol?",
        ro: "Ce garanție are mobilierul Crispol?",
      },
      answer: {
        ru: "Официальная гарантия CRISPOL SRL (IDNO 1003602009025) составляет 1,5 года (18 месяцев) на конструкцию и механизмы при бережной эксплуатации.",
        ro: "Garanția oficială CRISPOL SRL (IDNO 1003602009025) este de 1,5 ani (18 luni) pentru structură și mecanisme la exploatare atentă.",
      },
    },
  ],
} as const;
