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
  regionGroup: "chisinau" | "balti" | "moldova";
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
  /** Coordinates in 480x560 Moldova halftone SVG coordinate system */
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
      "Заказывали диван Nova в бежевом велюре с доставкой на Ботанику. Привезли из Бельц бесплатно, подняли и занесли в комнату, мы всё осмотрели и только потом рассчитались. Раскладывается мягко, спим на нём каждый день — стыка вообще не чувствуется.",
    translatedText:
      "Am comandat canapeaua Nova în velur bej cu livrare la Botanica. Au adus-o gratuit din Bălți, au urcat-o în cameră, am verificat-o complet și abia apoi am achitat. Se extinde lin, dormim pe ea zilnic și îmbinarea nu se simte deloc.",
    productSlug: "nova",
    reviewPhoto: "/media/reviews/nova.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    mapX: 328,
    mapY: 354,
    tone: 1,
  },
  {
    id: "rev-ryshkanovka-siena",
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
      "Выбирали кровать Siena 160×200 в серой антикоготь-ткани, потому что дома кот. За три месяца ни одной зацепки, ткань выглядит как новая. Газлифт поднимает матрас плавно, а короб под кроватью спокойно вместил все зимние одеяла и чемоданы.",
    translatedText:
      "Am ales patul Siena 160×200 în stofă gri anti-gheare, deoarece avem motan acasă. În trei luni nu a apărut nicio agățare, țesătura arată ca nouă. Pistoanele ridică salteaua ușor, iar lada încape toate plăpumile de iarnă și valizele.",
    productSlug: "siena",
    reviewPhoto: "/media/reviews/siena.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    mapX: 330,
    mapY: 250,
    tone: 2,
  },
  {
    id: "rev-centr-alba",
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
      "В спальне была ниша нестандартной длины, и менеджер предложил уменьшить изголовье и царгу кровати Alba на 5 см под наш размер. Всё встало миллиметр в миллиметр. Швы на вертикальных полосах ровные, без перекосов.",
    translatedText:
      "În dormitor aveam o nișă cu lungime nestandardă, iar managerul ne-a ajutat să ajustăm tăblia și cadrul patului Alba cu 5 cm exact după dimensiunile noastre. S-a încadrat milimetric, iar cusăturile verticale sunt perfect drepte.",
    productSlug: "alba",
    reviewPhoto: "/media/reviews/alba.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    mapX: 288,
    mapY: 298,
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
      "Искали глубокий прямой диван для гостиной без лишней салонной накрутки — выбрали Giga в молочном велюре. Порадовало, что заранее прислали живые фото оттенков и уточнили проём лифта. Вживую смотрится благородно и очень мягко держит спину.",
    translatedText:
      "Căutam o canapea dreaptă adâncă pentru living fără adaosuri de showroom și am ales Giga în velur crem. Ne-a plăcut că ne-au trimis din timp poze reale ale nuanțelor și au verificat dimensiunea liftului. În realitate arată rafinat și susține foarte bine spatele.",
    productSlug: "giga",
    reviewPhoto: "/media/reviews/giga.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    mapX: 356,
    mapY: 302,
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
      "Понравился геометрический рисунок изголовья модели Linea — заказали в тёплом серо-тауповом оттенке. Каркас не скрипит, углы мягкие и аккуратные, даже с маленьким ребёнком в спальне безопасно. Оплатили водителю наличными после проверки.",
    translatedText:
      "Ne-a plăcut geometria tăbliei modelului Linea și am comandat-o într-o nuanță caldă de taupe-gri. Carcasa nu scârțâie deloc, colțurile sunt moi și finisate atent — foarte practic cu copil mic. Am achitat numerar șoferului după verificare.",
    productSlug: "linea",
    reviewPhoto: "/media/reviews/linea.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    mapX: 256,
    mapY: 354,
    tone: 5,
  },
  {
    id: "rev-balti-cruz",
    authorName: "Сергей Лупу",
    initials: "СЛ",
    avatarBg: "#4B5548",
    city: {
      ru: "Бельцы, мкр. Дачия",
      ro: "Bălți, cart. Dacia",
    },
    regionGroup: "balti",
    originalLang: "ru",
    originalText:
      "Мы сами из Бельц, заехали на фабрику на Пушкина 98А посмотреть ткани вживую и сразу оформили угловой диван Cruz. Видно, что люди делают мебель много лет — всё чётко подогнано, угол поменяли под нашу планировку, доставили по городу бесплатно.",
    translatedText:
      "Suntem din Bălți, am trecut direct pe la fabrica de pe str. Pușkin 98A să vedem stofele pe viu și am comandat colțarul Cruz. Se vede experiența de ani buni — totul e îmbinat precis, colțul a fost adaptat camerei noastre, iar livrarea în oraș a fost gratuită.",
    productSlug: "cruz",
    reviewPhoto: "/media/reviews/cruz.jpg",
    rating: 5,
    dateLabel: {
      ru: "Июль 2026",
      ro: "Iulie 2026",
    },
    mapX: 160,
    mapY: 192,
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
      "Am ales canapeaua Cloud cu cotiere rotunjite în nuanță măslinie cu paspoal contrastant. Arată exact ca în fotografiile de pe site, iar stofa Waterproof chiar respinge cafeaua și apa — am testat deja cu un șervețel uscat fără urme.",
    translatedText:
      "Выбрали диван Cloud с мягкими закруглёнными подлокотниками в оливковом оттенке с контрастным кантом. Выглядит точь-в-точь как на фото, а ткань Waterproof реально не впитывает кофе и воду — проверили сухой салфеткой без единого следа.",
    productSlug: "cloud",
    reviewPhoto: "/media/reviews/cloud.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    mapX: 228,
    mapY: 302,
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
      "Pentru garsonieră aveam nevoie de o canapea compactă fără brațe masive. Luna în bucle alb-lăptos a eliberat mult spațiu în cameră și are o ladă surprinzător de încăpătoare. Livrarea spre Chișinău a fost gratuită și punctuală.",
    translatedText:
      "Для студии нужен был компактный диван без громоздких подлокотников. Модель Luna в молочном букле освободила место в комнате и при этом имеет неожиданно вместительный короб. Доставка в Кишинёв была бесплатной и точно по времени.",
    productSlug: "luna",
    reviewPhoto: "/media/reviews/luna.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    mapX: 248,
    mapY: 250,
    tone: 3,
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
      "Cunoaștem fabrica Crispol din Bălți încă de acum câțiva ani, așa că pentru apartamentul nou am comandat tot aici patul Verona în velur gri deschis. Capitoneul tăbliei este făcut foarte îngrijit, fără cute, iar livrarea a venit exact când am convenit.",
    translatedText:
      "Знаем фабрику Crispol в Бельцах уже не первый год, поэтому в новую квартиру снова заказали у них кровать Verona в светло-сером велюре. Каретная стяжка изголовья выполнена очень аккуратно, без складок, привезли точно в оговорённый день.",
    productSlug: "verona",
    reviewPhoto: "/media/reviews/verona.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    mapX: 240,
    mapY: 168,
    tone: 4,
  },
  {
    id: "rev-orhei-riva",
    authorName: "Ion Rotaru",
    initials: "IR",
    avatarBg: "#6A4C3B",
    city: {
      ru: "Орхей",
      ro: "Orhei",
    },
    regionGroup: "moldova",
    originalLang: "ro",
    originalText:
      "Am comandat patul Riva cu livrare în Orhei și ne-am bucurat mult de calitatea lamelelor din lemn și a cadrului solid. Managerul ne-a trimis video înainte de expediere, iar băieții au adus totul în siguranță. Preț cinstit față de magazine.",
    translatedText:
      "Заказывали кровать Riva с доставкой в Орхей — очень довольны качеством деревянных ламелей и прочного основания. Менеджер прислал видео перед отправкой, привезли всё аккуратно. Цена заметно честнее, чем в салонах.",
    productSlug: "riva",
    reviewPhoto: "/media/reviews/riva.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    mapX: 298,
    mapY: 200,
    tone: 5,
  },
];
