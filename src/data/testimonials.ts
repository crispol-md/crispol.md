export type TestimonialTone = 1 | 2 | 3 | 4 | 5;

export interface MoldovaTestimonial {
  id: string;
  authorName: string;
  initials: string;
  avatarBg: string;
  city: {
    ru: string;
    ro: string;
  };
  regionGroup: "chisinau" | "balti";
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
  /** Percentage coordinates (0..100) aligned strictly to 768x1024 moldova-chisinau-map.png */
  mapX: number;
  mapY: number;
  tone: TestimonialTone;
}

export const MOLDOVA_TESTIMONIALS: MoldovaTestimonial[] = [
  {
    id: "rev-botanica-nova",
    authorName: "Дмитрий и Елена Р.",
    initials: "ДР",
    avatarBg: "#3E3832",
    city: {
      ru: "Кишинёв, Ботаника",
      ro: "Chișinău, Botanica",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Заказывали диван Nova в бежевом велюре с доставкой на Ботанику. Привезли из Бельц бесплатно, подняли и занесли в комнату, мы всё осмотрели и только потом рассчитались. Выкатной механизм работает мягко, а широкое спальное место 1.85×2.00 м ощущается как полноценная кровать.",
    translatedText:
      "Am comandat canapeaua Nova în velur bej cu livrare la Botanica. Au adus-o gratuit din Bălți, au urcat-o în cameră, am verificat-o complet și abia apoi am achitat. Mecanismul extensibil înainte lucrează lin, iar suprafața generoasă de 1.85×2.00 m se simte ca un pat matrimonial.",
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
    avatarBg: "#6F4E37",
    city: {
      ru: "Кишинёв, Рышкановка",
      ro: "Chișinău, Rîșcani",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Выбирали кровать Siena 160×200 в серой антикоготь-ткани, потому что дома кот. За три месяца ни одной зацепки, ткань выглядит как новая. Газлифт 1200N поднимает матрас плавно, а глубокий ламинированный короб спокойно вместил все зимние одеяла и чемоданы.",
    translatedText:
      "Am ales patul Siena 160×200 în stofă gri anti-gheare, deoarece avem motan acasă. În trei luni nu a apărut nicio agățare, țesătura arată ca nouă. Pistoanele 1200N ridică salteaua ușor, iar lada laminată încape toate plăpumile de iarnă și valizele.",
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
    avatarBg: "#5B6452",
    city: {
      ru: "Кишинёв, Центр",
      ro: "Chișinău, Centru",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "В спальне была ниша нестандартной длины, и менеджер предложил уменьшить габариты кровати Alba на 5 см под наш размер. Всё встало миллиметр в миллиметр. Швы на мягком изголовье ровные, а короб с газлифтом 1200N открывается без усилий.",
    translatedText:
      "În dormitor aveam o nișă cu lungime nestandardă, iar managerul ne-a ajutat să ajustăm dimensiunile patului Alba cu 5 cm exact după spațiul nostru. S-a încadrat milimetric, cusăturile pe tăblie sunt perfecte, iar lada cu pistoane 1200N se ridică ușor.",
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
    avatarBg: "#8B5E42",
    city: {
      ru: "Кишинёв, Чеканы",
      ro: "Chișinău, Ciocana",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Искали глубокий прямой диван для гостиной без лишней салонной наценки — выбрали Giga в молочном велюре. Порадовало, что заранее прислали живые фото оттенков и уточнили проём лифта. Удобная глубокая посадка и два независимых ящика для хранения.",
    translatedText:
      "Căutam o canapea dreaptă adâncă pentru living fără adaosuri de showroom și am ales Giga în velur crem. Ne-a plăcut că ne-au trimis din timp poze reale ale nuanțelor și au verificat dimensiunea liftului. Șezut adânc comod și două lăzi independente.",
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
    avatarBg: "#2E353B",
    city: {
      ru: "Кишинёв, Телецентр",
      ro: "Chișinău, Telecentru",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Понравился строгий вертикальный ритм изголовья кровати Linea — заказали в тёплом серо-тауповом велюре с коробом на газлифте 1200N. Каркас не скрипит, мягкая царга безопасна с маленьким ребёнком. Оплатили при получении после проверки.",
    translatedText:
      "Ne-a plăcut ritmul vertical clar al tăbliei patului Linea și l-am comandat în velur cald taupe-gri cu ladă și pistoane 1200N. Carcasa nu scârțâie deloc, iar cadrul tapițat moale este sigur cu copil mic. Am achitat la livrare după verificare.",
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
    id: "rev-balti-cruz",
    authorName: "Сергей Лупу",
    initials: "СЛ",
    avatarBg: "#4B5548",
    city: {
      ru: "Бельцы, Дачия",
      ro: "Bălți, Dacia",
    },
    regionGroup: "balti",
    originalLang: "ru",
    originalText:
      "Мы сами из Бельц, заехали на фабрику на Пушкина 98А посмотреть ткани вживую и сразу оформили угловой диван Cruz. Механизм Дельфин раскладывается быстро, в оттоманке глубокий ящик с газлифтом, угол сделали под нашу планировку и доставили по городу бесплатно.",
    translatedText:
      "Suntem din Bălți, am trecut pe la fabrica de pe str. Pușkin 98A să vedem stofele pe viu și am comandat colțarul Cruz. Mecanismul Delfin se extinde rapid, în otomană este o ladă adâncă pe piston pe gaz, colțul a fost făcut pe camera noastră și livrat gratuit în oraș.",
    productSlug: "cruz",
    reviewPhoto: "/media/reviews/cruz.jpg",
    rating: 5,
    dateLabel: {
      ru: "Июль 2026",
      ro: "Iulie 2026",
    },
    mapX: 26.8,
    mapY: 27.8,
    tone: 1,
  },
  {
    id: "rev-buiucani-cloud",
    authorName: "Cristina Rusu",
    initials: "CR",
    avatarBg: "#7D563C",
    city: {
      ru: "Кишинёв, Буюканы",
      ro: "Chișinău, Buiucani",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Am ales canapeaua Cloud cu forme moi și paspoal contrastant pentru livingul nostru din Buiucani. Mecanismul pantograf pas cu pas protejează parchetul la extindere, are ladă încăpătoare sub șezut, iar stofa Waterproof respinge imediat apa.",
    translatedText:
      "Выбрали диван Cloud с мягкими скруглёнными формами и контрастным кантом для гостиной на Буюканах. Шаговый механизм пантограф бережёт паркет при раскладывании, под сиденьем удобный короб, а ткань Waterproof легко отталкивает влагу.",
    productSlug: "cloud",
    reviewPhoto: "/media/reviews/cloud.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    mapX: 37.6,
    mapY: 49.0,
    tone: 2,
  },
  {
    id: "rev-postaveche-luna",
    authorName: "Andrei și Irina Sandu",
    initials: "AS",
    avatarBg: "#39443A",
    city: {
      ru: "Кишинёв, Старая Почта",
      ro: "Chișinău, Poșta Veche",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Pentru garsonieră aveam nevoie de o canapea compactă de 0.90 m adâncime și fără colțuri dure. Luna în bucle alb-lăptos a eliberat mult spațiu în cameră, iar sistemul Eurocarte formează un loc comod de dormit 1.45×2.00 m. Livrarea spre Chișinău a fost gratuită.",
    translatedText:
      "Для студии нужен был компактный диван глубиной 0.90 м и без жёстких углов. Модель Luna в молочном букле освободила место в комнате, а система Еврокнижка раскладывается в ровное спальное место 1.45×2.00 м. Доставка в Кишинёв была бесплатной.",
    productSlug: "luna",
    reviewPhoto: "/media/reviews/luna.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    mapX: 49.2,
    mapY: 36.2,
    tone: 3,
  },
  {
    id: "rev-sculeni-riva",
    authorName: "Ion Rotaru",
    initials: "IR",
    avatarBg: "#6A4C3B",
    city: {
      ru: "Кишинёв, Скулянка",
      ro: "Chișinău, Sculeni",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Am comandat patul Riva 160×200 la Sculeni și ne-a convins somiera metalică cu lamele ortopedice și pistoanele pe gaz 1200N. Tăblia moale este comodă pentru citit seara, iar lada laminată e foarte spațioasă. Livrare gratuită din Bălți și preț corect față de magazine.",
    translatedText:
      "Заказали кровать Riva 160×200 на Скулянку — впечатлила металлическая рама с ортопедическими ламелями и мощный газлифт 1200N. На мягкое изголовье удобно опираться при чтении, а ламинированный короб очень вместительный. Доставка из Бельц бесплатная.",
    productSlug: "riva",
    reviewPhoto: "/media/reviews/riva.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    mapX: 40.0,
    mapY: 41.2,
    tone: 4,
  },
  {
    id: "rev-balti-verona",
    authorName: "Doina Munteanu",
    initials: "DM",
    avatarBg: "#5C544B",
    city: {
      ru: "Бельцы, Центр",
      ro: "Bălți, Centru",
    },
    regionGroup: "balti",
    originalLang: "ro",
    originalText:
      "Cunoaștem fabrica Crispol din Bălți de mulți ani, așa că pentru apartamentul nou am comandat patul Verona în velur gri deschis. Matlasarea în romburi a tăbliei este făcută foarte îngrijit, pistoanele 1200N funcționează silențios, iar livrarea a venit punctual.",
    translatedText:
      "Знаем фабрику Crispol в Бельцах уже не первый год, поэтому в новую квартиру заказали кровать Verona в светло-сером велюре. Ромбовидная стяжка изголовья выполнена очень аккуратно, газлифт 1200N работает тихо, доставили по Бельцам бесплатно.",
    productSlug: "verona",
    reviewPhoto: "/media/reviews/verona.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    mapX: 31.8,
    mapY: 35.2,
    tone: 5,
  },
];
