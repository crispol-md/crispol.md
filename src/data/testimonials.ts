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
      "Долго искали нормальный диван в зал на Ботанике, чтобы раскладывался без возни. Привезли прямо из Бельц бесплатно, занесли, дали всё осмотреть и проверить, и только потом мы рассчитались. Спать на нём оказалось очень удобно, места хватает с запасом, и бежевый велюр вживую смотрится тепло и уютно.",
    translatedText:
      "Am căutat mult o canapea bună pentru living la Botanica, care să se extindă ușor, fără efort. Au adus-o gratuit tocmai din Bălți, au urcat-o în apartament, ne-au lăsat să verificăm totul și abia apoi am achitat. Se doarme foarte comod pe ea, este loc din plin, iar velurul bej arată cald și plăcut.",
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
      "Дома живёт британец, поэтому сразу просили самую плотную ткань от когтей. Выбрали кровать Siena в сером цвете, за несколько месяцев кот к обивке вообще интерес потерял, ни одной зацепки. Поднимается матрас легко, а в ящик снизу у нас сразу ушли все зимние одеяла и два чемодана.",
    translatedText:
      "Avem un motan acasă, așa că am cerut din start cea mai rezistentă stofă anti-gheare. Am ales patul Siena pe gri și în câteva luni motanul nici nu s-a mai atins de el, nicio urmă sau agățare. Salteaua se ridică ușor, iar în lada de jos au încăput toate plăpumile de iarnă și două valize.",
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
      "У нас в спальне узкий простенок у окна, обычные кровати торчали бы в проходе. Менеджер предложил сделать Alba короче на 5 сантиметров под нашу стену. Встала идеально, строчка на изголовье ровная, и короб снизу открывается мягко и без скрипа.",
    translatedText:
      "În dormitor aveam un perete mai îngust lângă fereastră și modelele obișnuite nu încăpeau bine. Managerul ne-a propus să facem patul Alba cu 5 cm mai scurt, exact pe măsura camerei. A intrat perfect, cusăturile de pe tăblie sunt drepte, iar lada de jos se deschide lin și silențios.",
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
      "Хотелось глубокий диван, на котором можно вечером вытянуть ноги всей семьёй. Заказывали Giga на Чеканы, ребята перед отправкой даже сняли видео ткани при дневном свете и заранее уточнили размер нашего лифта. Посадка очень мягкая, а в два ящика влезло вообще всё лишнее из комнаты.",
    translatedText:
      "Ne doream o canapea adâncă pe care să ne întindem comod toată familia seara. Am comandat Giga la Ciocana, iar băieții ne-au trimis chiar și un video cu stofa la lumină naturală și au verificat dimensiunea liftului. Șezutul este foarte moale, iar în cele două lăzi a încăput tot ce ne încurca prin cameră.",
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
      "С маленьким ребёнком искали кровать без острых углов, чтобы не страшно было, когда малыш бегает по комнате. Взяли Linea, бока мягкие, каркас вообще не скрипит и стоит монолитно. Привезли на Телецентр без предоплаты, всё собрали и проверили при нас.",
    translatedText:
      "Cu copil mic acasă căutam un pat fără colțuri tari, ca să nu ne facem griji când aleargă prin cameră. Am luat Linea, lateralele sunt moi, iar cadrul nu scârțâie deloc și stă foarte fix. L-au adus la Telecentru fără avans, au montat și am achitat abia după verificare.",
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
      "Am ales canapeaua Cloud pentru că voiam ceva rotunjit și moale pentru livingul nostru din Buiucani. Mecanismul iese ușor în față fără să zgârie parchetul, sub șezut încap pernele, iar când fetița a scăpat suc pe braț, l-am șters pur și simplu cu un șervețel.",
    translatedText:
      "Выбрали диван Cloud, потому что хотелось чего-то мягкого и без острых форм для гостиной на Буюканах. Раскладывается он аккуратно, не царапает паркет, под сиденьем есть удобное место для подушек, а когда дочка пролила сок на подлокотник, всё убралось обычной салфеткой.",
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
      "Pentru apartamentul nostru mic de la Poșta Veche aveam nevoie de o canapea compactă, care să nu încarce camera. Luna în bucle alb-lăptos a arătat super aerisit, iar seara o desfacem în două mișcări când vin oaspeții. Livrarea din Bălți a fost gratuită, chiar nu mă așteptam la așa serviciu.",
    translatedText:
      "Для нашей небольшой квартиры на Старой Почте нужен был аккуратный диван, который не съест всё пространство. Взяли Luna в молочном букле, смотрится очень легко, а вечером за пару секунд раскладываем его, если остаются гости. Доставка из Бельц вышла бесплатной, даже не ожидали такого сервиса.",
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
      "Am luat patul Riva la Sculeni și chiar ne place spătarul moale, e foarte comod să stai seara cu cartea sau cu laptopul. Sub saltea este o ladă adâncă unde ținem lenjeria de sezon. Livrarea din Bălți a fost gratis și prețul a ieșit vizibil mai bun decât prin saloanele din oraș.",
    translatedText:
      "Заказали кровать Riva на Скулянку, и больше всего нравится мягкое изголовье, очень удобно сидеть вечером с книгой или ноутбуком. Под матрасом просторный короб, туда сразу убрали все запасные пледы и подушки. Из Бельц привезли бесплатно, да и по цене вышло ощутимо приятнее, чем в салонах.",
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
