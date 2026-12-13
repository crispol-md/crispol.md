export type ReviewTone = 1 | 2 | 3 | 4 | 5;
export type ReviewRegionGroup = "chisinau" | "balti" | "moldova";

export interface ClientReview {
  id: string;
  authorName: string;
  initials: string;
  avatarUrl?: string;
  avatarBg: string;
  city: {
    ru: string;
    ro: string;
  };
  regionGroup: ReviewRegionGroup;
  originalLang: "ru" | "ro";
  originalText: string;
  translatedText: string;
  productSlug: string;
  realPhotos: string[];
  reviewPhoto: string;
  rating: 5;
  dateLabel: {
    ru: string;
    ro: string;
  };
  datePublished: string;
  featuredOnMap?: boolean;
  /** Percentage coordinates (0..100) calibrated on 768x1024 PNG map */
  mapX?: number;
  mapY?: number;
  tone: ReviewTone;
}

export const CLIENT_REVIEWS: ClientReview[] = [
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
      "Долго искали диван в зал на Ботанике, чтобы раскладывался без усилий. Выбрали готовый Nova из наличия: привезли в пятницу из Бельц бесплатно, дали всё осмотреть и только потом мы рассчитались. Спать удобно, бежевый велюр очень приятный.",
    translatedText:
      "Am căutat o canapea pentru living la Botanica să se desfacă ușor. Am ales Nova din stoc: au adus-o vineri gratis din Bălți, ne-au lăsat să o verificăm și abia apoi am achitat. Se doarme comod, iar velurul bej arată cald.",
    productSlug: "nova",
    realPhotos: [
      "/media/reviews/nova/01.jpg",
      "/media/reviews/nova/02.jpg",
      "/media/reviews/nova/03.jpg",
    ],
    reviewPhoto: "/media/reviews/nova/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-18",
    featuredOnMap: true,
    mapX: 62.6,
    mapY: 57.6,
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
    realPhotos: [
      "/media/reviews/siena/01.jpg",
      "/media/reviews/siena/02.jpg",
      "/media/reviews/siena/03.jpg",
    ],
    reviewPhoto: "/media/reviews/siena/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    datePublished: "2026-09-22",
    featuredOnMap: true,
    mapX: 63.0,
    mapY: 39.2,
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
      "Заказали кровать Alba под матрас 160 на 200 см. Перед пошивом ребята сняли видео ткани при дневном свете и подсказали точные внешние габариты каркаса, чтобы стала у простенка. Сделали за 10 дней, ящик открывается мягко и без скрипа.",
    translatedText:
      "Am comandat patul Alba pentru salteaua noastră de 160 pe 200 cm. Înainte de producție ne-au trimis video cu stofa la lumină naturală și dimensiunile exacte ale cadrului. A fost gata în 10 zile, iar lada se ridică lin și fără scârțâit.",
    productSlug: "alba",
    realPhotos: [
      "/media/reviews/alba/01.jpg",
      "/media/reviews/alba/02.jpg",
      "/media/reviews/alba/03.jpg",
    ],
    reviewPhoto: "/media/reviews/alba/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-09",
    featuredOnMap: true,
    mapX: 51.0,
    mapY: 44.0,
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
      "Хотелось большой диван в гостиную на Чеканы. Ребята перед отправкой сняли видео ткани при дневном свете и уточнили проём лифта. Занесли на 5 этаж, собрали за 15 минут, в два короба сразу убрали все гостевые подушки.",
    translatedText:
      "Ne doream o canapea mare pentru living la Ciocana. Băieții ne-au trimis video cu stofa la lumină naturală și au verificat dimensiunile liftului. Au urcat-o la etajul 5 și au montat-o în 15 minute, iar în cele două lăzi a încăput tot.",
    productSlug: "giga",
    realPhotos: [
      "/media/reviews/giga/01.jpg",
      "/media/reviews/giga/02.jpg",
      "/media/reviews/giga/03.jpg",
    ],
    reviewPhoto: "/media/reviews/giga/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    datePublished: "2026-08-26",
    featuredOnMap: true,
    mapX: 68.4,
    mapY: 46.2,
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
      "С малышом искали кровать без острых углов на Телецентр. Взяли готовую Linea со склада: бока мягкие, каркас вообще не скрипит. Водитель позвонил заранее в четверг, привезли, собрали за 300 леев, и мы рассчитались после осмотра.",
    translatedText:
      "Cu copil mic căutam un pat fără colțuri tari la Telecentru. Am luat Linea din stoc: margini moi, cadrul nu scârțâie deloc. Șoferul a sunat din timp joi, au adus, au montat cu 300 MDL și am achitat după verificare.",
    productSlug: "linea",
    realPhotos: [
      "/media/reviews/linea/01.jpg",
      "/media/reviews/linea/02.jpg",
      "/media/reviews/linea/03.jpg",
    ],
    reviewPhoto: "/media/reviews/linea/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    datePublished: "2026-11-12",
    featuredOnMap: true,
    mapX: 44.6,
    mapY: 58.6,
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
      "Am ales canapeaua Cloud pentru formele moi în livingul din Buiucani. Se desface ușor fără să zgârie parchetul, are loc pentru perne, iar când fetița a scăpat suc pe braț, l-am șters ușor cu un șervețel.",
    translatedText:
      "Выбрали диван Cloud для гостиной на Буюканах из-за мягких форм. Раскладывается легко и не царапает паркет, есть ниша для подушек, а когда дочка пролила сок на подлокотник, всё вытерлось обычной салфеткой.",
    productSlug: "cloud",
    realPhotos: [
      "/media/reviews/cloud/01.jpg",
      "/media/reviews/cloud/02.jpg",
      "/media/reviews/cloud/03.jpg",
    ],
    reviewPhoto: "/media/reviews/cloud/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-25",
    featuredOnMap: true,
    mapX: 37.2,
    mapY: 50.8,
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
      "Pentru apartamentul nostru mic de la Poșta Veche aveam nevoie de o canapea compactă. Luna în bucle alb-lăptos arată foarte aerisit, o desfacem ușor pentru oaspeți, iar livrarea din Bălți a fost gratis.",
    translatedText:
      "Для небольшой квартиры на Старой Почте искали компактный диван. Взяли Luna в молочном букле, смотрится очень легко, раскладывается за пару секунд для гостей, а доставка из Бельц вышла бесплатной.",
    productSlug: "luna",
    realPhotos: [
      "/media/reviews/luna/01.jpg",
      "/media/reviews/luna/02.jpg",
      "/media/reviews/luna/03.jpg",
    ],
    reviewPhoto: "/media/reviews/luna/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    datePublished: "2026-09-14",
    featuredOnMap: true,
    mapX: 47.0,
    mapY: 37.0,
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
      "Am luat patul Riva la Sculeni și cel mai mult ne place spătarul cu două perne moi, stăm seara cu cartea fără perne în plus. Sub saltea este ladă încăpătoare pentru lenjerie, iar livrarea joi a fost gratuită.",
    translatedText:
      "Взяли кровать Riva на Скулянку, и больше всего нравится изголовье с двумя мягкими подушками, удобно опираться вечером с книгой. Под матрасом вместительный короб, доставка в четверг была бесплатной.",
    productSlug: "riva",
    realPhotos: [
      "/media/reviews/riva/01.jpg",
      "/media/reviews/riva/02.jpg",
      "/media/reviews/riva/03.jpg",
    ],
    reviewPhoto: "/media/reviews/riva/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    datePublished: "2026-08-19",
    featuredOnMap: true,
    mapX: 39.4,
    mapY: 42.4,
    tone: 3,
  },
  {
    id: "rev-balti-mars",
    authorName: "Сергей и Анна Б.",
    initials: "СБ",
    avatarBg: "#5A574F",
    city: {
      ru: "Бельцы, Центр",
      ro: "Bălți, Centru",
    },
    regionGroup: "balti",
    originalLang: "ru",
    originalText:
      "Приехали на Пушкина 98 посидеть на диванах вживую. Mars понравился за 10 минут: ровное место на стальном каркасе и без лишних подлокотников. Забрали готовый вариант прямо на этой же неделе, в жилой комнате стал как влитой.",
    translatedText:
      "Am trecut pe str. Pușkin 98 să testăm canapelele pe loc. Mars ne-a plăcut din prima: loc drept pe cadru de oțel și fără brațe masive. Am luat varianta gata chiar în aceeași săptămână și s-a potrivit perfect în cameră.",
    productSlug: "mars",
    realPhotos: [
      "/media/reviews/mars/01.jpg",
      "/media/reviews/mars/02.jpg",
      "/media/reviews/mars/03.jpg",
    ],
    reviewPhoto: "/media/reviews/mars/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    datePublished: "2026-11-05",
    featuredOnMap: true,
    mapX: 28.0,
    mapY: 31.2,
    tone: 4,
  },
  {
    id: "rev-balti-plana",
    authorName: "Tatiana Cojocaru",
    initials: "TC",
    avatarBg: "#7D563C",
    city: {
      ru: "Бельцы, БАМ",
      ro: "Bălți, BAM",
    },
    regionGroup: "balti",
    originalLang: "ro",
    originalText:
      "Aveam deja o saltea bună de 160 pe 200 cm și căutam un pat simplu fără mecanism de ridicare. Plana pe placaj stratificat a fost gata în 8 zile, băieții l-au montat rapid cu 200 MDL, nu scârțâie deloc.",
    translatedText:
      "У нас уже был хороший матрас 160 на 200 см, поэтому искали простую кровать без подъёмника. Plana на фанерных ламелях была готова за 8 дней, мастера собрали за 200 леев, стоит крепко и тихо.",
    productSlug: "plana",
    realPhotos: [
      "/media/reviews/plana/01.jpg",
      "/media/reviews/plana/02.jpg",
      "/media/reviews/plana/03.jpg",
    ],
    reviewPhoto: "/media/reviews/plana/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-11",
    featuredOnMap: true,
    mapX: 35.6,
    mapY: 36.6,
    tone: 5,
  },
  {
    id: "rev-botanica-trio",
    authorName: "Максим Попов",
    initials: "МП",
    avatarBg: "#47494D",
    city: {
      ru: "Кишинёв, Ботаника",
      ro: "Chișinău, Botanica",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Брал диван Trio в графитовом велюре для съёмной квартиры на Ботанике. Нужно было спальное место подлиннее (2.20 м) и ящик для вещей. Привезли в пятницу прямо к подъезду, подняли на 4 этаж за 200 леев.",
    translatedText:
      "Am luat canapeaua Trio în velur grafit pentru un apartament la Botanica. Aveam nevoie de spațiu mai lung de dormit (2.20 m) și ladă pentru lucruri. Au adus-o vineri direct la scară, urcarea la etajul 4 a costat 200 MDL.",
    productSlug: "trio",
    realPhotos: [
      "/media/reviews/trio/01.jpg",
      "/media/reviews/trio/02.jpg",
      "/media/reviews/trio/03.jpg",
    ],
    reviewPhoto: "/media/reviews/trio/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-29",
    tone: 1,
  },
  {
    id: "rev-balti-como",
    authorName: "Вадим и Оксана Л.",
    initials: "ВЛ",
    avatarBg: "#39443A",
    city: {
      ru: "Бельцы",
      ro: "Bălți",
    },
    regionGroup: "balti",
    originalLang: "ru",
    originalText:
      "Мои родители брали у Crispol диван ещё лет 18 назад здесь в Бельцах, и он до сих пор стоит целый. Когда обустраивали свою спальню, сразу поехали заказывать кровать Como. Взяли в комплекте с матрасом Comfort, газлифт держит отлично.",
    translatedText:
      "Părinții mei au cumpărat o canapea de la Crispol încă acum vreo 18 ani aici în Bălți și stă întreagă și azi. Când ne-am amenajat dormitorul, am mers direct la ei după patul Como cu saltea Comfort, pistoanele țin foarte bine.",
    productSlug: "como",
    realPhotos: [
      "/media/reviews/como/01.jpg",
      "/media/reviews/como/02.jpg",
      "/media/reviews/como/03.jpg",
    ],
    reviewPhoto: "/media/reviews/como/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    datePublished: "2026-11-18",
    tone: 2,
  },
  {
    id: "rev-riscani-aero",
    authorName: "Radu Munteanu",
    initials: "RM",
    avatarBg: "#2F4759",
    city: {
      ru: "Кишинёв, Рышкановка",
      ro: "Chișinău, Rîșcani",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Ne-am dorit un pat pe picioare înalte să intre robotul aspirator dedesubt fără probleme. Modelul Aero a ieșit exact cum ne trebuia: tăblie moale în pătrate și preț foarte bun la comandă, gata în 9 zile.",
    translatedText:
      "Искали кровать на высоких ножках, чтобы под ней спокойно проезжал робот-пылесос. Aero оказалась именно тем, что нужно: мягкое изголовье квадратами и честная цена под заказ, сшили за 9 дней.",
    productSlug: "aero",
    realPhotos: [
      "/media/reviews/aero/01.jpg",
      "/media/reviews/aero/02.jpg",
      "/media/reviews/aero/03.jpg",
    ],
    reviewPhoto: "/media/reviews/aero/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    datePublished: "2026-09-07",
    tone: 3,
  },
  {
    id: "rev-buiucani-cruz",
    authorName: "Елена и Игорь С.",
    initials: "ЕС",
    avatarBg: "#4A372D",
    city: {
      ru: "Кишинёв, Буюканы",
      ro: "Chișinău, Buiucani",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Искали недорогой угловой диван в тёмно-шоколадном велюре на Буюканы. У Cruz оттоманка с газлифтом и спальное место Дельфин, пользуемся каждый вечер. За свои 8 300 леев конструкция очень сбитая.",
    translatedText:
      "Căutam un colțar practic în velur ciocolată pentru Buiucani. Cruz are otoman cu piston și extensie Delfin pe care o folosim zilnic. Pentru 8 300 MDL construcția este foarte solidă.",
    productSlug: "cruz",
    realPhotos: [
      "/media/reviews/cruz/01.jpg",
      "/media/reviews/cruz/02.jpg",
      "/media/reviews/cruz/03.jpg",
    ],
    reviewPhoto: "/media/reviews/cruz/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-03",
    tone: 4,
  },
  {
    id: "rev-orhei-orion",
    authorName: "Mihail și Olga V.",
    initials: "MV",
    avatarBg: "#6C7654",
    city: {
      ru: "Оргеев",
      ro: "Orhei",
    },
    regionGroup: "moldova",
    originalLang: "ro",
    originalText:
      "Am comandat canapeaua Orion cu livrare la Orhei. Din start ne-au calculat transparent transportul din Bălți (9 MDL/km), fără surprize la poartă. Șezutul este adânc și foarte comod, cusăturile sunt drepte.",
    translatedText:
      "Заказали диван Orion с доставкой в Оргеев. Сразу честно посчитали дорогу от Бельц (9 MDL/км), без сюрпризов по приезду. Посадка глубокая и удобная, простёжка ровная по всей длине.",
    productSlug: "orion",
    realPhotos: [
      "/media/reviews/orion/01.jpg",
      "/media/reviews/orion/02.jpg",
      "/media/reviews/orion/03.jpg",
    ],
    reviewPhoto: "/media/reviews/orion/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    datePublished: "2026-09-27",
    tone: 5,
  },
  {
    id: "rev-balti-prado",
    authorName: "Александр Т.",
    initials: "АТ",
    avatarBg: "#5A574F",
    city: {
      ru: "Бельцы",
      ro: "Bălți",
    },
    regionGroup: "balti",
    originalLang: "ru",
    originalText:
      "Выбирали рогожку, чтобы не было разводов от воды и следов лап. Prado в бежево-оливковой рогожке смотрится спокойно, подлокотники мягкие под углом. Ребята привезли по Бельцам бесплатно, занесли вдвоём аккуратно.",
    translatedText:
      "Am ales rogojină să nu rămână urme. Prado în nuanță bej-măslinie arată calm, iar brațele moi sunt foarte comode. Livrarea în Bălți a fost gratuită, au urcat canapeaua cu grijă.",
    productSlug: "prado",
    realPhotos: [
      "/media/reviews/prado/01.jpg",
      "/media/reviews/prado/02.jpg",
      "/media/reviews/prado/03.jpg",
    ],
    reviewPhoto: "/media/reviews/prado/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Август 2026",
      ro: "August 2026",
    },
    datePublished: "2026-08-11",
    tone: 1,
  },
  {
    id: "rev-centru-neo",
    authorName: "Марина Драган",
    initials: "МД",
    avatarBg: "#47494D",
    city: {
      ru: "Кишинёв, Центр",
      ro: "Chișinău, Centru",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Нужен был строгий прямой диван в рабочий кабинет с гостевым местом 160 на 200 см. Neo в светло-сером велюре раскладывается вперёд Еврокнижкой, короб снизу вмещает весь комплект белья. Забрали сами с Calea Orheiului в удобный час.",
    translatedText:
      "Aveam nevoie de o canapea dreaptă pentru birou cu spațiu de dormit 160 pe 200 cm. Neo pe velur gri deschis se desface ușor, lada încape toată lenjeria. Am ridicat-o comod chiar de pe Calea Orheiului.",
    productSlug: "neo",
    realPhotos: [
      "/media/reviews/neo/01.jpg",
      "/media/reviews/neo/02.jpg",
      "/media/reviews/neo/03.jpg",
    ],
    reviewPhoto: "/media/reviews/neo/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-15",
    tone: 2,
  },
  {
    id: "rev-sculeni-vesta",
    authorName: "Doina Lungu",
    initials: "DL",
    avatarBg: "#8B5E42",
    city: {
      ru: "Кишинёв, Скулянка",
      ro: "Chișinău, Sculeni",
    },
    regionGroup: "chisinau",
    originalLang: "ro",
    originalText:
      "Avem o cameră îngustă la Sculeni și Vesta de 1.70 m lățime s-a potrivit la fix, iar când se desface iese un pat adevărat de 170 pe 200 cm. Stofa rezistă bine și se curăță simplu cu o cârpă umedă.",
    translatedText:
      "Комната на Скулянке небольшая, поэтому диван Vesta шириной 1.70 м встал идеально, а в разложенном виде даёт полноценную кровать 170 на 200 см. Ткань плотная, чистится обычной влажной салфеткой.",
    productSlug: "vesta",
    realPhotos: [
      "/media/reviews/vesta/01.jpg",
      "/media/reviews/vesta/02.jpg",
      "/media/reviews/vesta/03.jpg",
    ],
    reviewPhoto: "/media/reviews/vesta/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    datePublished: "2026-09-19",
    tone: 3,
  },
  {
    id: "rev-ciocana-domino",
    authorName: "Денис и Ольга М.",
    initials: "ДМ",
    avatarBg: "#2F4759",
    city: {
      ru: "Кишинёв, Чеканы",
      ro: "Chișinău, Ciocana",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Заказали кровать Domino в глубоком петрольном велюре, боялись, что цвет на фото и вживую будет отличаться. Менеджер прислал видео у окна в цеху, оттенок попал точь-в-точь. Каркас мощный, бельевой короб огромный.",
    translatedText:
      "Am comandat patul Domino în velur petrol și ne temeam să nu difere nuanța. Managerul ne-a trimis video la fereastră în atelier, culoarea a ieșit exact cum trebuia. Cadrul este solid, iar lada foarte mare.",
    productSlug: "domino",
    realPhotos: [
      "/media/reviews/domino/01.jpg",
      "/media/reviews/domino/02.jpg",
      "/media/reviews/domino/03.jpg",
    ],
    reviewPhoto: "/media/reviews/domino/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Ноябрь 2026",
      ro: "Noiembrie 2026",
    },
    datePublished: "2026-11-21",
    tone: 4,
  },
  {
    id: "rev-telecentru-verona",
    authorName: "Светлана Паскару",
    initials: "СП",
    avatarBg: "#6A4C3B",
    city: {
      ru: "Кишинёв, Телецентр",
      ro: "Chișinău, Telecentru",
    },
    regionGroup: "chisinau",
    originalLang: "ru",
    originalText:
      "Очень понравилась каретная стяжка на изголовье Verona. Долго сравнивала цены по салонам Кишинёва, здесь с подъёмником и доставкой вышло заметно дешевле. Проверили все швы при получении, всё сделано аккуратно.",
    translatedText:
      "Mi-a plăcut mult tăblia cu capitonaj a patului Verona. Am comparat prețurile prin saloanele din Chișinău, aici cu tot cu mecanism de ridicare a ieșit mult mai avantajos. Am verificat cusăturile la livrare, totul este îngrijit.",
    productSlug: "verona",
    realPhotos: [
      "/media/reviews/verona/01.jpg",
      "/media/reviews/verona/02.jpg",
      "/media/reviews/verona/03.jpg",
    ],
    reviewPhoto: "/media/reviews/verona/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Октябрь 2026",
      ro: "Octombrie 2026",
    },
    datePublished: "2026-10-22",
    tone: 5,
  },
  {
    id: "rev-balti-moderna",
    authorName: "Serghei și Lucia B.",
    initials: "SB",
    avatarBg: "#6C7654",
    city: {
      ru: "Бельцы",
      ro: "Bălți",
    },
    regionGroup: "balti",
    originalLang: "ro",
    originalText:
      "Pentru dormitorul de oaspeți am luat patul Moderna fără mecanism, la 5 500 MDL cu lamele din placaj stratificat este cea mai corectă variantă. A fost gata în 10 zile, montajul a durat 20 de minute.",
    translatedText:
      "Для гостевой спальни заказали кровать Moderna без механизма: за 5 500 MDL с фанерными ламелями это самый честный вариант. Изготовили за 10 дней, сборка заняла 20 минут.",
    productSlug: "moderna",
    realPhotos: [
      "/media/reviews/moderna/01.jpg",
      "/media/reviews/moderna/02.jpg",
      "/media/reviews/moderna/03.jpg",
    ],
    reviewPhoto: "/media/reviews/moderna/01.jpg",
    rating: 5,
    dateLabel: {
      ru: "Сентябрь 2026",
      ro: "Septembrie 2026",
    },
    datePublished: "2026-09-03",
    tone: 1,
  },
];

export const MAP_REVIEWS: ClientReview[] = CLIENT_REVIEWS.filter(
  (item) => item.featuredOnMap && typeof item.mapX === "number" && typeof item.mapY === "number"
);

export function getReviewByProductSlug(slug: string): ClientReview | undefined {
  return CLIENT_REVIEWS.find((item) => item.productSlug === slug);
}

export function getReviewsByProductSlug(slug: string): ClientReview[] {
  return CLIENT_REVIEWS.filter((item) => item.productSlug === slug);
}
