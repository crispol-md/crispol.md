import type { CatalogCardItem, Locale, Product } from "@/types/catalog";
import { getCategoryLabel } from "@/lib/format";

export { getCategoryLabel };

function buildRenders(slug: string, order: number[]): string[] {
  return order.map((idx) => {
    const num = String(idx).padStart(2, "0");
    return `/media/renders/${slug}/${num}.jpg`;
  });
}

export const CATALOG: Product[] = [
  // ======================== SOFAS (14) ========================
  {
    slug: "giga",
    name: "Giga",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 14200,
    featured: false,
    dimensions: "2.60 × 1.15 м",
    sleepingArea: "2.60 × 1.65 м",
    mechanism: {
      ru: "Еврокнижка (выкатной)",
      ro: "Eurocarte (extensibil)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Два независимых ламинированных ящика",
      ro: "Două lăzi independente laminate",
    },
    summary: {
      ru: "Глубокая посадка и два ящика для белья.",
      ro: "Șezut adânc și două lăzi pentru lenjerie.",
    },
    description: {
      ru: "На широком сиденье можно устроиться с ногами. Под каждой секцией свой ящик — одеяло и подушки удобно хранить отдельно.",
      ro: "Șezutul adânc îți lasă loc să stai cu picioarele strânse. Sub fiecare secțiune ai câte o ladă, una pentru plapumă și alta pentru perne.",
    },
    highlights: {
      ru: [
        "Усиленный двухсекционный каркас из ДСП и ЛДСП с поролоном высокой плотности и пружинным блоком",
        "Два раздельных ламинированных ящика для белья и подушек",
        "Простая выкатная «Еврокнижка» для раскладывания каждый день",
      ],
      ro: [
        "Carcasă întărită din două secțiuni din PAL și PAL melaminat cu burete dens și arcuri",
        "Două compartimente laminate separate pentru lenjerie și perne",
        "Mecanism practic «Eurocarte» extensibil pentru utilizare zilnică",
      ],
    },
    renders: buildRenders("giga", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/psYg2IWER7o",
    youtubeId: "psYg2IWER7o",
    defaultTextureId: "velour",
    defaultColorId: "white",
  },
  {
    slug: "nova",
    name: "Nova",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 14500,
    featured: false,
    dimensions: "2.00 × 1.15 м",
    sleepingArea: "1.85 × 2.00 м",
    mechanism: {
      ru: "Выкатной механизм",
      ro: "Mecanism extensibil înainte",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Без ящика (акцент на глубину спального места)",
      ro: "Fără ladă (accent pe adâncimea de dormit)",
    },
    summary: {
      ru: "Два метра вдоль стены, широкое место для сна.",
      ro: "Doi metri la perete și loc generos pentru somn.",
    },
    description: {
      ru: "Nova раскладывается вперёд. Для сна получается 185 × 200 см, поэтому перед диваном стоит оставить место для выкатной части.",
      ro: "Nova se extinde în față și oferă 185 × 200 cm pentru somn. Lasă loc în fața canapelei pentru partea culisantă.",
    },
    highlights: {
      ru: [
        "Широкое спальное место 1.85 × 2.00 м на выкатном механизме",
        "Плотный мебельный поролон и пружинный блок для сна каждый день",
        "Доступен в велюре, букле, рогожке, Антикоготь или Waterproof",
      ],
      ro: [
        "Suprafață mare de dormit 1.85 × 2.00 m pe mecanism extensibil",
        "Burete dens de mobilier și bloc de arcuri pentru somn zilnic",
        "Disponibilă în velur, bucle, rogojină, Anti-gheare sau Waterproof",
      ],
    },
    renders: buildRenders("nova", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/XH0MIh9HkuQ",
    youtubeId: "XH0MIh9HkuQ",
    defaultTextureId: "velour",
    defaultColorId: "cappuccino",
  },
  {
    slug: "orion",
    name: "Orion",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 13000,
    featured: false,
    dimensions: "1.90 × 1.05 м",
    sleepingArea: "2.25 × 1.90 м",
    mechanism: {
      ru: "Выкатной механизм",
      ro: "Mecanism extensibil înainte",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Без бельевого короба",
      ro: "Fără ladă de depozitare",
    },
    summary: {
      ru: "Стёганое сиденье и спальное место длиной 225 см.",
      ro: "Șezut matlasat și 225 cm lungime pentru somn.",
    },
    description: {
      ru: "Глубокие подушки задают мягкий силуэт Orion. Сиденье выдвигается вперёд, так что даже при ширине дивана 190 см можно вытянуться во весь рост.",
      ro: "Pernele adânci rotunjesc conturul canapelei. La o lățime de 190 cm, Orion se extinde în față și îți lasă loc să te întinzi.",
    },
    highlights: {
      ru: [
        "Длинное спальное место 2.25 × 1.90 м для комфортного сна",
        "Прочная стёжка сиденья, чтобы ткань не собиралась в складки",
        "Широкие устойчивые подлокотники и жёсткий каркас",
      ],
      ro: [
        "Spațiu extins de dormit de 2.25 × 1.90 m pentru confort deplin",
        "Cusături structurale ce împiedică întinderea stofei în timp",
        "Cotiere late și carcasă solidă din PAL și lemn",
      ],
    },
    renders: buildRenders("orion", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/t8RMnhM5ERs",
    youtubeId: "t8RMnhM5ERs",
    defaultTextureId: "velour",
    defaultColorId: "olive",
  },
  {
    slug: "prado",
    name: "Prado",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 11000,
    featured: false,
    dimensions: "1.90 × 1.15 м",
    sleepingArea: "1.50 × 1.90 м",
    mechanism: {
      ru: "Еврокнижка",
      ro: "Eurocarte",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Без бельевого короба",
      ro: "Fără ladă de depozitare",
    },
    summary: {
      ru: "Диван для гостиной или кабинета.",
      ro: "Canapea pentru living sau birou.",
    },
    description: {
      ru: "У Prado есть подлокотники, на которые можно опереться за чтением. Если гости остаются на ночь, разложите «Еврокнижку» — получится 150 × 190 см.",
      ro: "Cotierele îți oferă sprijin când citești. Dacă rămân musafiri peste noapte, mecanismul Eurocarte deschide un spațiu de dormit de 150 × 190 cm.",
    },
    highlights: {
      ru: [
        "Удобные мягкие подлокотники с наклоном для опоры",
        "Ровное спальное место на надёжной «Еврокнижке»",
        "Пошив в любом оттенке велюра, рогожки или Антикоготь",
      ],
      ro: [
        "Cotiere moi înclinate ergonomic pentru sprijin comod",
        "Suprafață dreaptă de dormit prin mecanismul «Eurocarte»",
        "Tapițerie la alegere din toată gama de stofe Crispol",
      ],
    },
    renders: buildRenders("prado", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/kLrP8R3VHUE",
    youtubeId: "kLrP8R3VHUE",
    defaultTextureId: "velour",
    defaultColorId: "sage",
  },
  {
    slug: "luna",
    name: "Luna",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 8800,
    featured: true,
    dimensions: "2.00 × 0.90 м",
    sleepingArea: "1.45 × 2.00 м",
    mechanism: {
      ru: "Еврокнижка",
      ro: "Eurocarte",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Без бельевого короба",
      ro: "Fără ladă de depozitare",
    },
    summary: {
      ru: "Мягкие торцы и округлый силуэт.",
      ro: "Capete tapițate și linii rotunjite.",
    },
    description: {
      ru: "В букле изгибы Luna выделяет рельеф ткани, в велюре — мягкая игра света. В сложенном виде глубина дивана всего 90 см.",
      ro: "Buclele scot în evidență curbele canapelei, iar velurul le pune în valoare prin jocul de lumină. Luna are o adâncime de 90 cm când este strânsă.",
    },
    highlights: {
      ru: [
        "Мягкие скруглённые формы без твёрдых выступающих углов",
        "Компактная глубина 0.90 м в собранном виде",
        "Простая трансформация «Еврокнижка» для сна каждый день",
      ],
      ro: [
        "Contururi moi și rotunjite fără colțuri tari expuse",
        "Adâncime compactă de 0.90 m când este strânsă",
        "Extindere simplă «Eurocarte» pentru utilizare zilnică",
      ],
    },
    renders: buildRenders("luna", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/plKykqk4-7c",
    youtubeId: "plKykqk4-7c",
    defaultTextureId: "boucle",
    defaultColorId: "ivory",
  },
  {
    slug: "polo",
    name: "Polo",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 8800,
    featured: false,
    dimensions: "2.10 × 1.00 м",
    sleepingArea: "1.45 × 2.10 м",
    mechanism: {
      ru: "Еврокнижка (шаговый пантограф)",
      ro: "Eurocarte (pantograf pas cu pas)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный ламинированный короб",
      ro: "Ladă spațioasă laminată pentru lenjerie",
    },
    summary: {
      ru: "Шаговый механизм и короб для постельного белья.",
      ro: "Mecanism cu pantograf și ladă pentru lenjerie.",
    },
    description: {
      ru: "При раскладывании сиденье приподнимается и делает шаг вперёд. Его не нужно тянуть по ковру. Постель можно убрать в ламинированный короб.",
      ro: "La deschidere, șezutul se ridică și înaintează fără să alunece pe covor. Dimineața poți pune așternuturile în lada laminată.",
    },
    highlights: {
      ru: [
        "Шаговая «Еврокнижка» (пантограф) бережёт паркет, ламинат и ковры",
        "Длинное спальное место 2.10 × 1.45 м и вместительный короб",
        "Удобная длина 2.10 м для комфортного сна",
      ],
      ro: [
        "Mecanismul «Eurocarte» pas cu pas protejează parchetul și covoarele",
        "Loc de dormit de 2.10 × 1.45 m și ladă încăpătoare pentru lenjerie",
        "Lungime generoasă de 2.10 m pentru somn comod",
      ],
    },
    renders: buildRenders("polo", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/NLVedSlD1uI",
    youtubeId: "NLVedSlD1uI",
    defaultTextureId: "velour",
    defaultColorId: "light-gray",
  },
  {
    slug: "cloud",
    name: "Cloud",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 8500,
    featured: true,
    dimensions: "2.00 × 0.90 м",
    sleepingArea: "1.45 × 2.00 м",
    mechanism: {
      ru: "Еврокнижка (шаговый пантограф)",
      ro: "Eurocarte (pantograf pas cu pas)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный короб под сиденьем",
      ro: "Ladă spațioasă sub șezut",
    },
    summary: {
      ru: "Объёмное сиденье и шаговая «Еврокнижка».",
      ro: "Șezut generos și mecanism Eurocarte cu pantograf.",
    },
    description: {
      ru: "Днём Cloud занимает 90 см в глубину. На ночь приподнимите сиденье и выведите его вперёд. Под ним — короб для одеяла и подушек.",
      ro: "Ziua, Cloud ocupă 90 cm în adâncime. Seara ridici ușor șezutul și îl aduci în față. Dedesubt ai loc pentru plapumă și perne.",
    },
    highlights: {
      ru: [
        "Мягкое сиденье с поролоном высокой плотности и пружинным блоком",
        "Шаговая «Еврокнижка» (пантограф) и вместительный ящик для белья",
        "Аккуратные габариты 2.00 × 0.90 м для большинства гостиных",
      ],
      ro: [
        "Șezut confortabil cu burete de densitate înaltă și bloc de arcuri",
        "Mecanism «Eurocarte» pas cu pas și ladă mare pentru lenjerie",
        "Dimensiuni practice de 2.00 × 0.90 m potrivite oricărui living",
      ],
    },
    renders: buildRenders("cloud", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/p34yRSCTUjk",
    youtubeId: "p34yRSCTUjk",
    defaultTextureId: "boucle",
    defaultColorId: "sand",
  },
  {
    slug: "cruz",
    name: "Cruz",
    category: "sofas",
    subCategory: "corner",
    priceMdl: 8300,
    featured: false,
    dimensions: "2.30 × 1.50 м",
    sleepingArea: "1.40 × 2.00 м",
    mechanism: {
      ru: "Дельфин + газлифт оттоманки",
      ro: "Delfin + piston pe gaz în otomană",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Глубокий ящик в угловой оттоманке",
      ro: "Ladă adâncă în otomana de colț",
    },
    summary: {
      ru: "Угловой диван с коробом в оттоманке.",
      ro: "Colțar cu ladă sub șezlong.",
    },
    description: {
      ru: "На оттоманке можно вытянуть ноги, а под ней хранить постель. Поднять крышку помогает газлифт. Для сна выдвигается отдельный блок «Дельфин».",
      ro: "Pe șezlong îți poți întinde picioarele. Dedesubt se află o ladă cu deschidere asistată de pistoane. Pentru somn, tragi modulul Delfin.",
    },
    highlights: {
      ru: [
        "Компактный угловой формат 2.30 × 1.50 м для стандартной гостиной",
        "Быстрая выкатная система «Дельфин» для ежедневного сна",
        "Большой отсек для хранения в оттоманке на газлифте",
      ],
      ro: [
        "Format ergonomic de colț 2.30 × 1.50 m pentru apartamente și case",
        "Extindere rapidă «Delfin» potrivită pentru somn zilnic",
        "Ladă adâncă în otomană cu ridicare ușoară pe gaz",
      ],
    },
    renders: buildRenders("cruz", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/XbHcxZmEiRw",
    youtubeId: "XbHcxZmEiRw",
    defaultTextureId: "velour",
    defaultColorId: "chocolate",
  },
  {
    slug: "neo",
    name: "Neo",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 8000,
    featured: false,
    dimensions: "1.75 × 1.20 м",
    sleepingArea: "1.60 × 2.00 м",
    mechanism: {
      ru: "Еврокнижка (выкатной)",
      ro: "Eurocarte (extensibil)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный ламинированный ящик",
      ro: "Ladă spațioasă laminată",
    },
    summary: {
      ru: "Диван шириной 175 см со спальным местом на двоих.",
      ro: "Canapea de 175 cm cu loc de dormit pentru doi.",
    },
    description: {
      ru: "Для Neo достаточно короткого участка стены. Сиденье выкатывается вперёд на обрезиненных роликах и открывает место для сна 160 × 200 см.",
      ro: "Neo încape și de-a lungul unui perete scurt. Șezutul glisează în față pe role cauciucate și se transformă într-un pat de 160 × 200 cm.",
    },
    highlights: {
      ru: [
        "Спальное место 1.60 × 2.00 м при внешней ширине всего 1.75 м",
        "Прорезиненные ролики для плавного выкатывания без царапин на полу",
        "Ровная поверхность для сна и встроенный ящик для белья",
      ],
      ro: [
        "Spațiu de dormit 1.60 × 2.00 m dintr-un format compact de 1.75 m",
        "Role cauciucate pentru rulare lină fără zgârieturi pe podea",
        "Suprafață dreaptă de dormit și ladă practică integrată",
      ],
    },
    renders: buildRenders("neo", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/9Z4i1oB6iRg",
    youtubeId: "9Z4i1oB6iRg",
    defaultTextureId: "rogozhka",
    defaultColorId: "light-gray",
  },
  {
    slug: "vesta",
    name: "Vesta",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 7500,
    featured: false,
    dimensions: "1.70 × 1.05 м",
    sleepingArea: "1.70 × 2.00 м",
    mechanism: {
      ru: "Еврокнижка",
      ro: "Eurocarte",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Без бельевого короба",
      ro: "Fără ladă de depozitare",
    },
    summary: {
      ru: "Модель шириной 170 см для небольшой комнаты.",
      ro: "O canapea de 170 cm pentru o cameră mică.",
    },
    description: {
      ru: "В сложенном виде глубина Vesta — 105 см. Если гости остаются на ночь, «Еврокнижка» превращает диван в спальное место 170 × 200 см.",
      ro: "Vesta are 105 cm în adâncime când este strânsă. Pentru oaspeții care rămân peste noapte, mecanismul Eurocarte oferă un spațiu de 170 × 200 cm.",
    },
    highlights: {
      ru: [
        "Компактный размер 1.70 × 1.05 м для студий и детских комнат",
        "Надёжная «Еврокнижка» с ровным спальным местом 1.70 × 2.00 м",
        "Можно заказать в плотной ткани Антикоготь или Waterproof",
      ],
      ro: [
        "Format practic de 1.70 × 1.05 m pentru garsoniere și camere de tineret",
        "Mecanism «Eurocarte» cu suprafață de dormit de 1.70 × 2.00 m",
        "Disponibilă în stofă Anti-gheare sau Waterproof",
      ],
    },
    renders: buildRenders("vesta", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/CS7x2BbFRZY",
    youtubeId: "CS7x2BbFRZY",
    defaultTextureId: "anticlaw",
    defaultColorId: "ivory",
  },
  {
    slug: "scandi",
    name: "Scandi",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 7500,
    featured: false,
    dimensions: "2.00 × 0.95 м",
    sleepingArea: "1.45 × 2.00 м",
    mechanism: {
      ru: "Еврокнижка",
      ro: "Eurocarte",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный ящик для белья",
      ro: "Ladă spațioasă pentru lenjerie",
    },
    summary: {
      ru: "Узкие подлокотники и открытые ножки.",
      ro: "Cotiere înguste și picioare la vedere.",
    },
    description: {
      ru: "При ширине два метра тонкие подлокотники оставляют больше места для сиденья. Ножки облегчают уборку, а под сиденьем есть ящик для белья.",
      ro: "La o lățime de doi metri, cotierele subțiri lasă mai mult loc pentru șezut. Picioarele îți permit să cureți dedesubt, iar în ladă poți păstra lenjeria.",
    },
    highlights: {
      ru: [
        "Тонкие подлокотники оставляют больше полезной ширины для посадки",
        "Ящик для белья и плотный мебельный поролон",
        "Удобный просвет под диваном для уборки и робота-пылесоса",
      ],
      ro: [
        "Cotierele subțiri lasă maximum de spațiu util pe șezut",
        "Ladă practică pentru lenjerie și burete dens",
        "Spațiu liber sub canapea pentru curățare ușoară",
      ],
    },
    renders: buildRenders("scandi", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/FeR6-EwUSZE",
    youtubeId: "FeR6-EwUSZE",
    defaultTextureId: "rogozhka",
    defaultColorId: "light-gray",
  },
  {
    slug: "mars",
    name: "Mars",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 7500,
    featured: true,
    dimensions: "1.85 × 0.90 м",
    sleepingArea: "1.85 × 1.20 м",
    mechanism: {
      ru: "Книжка (стальной каркас)",
      ro: "Tip carte (cadru metalic)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный ящик под сиденьем",
      ro: "Ladă spațioasă sub șezut",
    },
    summary: {
      ru: "«Книжка» без подлокотников на металлическом каркасе.",
      ro: "Canapea fără cotiere, cu mecanism Carte și cadru metalic.",
    },
    description: {
      ru: "Сиденье Mars тянется от края до края. Под ним есть место для белья, а упругость посадке придают поролон и пружина-змейка.",
      ro: "Șezutul se întinde de la un capăt la altul. Spuma și arcurile sinusoidale îi dau elasticitate. Sub șezut ai loc pentru lenjerie.",
    },
    highlights: {
      ru: [
        "Усиленный стальной каркас с пружиной-змейкой и долговечный механизм «Книжка»",
        "Вместительный ящик для белья под сиденьем",
        "Компактные габариты 1.85 × 0.90 м для любой комнаты",
      ],
      ro: [
        "Cadru metalic întărit cu arc sinusoidal și mecanism durabil tip carte",
        "Compartiment încăpător pentru lenjerie sub șezut",
        "Format compact 1.85 × 0.90 m potrivit oricărei încăperi",
      ],
    },
    renders: buildRenders("mars", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/kZj7Ms2R9Hs",
    youtubeId: "kZj7Ms2R9Hs",
    defaultTextureId: "velour",
    defaultColorId: "olive",
  },
  {
    slug: "trio",
    name: "Trio",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 7300,
    featured: true,
    dimensions: "2.20 × 1.00 м",
    sleepingArea: "1.50 × 2.20 м",
    mechanism: {
      ru: "Еврокнижка (выкатной)",
      ro: "Eurocarte (extensibil)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный ящик для белья",
      ro: "Ladă spațioasă pentru lenjerie",
    },
    summary: {
      ru: "Три места для отдыха и 220 см в длину.",
      ro: "Trei locuri pe o lungime de 220 cm.",
    },
    description: {
      ru: "На Trio можно сесть втроём. Выдвиньте сиденье и опустите спинку, чтобы подготовить постель длиной 220 см. Бельё хранится внутри.",
      ro: "Pe Trio încap trei persoane. Trage șezutul și coboară spătarul pentru a pregăti un pat de 220 cm lungime. Lenjeria încape în lada de sub șezut.",
    },
    highlights: {
      ru: [
        "Удлинённое сиденье 2.20 м по прямой цене производства 7 300 MDL",
        "Надёжная выкатная «Еврокнижка» для ежедневного сна",
        "Прочный каркас из ДСП/ЛДСП и большой короб для белья",
      ],
      ro: [
        "Lungime extinsă de 2.20 m la preț direct de atelier: 7 300 MDL",
        "Mecanism «Eurocarte» practic pentru somn zilnic",
        "Carcasă solidă din PAL/PAL melaminat și ladă mare pentru lenjerie",
      ],
    },
    renders: buildRenders("trio", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/w3LUcgtLYK0",
    youtubeId: "w3LUcgtLYK0",
    defaultTextureId: "velour",
    defaultColorId: "graphite",
  },
  {
    slug: "klick",
    name: "Klick",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 5500,
    featured: false,
    dimensions: "1.80 × 0.90 м",
    sleepingArea: "1.80 × 1.20 м",
    mechanism: {
      ru: "Клик-Кляк (3 положения)",
      ro: "Clic-Clac (3 poziții)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Открытое основание на ножках",
      ro: "Bază deschisă pe picioare",
    },
    summary: {
      ru: "Три положения спинки.",
      ro: "Spătar cu trei poziții.",
    },
    description: {
      ru: "Оставьте спинку вертикальной для разговора, наклоните для отдыха или разложите диван для сна. Механизм «Клик-Кляк» фиксирует каждое положение.",
      ro: "Poți sta drept pentru o conversație, înclina spătarul pentru odihnă sau întinde canapeaua pentru somn. Mecanismul Clic-Clac fixează fiecare poziție.",
    },
    highlights: {
      ru: [
        "Три положения спинки: сидя, полулёжа и спальное место",
        "Устойчивые опоры с удобным доступом для уборки под диваном",
        "Стартовая цена 5 500 MDL напрямую с производства",
      ],
      ro: [
        "Trei poziții de reglare a spătarului: șezut, relaxare și dormit",
        "Picioare stabile cu spațiu liber pentru curățenie",
        "Preț de pornire de 5 500 MDL direct de la producător",
      ],
    },
    renders: buildRenders("klick", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/zi_y6h-Z334",
    youtubeId: "zi_y6h-Z334",
    defaultTextureId: "velour",
    defaultColorId: "olive",
  },

  // ======================== BEDS (17) ========================
  {
    slug: "domino",
    name: "Domino",
    category: "beds",
    subCategory: "double",
    priceMdl: 9700,
    featured: false,
    dimensions: "175 × 220 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.40 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Короб для белья по всему периметру",
      ro: "Ladă de depozitare pe tot perimetrul",
    },
    summary: {
      ru: "Изголовье высотой 140 см с крупными мягкими секциями.",
      ro: "Tăblie de 140 cm cu panouri mari, tapițate.",
    },
    description: {
      ru: "Квадратные и прямоугольные подушки Domino занимают часть стены над кроватью. Под основанием с ламелями — короб во всю площадь кровати.",
      ro: "Pernele pătrate și dreptunghiulare dau ritm peretelui din spatele patului. Lada de sub somiera cu lamele ocupă întreaga suprafață a patului.",
    },
    highlights: {
      ru: [
        "Высокое мягкое изголовье 1.40 м с крупной простёжкой",
        "Газлифт 1200N и ортопедическое основание с фанерными ламелями",
        "Изготовим под любой матрас: 140×200, 160×200, 180×200 или 200×200 см",
      ],
      ro: [
        "Tăblie moale înaltă de 1.40 m cu segmente geometrice adânci",
        "Pistoane 1200N și somieră cu lamele elastice din placaj stratificat",
        "Executăm pentru orice saltea: 140×200, 160×200, 180×200 sau 200×200 cm",
      ],
    },
    renders: buildRenders("domino", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/io1sxkW9lxQ",
    youtubeId: "io1sxkW9lxQ",
    defaultTextureId: "velour",
    defaultColorId: "turquoise",
  },
  {
    slug: "siena",
    name: "Siena",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: true,
    dimensions: "175 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.20 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Глубокий ламинированный короб",
      ro: "Ladă adâncă laminată",
    },
    summary: {
      ru: "Две мягкие панели с тонким кантом.",
      ro: "Două panouri moi, conturate cu paspoal.",
    },
    description: {
      ru: "Кант очерчивает каждую половину изголовья. Под металлической рамой с ламелями помещаются и подушки, и запасное одеяло. Поднимать основание помогают газлифты.",
      ro: "Paspoalul urmărește conturul fiecărei jumătăți de tăblie. Sub somiera metalică cu lamele ai loc pentru perne și o plapumă de rezervă. Pistoanele ajută la ridicare.",
    },
    highlights: {
      ru: [
        "Двухпанельное мягкое изголовье с аккуратным кантом по краю",
        "Газлифт 1200N, фанерные ламели и глубокий короб для белья",
        "Доступна в любом размере под ваш матрас и в любой ткани",
      ],
      ro: [
        "Tăblie moale din două panouri cu bordură fină perimetrală",
        "Pistoane 1200N, lamele din placaj stratificat și ladă adâncă",
        "Disponibilă la orice dimensiune de saltea și în orice stofă",
      ],
    },
    renders: buildRenders("siena", [1, 2, 3, 4, 7, 5, 6]),
    youtubeUrl: "https://youtu.be/PE9Krjiztzo",
    youtubeId: "PE9Krjiztzo",
    defaultTextureId: "velour",
    defaultColorId: "light-gray",
  },
  {
    slug: "riva",
    name: "Riva",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: true,
    dimensions: "175 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.18 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный короб с доступом по всей площади",
      ro: "Ladă spațioasă pe întreaga bază",
    },
    summary: {
      ru: "Мягкая опора для спины и ламинированный короб.",
      ro: "Tăblie moale și ladă laminată.",
    },
    description: {
      ru: "Устройтесь с книгой, опираясь на мягкое изголовье. Чтобы достать из короба плед, достаточно поднять основание на газлифтах.",
      ro: "Te poți sprijini de tăblia moale când citești. Pentru a lua o pătură din ladă, ridici somiera cu ajutorul pistoanelor pe gaz.",
    },
    highlights: {
      ru: [
        "Мягкое изголовье, на которое удобно опираться спиной",
        "Металлическая рама с фанерными ламелями и газлифтом 1200N",
        "Чистый ламинированный короб под всей площадью спального места",
      ],
      ro: [
        "Tăblie moale confortabilă pentru sprijinul spatelui",
        "Ramă metalică cu lamele din placaj stratificat și pistoane 1200N",
        "Ladă laminată curată sub întreaga suprafață de dormit",
      ],
    },
    renders: buildRenders("riva", [1, 2, 3, 4, 7, 5, 6]),
    youtubeUrl: "https://youtu.be/pCM_K2YmsZE",
    youtubeId: "pCM_K2YmsZE",
    defaultTextureId: "velour",
    defaultColorId: "light-gray",
  },
  {
    slug: "verona",
    name: "Verona",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: false,
    dimensions: "180 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.25 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный бельевой короб",
      ro: "Ladă spațioasă pentru lenjerie",
    },
    summary: {
      ru: "Ромбовидная стяжка и глубокий короб.",
      ro: "Tăblie capitonată în romburi și ladă adâncă.",
    },
    description: {
      ru: "Свет и тень подчёркивают ромбы на изголовье Verona. Вещи, которые нужны только в сезон, можно убрать под подъёмное основание.",
      ro: "Lumina scoate în relief romburile de pe tăblie. Sub somiera rabatabilă poți păstra lucrurile pe care le folosești doar în anumite anotimpuri.",
    },
    highlights: {
      ru: [
        "Ромбовидная простёжка мягкого изголовья с плотной утяжкой",
        "Металлокаркас с фанерными ламелями и газлифтом 1200N",
        "Большой выбор оттенков велюра и защитных тканей",
      ],
      ro: [
        "Matlasare în romburi a tăbliei moi cu finisaj rezistent",
        "Cadru metalic cu lamele din placaj stratificat și pistoane 1200N",
        "Gamă largă de nuanțe în velur și stofe de protecție",
      ],
    },
    renders: buildRenders("verona", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/hkd-rnk1GwQ",
    youtubeId: "hkd-rnk1GwQ",
    defaultTextureId: "velour",
    defaultColorId: "light-gray",
  },
  {
    slug: "cube",
    name: "Cube",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: false,
    dimensions: "180 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.25 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Полный бельевой короб под рамой",
      ro: "Ladă completă sub somieră",
    },
    summary: {
      ru: "Объёмные квадраты на изголовье и бортах.",
      ro: "Pătrate în relief pe tăblie și pe cadru.",
    },
    description: {
      ru: "Мягкие квадраты повторяются от изголовья до края кровати. Укажите ширину матраса — мы уточним, сколько места займёт готовый каркас.",
      ro: "Pătratele moi se repetă de la tăblie până la marginea patului. Spune-ne lățimea saltelei și îți confirmăm cât loc va ocupa cadrul.",
    },
    highlights: {
      ru: [
        "Глубокая квадратная стёжка с ровной геометрией швов",
        "Газовый подъёмник 1200N и короб без перегородок",
        "Изготовим под любой размер матраса: 140, 160, 180 или 200 см",
      ],
      ro: [
        "Matlasare adâncă în pătrate cu cusături simetrice",
        "Pistoane pe gaz 1200N și ladă spațioasă fără pereți despărțitori",
        "Fabricăm pentru orice saltea: 140, 160, 180 sau 200 cm",
      ],
    },
    renders: buildRenders("cube", [1, 2, 3, 4, 5]),
    youtubeUrl: "https://youtu.be/5Z926Y19aHw",
    youtubeId: "5Z926Y19aHw",
    defaultTextureId: "velour",
    defaultColorId: "powder-pink",
  },
  {
    slug: "linea",
    name: "Linea",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: true,
    dimensions: "175 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.22 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный бельевой короб",
      ro: "Ladă spațioasă pentru lenjerie",
    },
    summary: {
      ru: "Вертикальная строчка на изголовье и в изножье.",
      ro: "Cusături verticale pe tăblie și la picioarele patului.",
    },
    description: {
      ru: "Вертикальные линии Linea видны и со стороны изножья. За мягкими бортами скрыт бельевой короб с подъёмным основанием.",
      ro: "Liniile verticale se văd și de la picioarele patului. În spatele marginilor tapițate se află o ladă accesibilă prin ridicarea somierei.",
    },
    highlights: {
      ru: [
        "Вертикальная простёжка на изголовье и царге в едином ритме",
        "Мягкие обитые борта и прочный каркас",
        "Газовый подъёмный механизм 1200N и фанерные ламели",
      ],
      ro: [
        "Matlasare verticală unitară pe tăblie și pe laterale",
        "Margini moi și structură solidă",
        "Sistem de ridicare 1200N și lamele din placaj stratificat",
      ],
    },
    renders: buildRenders("linea", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/_LGyH18FYgg",
    youtubeId: "_LGyH18FYgg",
    defaultTextureId: "velour",
    defaultColorId: "cappuccino",
  },
  {
    slug: "vertex",
    name: "Vertex",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: false,
    dimensions: "180 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.24 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный бельевой короб",
      ro: "Ladă spațioasă pentru lenjerie",
    },
    summary: {
      ru: "Геометрия изголовья и скрытое хранение.",
      ro: "Tăblie geometrică și spațiu de depozitare ascuns.",
    },
    description: {
      ru: "Чёткие линии на мягком изголовье задают рисунок всей кровати. Под рамой с ламелями остаётся место для объёмных вещей.",
      ro: "Liniile clare de pe tăblia tapițată definesc forma patului. Sub cadrul cu lamele rămâne loc pentru obiecte voluminoase.",
    },
    highlights: {
      ru: [
        "Мягкое изголовье с выразительными геометрическими гранями",
        "Усиленный короб и плавный подъём рамы на газлифтах 1200N",
        "Надёжная конструкция из ЛДСП и фанерных ламелей",
      ],
      ro: [
        "Tăblie tapițată cu linii și fațete geometrice clare",
        "Ladă întărită și ridicare lină a somierei pe pistoane 1200N",
        "Construcție durabilă din PAL melaminat și lamele stratificate",
      ],
    },
    renders: buildRenders("vertex", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/S1-mtB-b06A",
    youtubeId: "S1-mtB-b06A",
    defaultTextureId: "velour",
    defaultColorId: "graphite",
  },
  {
    slug: "como",
    name: "Como",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: true,
    dimensions: "185 × 220 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.12 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Скрытый короб по всему периметру",
      ro: "Ladă ascunsă pe tot perimetrul",
    },
    summary: {
      ru: "Широкий мягкий подиум на скрытых опорах.",
      ro: "Platformă lată, tapițată, cu picioare ascunse.",
    },
    description: {
      ru: "Мягкие края Como выступают за матрас. Для базового спального места 160 × 200 см предусмотрите в комнате 185 × 220 см и место для прохода.",
      ro: "Marginile rotunjite depășesc conturul saltelei. Pentru varianta de 160 × 200 cm rezervă 185 × 220 cm în cameră și lasă loc de trecere.",
    },
    highlights: {
      ru: [
        "Широкая мягкая царга без жёстких углов по всему периметру",
        "Подъёмный механизм 1200N с упругими фанерными ламелями",
        "Сделаем в любом размере спального места и в любой ткани",
      ],
      ro: [
        "Cadru lat moale fără colțuri dure pe tot perimetrul",
        "Mecanism de ridicare 1200N cu lamele din placaj stratificat",
        "Executăm în orice dimensiune de saltea și orice stofă",
      ],
    },
    renders: buildRenders("como", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/U4AraTiZT3g",
    youtubeId: "U4AraTiZT3g",
    defaultTextureId: "velour",
    defaultColorId: "graphite",
  },
  {
    slug: "monza",
    name: "Monza",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: false,
    dimensions: "180 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.16 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный бельевой короб",
      ro: "Ladă spațioasă pentru lenjerie",
    },
    summary: {
      ru: "Две объёмные подушки вместо плоского изголовья.",
      ro: "Două perne voluminoase în locul unei tăblii plate.",
    },
    description: {
      ru: "На подушки изголовья удобно опереться за чтением. Запасной комплект белья можно держать под рамой, в глубоком коробе.",
      ro: "Pernele tăbliei îți sprijină spatele când citești. În lada adâncă de sub somieră poți păstra un set de lenjerie de rezervă.",
    },
    highlights: {
      ru: [
        "Две мягкие объёмные подушки на изголовье для удобной посадки",
        "Плавный газлифт 1200N и прочный каркас с фанерными ламелями",
        "Любой размер спального места и большой выбор тканей",
      ],
      ro: [
        "Două perne mari integrate în tăblie pentru sprijin comod",
        "Pistoane pe gaz 1200N și carcasă solidă cu lamele stratificate",
        "Orice dimensiune de saltea și peste 50 de opțiuni de stofă",
      ],
    },
    renders: buildRenders("monza", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/vhLOOkI77KY",
    youtubeId: "vhLOOkI77KY",
    defaultTextureId: "velour",
    defaultColorId: "light-gray",
  },
  {
    slug: "alba",
    name: "Alba",
    category: "beds",
    subCategory: "double",
    priceMdl: 8700,
    featured: true,
    dimensions: "195 × 220 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.15 м",
    mechanism: {
      ru: "Газлифт 1200N (подъёмный механизм)",
      ro: "Pistoane pe gaz 1200N (ridicare)",
    },
    hasStorage: true,
    storageDescription: {
      ru: "Вместительный короб под ортопедической рамой",
      ro: "Ladă spațioasă sub somiera ortopedică",
    },
    summary: {
      ru: "Гладкое мягкое изголовье и подъёмная рама.",
      ro: "Tăblie netedă, tapițată și somieră rabatabilă.",
    },
    description: {
      ru: "На ровном изголовье хорошо видна фактура ткани. Под основанием есть короб для белья. Проверьте ширину каркаса — у базовой версии она составляет 195 см.",
      ro: "Pe tăblia netedă se vede textura stofei. Sub somieră ai o ladă pentru lenjerie. Verifică lățimea cadrului, de 195 cm în varianta de bază.",
    },
    highlights: {
      ru: [
        "Мягкое изголовье с аккуратной простёжкой без лишнего декора",
        "Газовый подъёмный механизм 1200N с фанерными ламелями в комплекте",
        "Хорошо смотрится в велюре, букле и защитных тканях Антикоготь",
      ],
      ro: [
        "Tăblie moale cu cusături curate fără detalii inutile",
        "Mecanism de ridicare pe gaz 1200N și lamele stratificate incluse",
        "Arată foarte bine în velur, bucle sau stofe Anti-gheare",
      ],
    },
    renders: buildRenders("alba", [1, 2, 3, 4, 7, 5, 6]),
    youtubeUrl: "https://youtu.be/EI9wWZFY864",
    youtubeId: "EI9wWZFY864",
    defaultTextureId: "velour",
    defaultColorId: "ivory",
  },
  {
    slug: "plana",
    name: "Plana",
    category: "beds",
    subCategory: "double",
    priceMdl: 8000,
    featured: true,
    dimensions: "175 × 220 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.05 м",
    mechanism: {
      ru: "Без подъёмного механизма (ортопедическое основание)",
      ro: "Fără mecanism de ridicare (somieră ortopedică)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Открытое пространство под кроватью",
      ro: "Spațiu liber sub pat pentru ventilare",
    },
    summary: {
      ru: "Изголовье высотой 105 см и открытое пространство снизу.",
      ro: "Tăblie de 105 cm și spațiu liber sub pat.",
    },
    description: {
      ru: "Если над кроватью висит картина, измерьте расстояние от пола до её нижнего края. У Plana верхняя кромка изголовья находится на высоте 105 см.",
      ro: "Dacă ai un tablou deasupra patului, măsoară de la podea până la marginea lui de jos. Tăblia Plana ajunge la 105 cm.",
    },
    highlights: {
      ru: [
        "Невысокое изголовье 1.05 м удобно встаёт под окнами или картинами",
        "Усиленный каркас с упругими фанерными ламелями",
        "Свободный доступ под кроватью для уборки и вентиляции матраса",
      ],
      ro: [
        "Tăblie joasă de 1.05 m potrivită sub ferestre sau tablouri",
        "Carcasă întărită cu lamele din placaj stratificat",
        "Acces liber sub pat pentru curățare și ventilarea saltelei",
      ],
    },
    renders: buildRenders("plana", [1, 2, 3, 7, 4, 5, 6]),
    youtubeUrl: "https://youtu.be/fyon4UiGmq8",
    youtubeId: "fyon4UiGmq8",
    defaultTextureId: "velour",
    defaultColorId: "sand",
  },
  {
    slug: "aero",
    name: "Aero",
    category: "beds",
    subCategory: "double",
    priceMdl: 7000,
    featured: true,
    dimensions: "175 × 215 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.75 м",
    mechanism: {
      ru: "Без подъёмного механизма (ортопедическое основание)",
      ro: "Fără mecanism de ridicare (somieră ortopedică)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Открытое пространство под кроватью",
      ro: "Spațiu liber sub pat",
    },
    summary: {
      ru: "Высокое изголовье и тонкие борта.",
      ro: "Tăblie înaltă și margini subțiri.",
    },
    description: {
      ru: "Изголовье высотой 175 см выглядит как мягкая стеновая панель. На контрасте с ним тонкая рама на высоких ножках кажется особенно лёгкой.",
      ro: "Tăblia de 175 cm seamănă cu un panou tapițat de perete. Prin contrast, cadrul subțire pe picioare înalte pare și mai ușor.",
    },
    highlights: {
      ru: [
        "Высокое мягкое изголовье 1.75 м заменяет стеновую панель",
        "Тонкая царга и высокие ножки для лёгкой влажной уборки",
        "Упругие фанерные ламели и цена 7 000 MDL от производителя",
      ],
      ro: [
        "Tăblie înaltă de 1.75 m cu rol de panou de perete",
        "Margine subțire și picioare înalte pentru curățare ușoară",
        "Lamele din placaj stratificat la preț de 7 000 MDL de la atelier",
      ],
    },
    renders: buildRenders("aero", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/l-J3sxBptzI",
    youtubeId: "l-J3sxBptzI",
    defaultTextureId: "velour",
    defaultColorId: "graphite",
  },
  {
    slug: "lineo",
    name: "Lineo",
    category: "beds",
    subCategory: "single",
    priceMdl: 6000,
    featured: false,
    dimensions: "105 × 200 см",
    sleepingArea: "90 × 200 / 105 × 200 см",
    headboardHeight: "1.05 м",
    mechanism: {
      ru: "Без подъёмного механизма (ортопедическое основание)",
      ro: "Fără mecanism de ridicare (somieră ortopedică)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Без бельевого короба",
      ro: "Fără ladă de depozitare",
    },
    summary: {
      ru: "Односпальная кровать с вертикальной строчкой.",
      ro: "Pat de o persoană cu cusături verticale.",
    },
    description: {
      ru: "У Lineo мягкие борта и узкие вертикальные секции. Перед заказом укажите размер матраса, чтобы мы сверили внешние размеры кровати с местом в комнате.",
      ro: "Lineo are margini tapițate și panouri verticale înguste. Spune-ne dimensiunea saltelei ca să putem verifica împreună cât loc va ocupa patul.",
    },
    highlights: {
      ru: [
        "Односпальный формат с мягкой обивкой для детской",
        "Прочное основание с упругими фанерными ламелями",
        "Любой цвет и фактура ткани на выбор",
      ],
      ro: [
        "Format single cu tapițerie moale pentru camera copilului",
        "Bază rezistentă cu lamele din placaj stratificat",
        "Orice culoare și textură de stofă la alegere",
      ],
    },
    renders: buildRenders("lineo", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/FSp2SRRlEW4",
    youtubeId: "FSp2SRRlEW4",
    defaultTextureId: "velour",
    defaultColorId: "caramel",
  },
  {
    slug: "urban",
    name: "Urban",
    category: "beds",
    subCategory: "single",
    priceMdl: 6000,
    featured: false,
    dimensions: "105 × 200 см",
    sleepingArea: "90 × 200 / 105 × 200 см",
    headboardHeight: "0.88 м",
    mechanism: {
      ru: "Без подъёмного механизма (ортопедическое основание)",
      ro: "Fără mecanism de ridicare (somieră ortopedică)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Открытое пространство под основанием",
      ro: "Spațiu liber sub somieră",
    },
    summary: {
      ru: "Низкое изголовье для комнаты со скосом потолка.",
      ro: "Tăblie joasă pentru o cameră cu tavan înclinat.",
    },
    description: {
      ru: "Высота мягкой спинки Urban — 88 см. Сравните её с высотой подоконника или началом скоса над кроватью.",
      ro: "Tăblia tapițată are 88 cm. Compară înălțimea ei cu cea a pervazului sau cu punctul de unde începe panta tavanului.",
    },
    highlights: {
      ru: [
        "Низкое изголовье 0.88 м уверенно встаёт под окно или мансардный скос",
        "Хорошая вентиляция матраса и удобный доступ при уборке",
        "Устойчивый каркас с фанерными ламелями",
      ],
      ro: [
        "Tăblia joasă de 0.88 m încape ușor sub ferestre sau în mansardă",
        "Ventilație bună a saltelei și acces ușor pentru curățare",
        "Structură stabilă cu lamele din placaj stratificat",
      ],
    },
    renders: buildRenders("urban", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/ho7oZsL7k-o",
    youtubeId: "ho7oZsL7k-o",
    defaultTextureId: "velour",
    defaultColorId: "graphite",
  },
  {
    slug: "loft",
    name: "Loft",
    category: "beds",
    subCategory: "single",
    priceMdl: 6000,
    featured: false,
    dimensions: "105 × 200 см",
    sleepingArea: "90 × 200 / 105 × 200 см",
    headboardHeight: "0.82 м",
    mechanism: {
      ru: "Без подъёмного механизма (ортопедическое основание)",
      ro: "Fără mecanism de ridicare (somieră ortopedică)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Открытое основание на ножках",
      ro: "Bază deschisă pe picioare",
    },
    summary: {
      ru: "Односпальная модель с изголовьем 82 см.",
      ro: "Pat de o persoană cu tăblie de 82 cm.",
    },
    description: {
      ru: "Низкая спинка оставляет стену над кроватью открытой. Матрас опирается на упругие фанерные ламели.",
      ro: "Tăblia joasă lasă liber peretele de deasupra patului. Salteaua se sprijină pe lamele elastice din placaj.",
    },
    highlights: {
      ru: [
        "Компактный размер каркаса 105 × 200 см и низкое изголовье 0.82 м",
        "Основание на фанерных ламелях",
        "Фиксированная цена производства 6 000 MDL",
      ],
      ro: [
        "Cadru exterior compact de 105 × 200 cm și tăblie joasă de 0.82 m",
        "Somieră pe lamele din placaj stratificat",
        "Preț fix de producție: 6 000 MDL",
      ],
    },
    renders: buildRenders("loft", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/NS1xWkof5CE",
    youtubeId: "NS1xWkof5CE",
    defaultTextureId: "velour",
    defaultColorId: "oat",
  },
  {
    slug: "moderna",
    name: "Moderna",
    category: "beds",
    subCategory: "double",
    priceMdl: 5500,
    featured: false,
    dimensions: "170 × 210 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.12 м",
    mechanism: {
      ru: "Без подъёмного механизма (ортопедическое основание)",
      ro: "Fără mecanism de ridicare (somieră ortopedică)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Базовая комплектация без короба",
      ro: "Configurație de bază fără ladă",
    },
    summary: {
      ru: "Широкие вертикальные панели и основание с ламелями.",
      ro: "Panouri verticale late și somieră cu lamele.",
    },
    description: {
      ru: "Мягкие панели задают спокойный ритм изголовья. В базовой версии под матрас 160 × 200 см кровать занимает 170 × 210 см.",
      ro: "Panourile late conturează tăblia tapițată. În varianta de bază, pentru o saltea de 160 × 200 cm, patul ocupă 170 × 210 cm.",
    },
    highlights: {
      ru: [
        "Широкие вертикальные панели мягкого изголовья",
        "Спальное место 160 × 200 см по прямой цене 5 500 MDL",
        "Надёжная сборка каркаса и упругие фанерные ламели",
      ],
      ro: [
        "Panouri verticale late pe tăblia tapițată",
        "Spațiu de dormit 160 × 200 cm la prețul de 5 500 MDL",
        "Asamblare rigidă și lamele din placaj stratificat incluse",
      ],
    },
    renders: buildRenders("moderna", [1, 2, 3, 5, 4]),
    youtubeUrl: "https://youtu.be/lYFX9BDv_ks",
    youtubeId: "lYFX9BDv_ks",
    defaultTextureId: "velour",
    defaultColorId: "turquoise",
  },
  {
    slug: "ligna",
    name: "Ligna",
    category: "beds",
    subCategory: "double",
    priceMdl: 5500,
    featured: false,
    dimensions: "165 × 210 см",
    sleepingArea: "160 × 200 см",
    headboardHeight: "1.10 м",
    mechanism: {
      ru: "Без подъёмного механизма (ортопедическое основание)",
      ro: "Fără mecanism de ridicare (somieră ortopedică)",
    },
    hasStorage: false,
    storageDescription: {
      ru: "Базовая комплектация без короба",
      ro: "Configurație de bază fără ladă",
    },
    summary: {
      ru: "Каркас шириной 165 см под матрас 160 см.",
      ro: "Cadru de 165 cm pentru o saltea de 160 cm.",
    },
    description: {
      ru: "Когда у стены мало места, важен каждый сантиметр. В базовой версии каркас Ligna всего на 5 см шире матраса.",
      ro: "Când ai puțin loc lângă perete, fiecare centimetru contează. În varianta de bază, cadrul Ligna este cu doar 5 cm mai lat decât salteaua.",
    },
    highlights: {
      ru: [
        "Внешняя ширина каркаса всего 165 см при спальном месте 160 × 200 см",
        "Прочный каркас из ДСП/ЛДСП с фанерными ламелями",
        "Базовая цена 5 500 MDL напрямую с производства",
      ],
      ro: [
        "Lățime exterioară a cadrului de doar 165 cm pentru saltea 160 × 200 cm",
        "Carcasă solidă cu lamele din placaj stratificat",
        "Preț de bază de 5 500 MDL direct de la atelier",
      ],
    },
    renders: buildRenders("ligna", [1, 2, 3, 6, 4, 5]),
    youtubeUrl: "https://youtu.be/iVFkrW9lzuk",
    youtubeId: "iVFkrW9lzuk",
    defaultTextureId: "velour",
    defaultColorId: "coffee",
  },
];

export function getAllProducts(): Product[] {
  return CATALOG.filter((item) => !item.hidden);
}

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOG.find((item) => item.slug === slug && !item.hidden);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = getAllProducts().filter(
    (item) => item.category === product.category && item.slug !== product.slug
  );
  // Prefer nearby price tier for relevant recommendations
  return sameCategory
    .sort((a, b) => Math.abs(a.priceMdl - product.priceMdl) - Math.abs(b.priceMdl - product.priceMdl))
    .slice(0, limit);
}

export function toCatalogCardItem(product: Product, locale: Locale): CatalogCardItem {
  return {
    slug: product.slug,
    name: product.name,
    category: product.category,
    priceMdl: product.priceMdl,
    featured: product.featured,
    dimensions: product.dimensions,
    sleepingArea: product.sleepingArea,
    hasStorage: product.hasStorage,
    defaultTextureId: product.defaultTextureId,
    defaultColorId: product.defaultColorId,
    primaryRender: product.renders[0],
    secondaryRender: product.renders[1],
    searchText: `${product.name} ${product.summary[locale]} ${product.mechanism[locale]}`.toLowerCase(),
  };
}
