export type TestimonialTone = 1 | 2 | 3 | 4 | 5;

export interface MoldovaTestimonial {
  id: string;
  authorName: string;
  initials: string;
  avatarUrl: string;
  avatarBg: string;
  city: {
    ru: string;
    ro: string;
  };
  regionGroup: "chisinau";
  originalLang: "ru" | "ro";
  originalText: string;
  translatedText: string;
  productSlug: string;
  reviewPhoto: string;
  rating: 5;
  dateLabel: {
    ru: string;
    ro: string;
  };
  /** Percentage coordinates (0..100) calibrated inside Chisinau magnifier of 768x1024 PNG map */
  mapX: number;
  mapY: number;
  tone: TestimonialTone;
}

export const MOLDOVA_TESTIMONIALS: MoldovaTestimonial[] = [
  {
    id: "rev-botanica-nova",
    authorName: "Дмитрий и Елена Р.",
    initials: "ДР",
    avatarUrl: "/media/avatars/client-1.jpg",
    avatarBg: "#3E3832",
    city: {
      ru: "Кишинёв, Ботаника",
      ro: "Chișinău, Botanica",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Долго искали диван в зал на Ботанике, чтобы раскладывался без усилий. Привезли из Бельц бесплатно, дали всё осмотреть и только потом мы рассчитались. Спать удобно, бежевый велюр очень приятный.",
    translatedText:
      "Am căutat o canapea pentru living la Botanica să se desfacă ușor. Au adus-o gratis din Bălți, ne-au lăsat să o verificăm și abia apoi am achitat. Se doarme comod, iar velurul bej arată cald.",
    productSlug: "nova",
    reviewPhoto: "/media/reviews/nova.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    mapX: 62.2,
    mapY: 57.5,
    tone: 1,
  },
  {
    id: "rev-riscani-siena",
    authorName: "Алина Гросу",
    initials: "АГ",
    avatarUrl: "/media/avatars/client-2.jpg",
    avatarBg: "#6F4E37",
    city: {
      ru: "Кишинёв, Рышкановка",
      ro: "Chișinău, Rîșcani",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Дома живёт британец, поэтому сразу просили плотную ткань от когтей. Взяли серую кровать Siena, за три месяца ни одной зацепки. Поднимается легко, а в ящик снизу поместились все зимние одеяла.",
    translatedText:
      "Avem un motan acasă și am cerut o stofă tare anti-gheare. Am ales patul Siena gri, în trei luni nicio agățare pe el. Salteaua se ridică ușor, iar în lada de jos au încăput toate plăpumile de iarnă.",
    productSlug: "siena",
    reviewPhoto: "/media/reviews/siena.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    mapX: 61.5,
    mapY: 37.5,
    tone: 2,
  },
  {
    id: "rev-centru-alba",
    authorName: "Виктор Чебану",
    initials: "ВЧ",
    avatarUrl: "/media/avatars/client-3.jpg",
    avatarBg: "#5B6452",
    city: {
      ru: "Кишинёв, Центр",
      ro: "Chișinău, Centru",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "У нас в спальне узкий простенок у окна, и обычные кровати не влезали. Менеджер предложил сделать Alba короче на 5 см. Встала идеально, строчка ровная, и ящик снизу открывается мягко и без скрипа.",
    translatedText:
      "Aveam un perete mai îngust lângă fereastră și paturile standard nu încăpeau. Am făcut Alba cu 5 cm mai scurtă la comandă. A intrat perfect, cusăturile sunt drepte, iar lada se ridică silențios.",
    productSlug: "alba",
    reviewPhoto: "/media/reviews/alba.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    mapX: 52.8,
    mapY: 43.2,
    tone: 3,
  },
  {
    id: "rev-ciocana-giga",
    authorName: "Наталья Морару",
    initials: "НМ",
    avatarUrl: "/media/avatars/client-4.jpg",
    avatarBg: "#8B5E42",
    city: {
      ru: "Кишинёв, Чеканы",
      ro: "Chișinău, Ciocana",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Хотелось глубокий диван для всей семьи на Чеканы. Ребята перед отправкой сняли видео ткани при дневном свете и заранее уточнили размер нашего лифта. Посадка мягкая, а в два ящика влезло всё лишнее.",
    translatedText:
      "Ne doream o canapea adâncă pentru living la Ciocana. Băieții ne-au trimis video cu stofa la lumină naturală și au verificat liftul din timp. Șezutul este moale, iar în cele două lăzi a încăput tot.",
    productSlug: "giga",
    reviewPhoto: "/media/reviews/giga.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    mapX: 67.5,
    mapY: 45.2,
    tone: 4,
  },
  {
    id: "rev-telecentru-linea",
    authorName: "Олег и Мария К.",
    initials: "ОМ",
    avatarUrl: "/media/avatars/client-5.jpg",
    avatarBg: "#2E353B",
    city: {
      ru: "Кишинёв, Телецентр",
      ro: "Chișinău, Telecentru",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "С малышом искали кровать без острых углов на Телецентр. Выбрали Linea, бока мягкие, каркас вообще не скрипит и стоит монолитно. Привезли без предоплаты, всё собрали и проверили прямо при нас.",
    translatedText:
      "Cu copil mic căutam un pat fără colțuri tari la Telecentru. Am luat Linea cu margini moi, cadrul nu scârțâie și stă foarte fix. L-au adus fără avans, au montat totul și am achitat după verificare.",
    productSlug: "linea",
    reviewPhoto: "/media/reviews/linea.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    mapX: 44.2,
    mapY: 58.2,
    tone: 5,
  },
  {
    id: "rev-buiucani-cloud",
    authorName: "Cristina Rusu",
    initials: "CR",
    avatarUrl: "/media/avatars/client-6.jpg",
    avatarBg: "#7D563C",
    city: {
      ru: "Кишинёв, Буюканы",
      ro: "Chișinău, Buiucani",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Am ales canapeaua Cloud pentru formele moi în livingul din Buiucani. Se desface ușor fără să zgârie parchetul, are loc pentru perne, iar când fetița a scăpat suc pe braț, l-am șters cu un șervețel.",
    translatedText:
      "Выбрали диван Cloud для гостиной на Буюканах из-за мягких скруглённых форм. Раскладывается легко и не царапает паркет, а когда дочка пролила сок на подлокотник, всё убралось обычной салфеткой.",
    productSlug: "cloud",
    reviewPhoto: "/media/reviews/cloud.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    mapX: 37.6,
    mapY: 49.0,
    tone: 1,
  },
  {
    id: "rev-postaveche-luna",
    authorName: "Andrei și Irina Sandu",
    initials: "AS",
    avatarUrl: "/media/avatars/client-7.jpg",
    avatarBg: "#39443A",
    city: {
      ru: "Кишинёв, Старая Почта",
      ro: "Chișinău, Poșta Veche",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Pentru apartamentul nostru mic de la Poșta Veche aveam nevoie de o canapea compactă. Luna în bucle alb-lăptos arată super aerisit, o desfacem ușor pentru oaspeți, iar livrarea din Bălți a fost gratis.",
    translatedText:
      "Для небольшой квартиры на Старой Почте искали компактный диван. Взяли Luna в молочном букле, смотрится очень легко, раскладывается за пару секунд для гостей, а доставка из Бельц вышла бесплатной.",
    productSlug: "luna",
    reviewPhoto: "/media/reviews/luna.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    mapX: 49.2,
    mapY: 36.2,
    tone: 2,
  },
  {
    id: "rev-sculeni-riva",
    authorName: "Ion Rotaru",
    initials: "IR",
    avatarUrl: "/media/avatars/client-8.jpg",
    avatarBg: "#6A4C3B",
    city: {
      ru: "Кишинёв, Скулянка",
      ro: "Chișinău, Sculeni",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Am luat patul Riva la Sculeni și chiar ne place spătarul moale, e foarte comod cu cartea sau laptopul. Sub saltea este o ladă mare pentru lenjerie, iar livrarea din Bălți a fost complet gratuită.",
    translatedText:
      "Заказали кровать Riva на Скулянку, и больше всего нравится мягкое изголовье для чтения с ноутбуком. Под матрасом просторный короб для белья, привезли из Бельц бесплатно, цена отличная.",
    productSlug: "riva",
    reviewPhoto: "/media/reviews/riva.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    mapX: 40.0,
    mapY: 41.2,
    tone: 3,
  },
];
