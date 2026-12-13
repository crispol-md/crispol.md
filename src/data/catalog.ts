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
      ru: "Большой двухсекционный диван с глубокой посадкой и двумя ящиками для белья.",
      ro: "Canapea mare din două secțiuni cu șezut adânc și două lăzi pentru lenjerie.",
    },
    description: {
      ru: "Диван «Giga» рассчитан на просторную гостиную и ежедневный сон. Глубокое сиденье, мягкие подлокотники и спальное место 2.60 × 1.65 м дополнены двумя раздельными ламинированными ящиками под сиденьем. Основа каркаса выполнена из ЛДСП и ДСП с упругим поролоном высокой плотности и пружинным блоком.",
      ro: "Canapeaua «Giga» este potrivită pentru un living mare și somn zilnic. Șezutul adânc, cotierele moi și zona de dormit de 2.60 × 1.65 m sunt completate de două lăzi laminate separate sub șezut. Carcasa este realizată din PAL și PAL melaminat, cu burete de densitate înaltă și bloc de arcuri.",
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
      ru: "Широкий диван с выкатной системой и спальным местом 1.85 × 2.00 м, как у двуспальной кровати.",
      ro: "Canapea lată cu sistem extensibil și suprafață de dormit de 1.85 × 2.00 m, ca un pat dublu.",
    },
    description: {
      ru: "«Nova» даёт спальное место размером 1.85 × 2.00 м при компактной длине дивана 2.00 м. Выкатной механизм рассчитан на ежедневное использование, а мебельный поролон высокой плотности и пружинный блок держат ровную поверхность без провалов.",
      ro: "Modelul «Nova» oferă o suprafață de dormit de 1.85 × 2.00 m la o lungime totală de 2.00 m. Mecanismul extensibil rezistă la utilizare zilnică, iar buretele de densitate înaltă și blocul de arcuri mențin suprafața uniformă.",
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
      ru: "Диван с объёмной простёжкой и длинным выкатным спальным местом 2.25 м.",
      ro: "Canapea cu matlasare expresivă și spațiu de dormit extensibil cu lungimea de 2.25 m.",
    },
    description: {
      ru: "«Orion» легко узнать по простёжке сиденья и глубоким подушкам. При раскладывании вперёд получается длинное спальное место 2.25 × 1.90 м, подходящее даже для высокого роста.",
      ro: "Modelul «Orion» se distinge prin matlasarea șezutului și pernele adânci de spătar. Extinderea înainte formează un spațiu de dormit lung de 2.25 × 1.90 m, comod chiar și pentru persoane înalte.",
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
      ru: "Прямой диван с мягкими подлокотниками под наклоном и плотной посадкой.",
      ro: "Canapea dreaptă cu cotiere moi înclinate și șezut ferm.",
    },
    description: {
      ru: "«Prado» хорошо подходит для гостиной и рабочего кабинета. Подлокотники и спинка удобно поддерживают спину, а проверенная «Еврокнижка» за пару секунд раскладывается в спальное место 1.50 × 1.90 м.",
      ro: "Modelul «Prado» este potrivit atât pentru living, cât și pentru birou. Cotierele și spătarul susțin bine spatele, iar mecanismul «Eurocarte» formează rapid un loc de dormit de 1.50 × 1.90 m.",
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
      ru: "Плавный силуэт со скруглёнными краями без острых углов и раскладкой «Еврокнижка».",
      ro: "Canapea cu forme rotunjite fără colțuri dure și mecanism «Eurocarte».",
    },
    description: {
      ru: "В модели «Luna» нет жёстких торцов и острых углов, поэтому она удобна и безопасна для семей с маленькими детьми. Надёжная «Еврокнижка» раскладывается в спальное место 1.45 × 2.00 м. Особенно удачно смотрится в ткани букле или велюре.",
      ro: "Modelul «Luna» nu are muchii dure sau colțuri ascuțite, fiind comod și sigur pentru familiile cu copii mici. Mecanismul «Eurocarte» deschide un loc de dormit de 1.45 × 2.00 m. Arată foarte bine în stofă bucle sau velur.",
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
      ru: "Диван длиной 2.10 м с шаговой «Еврокнижкой» (пантограф), которая не царапает пол, и ящиком для белья.",
      ro: "Canapea cu lungimea de 2.10 m, mecanism «Eurocarte» pantograf ce protejează podeaua și ladă pentru lenjerie.",
    },
    description: {
      ru: "В «Polo» установлена шаговая модификация «Еврокнижки»: сиденье приподнимается при раскладывании и не трёт паркет или ковёр. Внутри есть большой ламинированный короб для постельного белья.",
      ro: "«Polo» folosește o variantă pas cu pas a mecanismului «Eurocarte»: șezutul se ridică ușor la extindere și nu atinge parchetul sau covorul. În interior este integrată o ladă mare laminată pentru lenjerie.",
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
      ru: "Один из самых популярных диванов Crispol с мягкой посадкой, шаговой «Еврокнижкой» и бельевым ящиком.",
      ro: "Unul dintre cele mai cerute modele Crispol, cu șezut moale, mecanism «Eurocarte» pantograf și ladă pentru lenjerie.",
    },
    description: {
      ru: "«Cloud» ценят за мягкое пышное сиденье и простую сборку. Шаговая «Еврокнижка» раскладывает диван в спальное место 2.00 × 1.45 м без трения о пол, а под сиденьем есть полноценный короб из ЛДСП.",
      ro: "«Cloud» este apreciată pentru șezutul moale și construcția practică. Mecanismul «Eurocarte» pantograf extinde canapeaua într-un pat de 2.00 × 1.45 m fără să atingă podeaua, iar sub șezut se află lada din PAL melaminat.",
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
      ru: "Угловой диван с оттоманкой на газлифте и выкатным спальным местом «Дельфин».",
      ro: "Colțar practic cu otomană pe gaz și mecanism de dormit «Delfin».",
    },
    description: {
      ru: "Угловой диван «Cruz» даёт много места для всей семьи. В угловой оттоманке скрыт глубокий короб с подъёмником на газлифте, а выкатной блок «Дельфин» формирует спальное место 1.40 × 2.00 м.",
      ro: "Colțarul «Cruz» oferă spațiu generos pentru toată familia. În otomana de colț se află o ladă adâncă asistată de piston pe gaz, iar modulul «Delfin» extinde suprafața de dormit la 1.40 × 2.00 m.",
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
      ru: "Компактный диван шириной 1.75 м, который раскладывается в двуспальное место 1.60 × 2.00 м.",
      ro: "Canapea compactă de 1.75 m ce se extinde într-un pat dublu de 1.60 × 2.00 m.",
    },
    description: {
      ru: "«Neo» экономит место днём за счёт ширины 1.75 м, а ночью даёт полноценное спальное место 1.60 × 2.00 м. Прорезиненные ролики не царапают пол при выкатывании, а внутри предусмотрен ламинированный короб.",
      ro: "Modelul «Neo» ocupă puțin loc ziua datorită lățimii de 1.75 m și oferă noaptea un pat dublu complet de 1.60 × 2.00 m. Rolele cauciucate protejează podeaua la extindere, iar sub șezut există ladă laminată.",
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
      ru: "Компактный диван шириной 1.70 м для студий, спален и детских комнат.",
      ro: "Canapea compactă de 1.70 m pentru garsoniere, dormitoare și camere de copii.",
    },
    description: {
      ru: "«Vesta» легко встаёт даже в небольшую комнату или студию: ширина дивана всего 1.70 м, а механизм «Еврокнижка» раскладывает его в спальное место 1.70 × 2.00 м. Хорошо сочетается с тканью Антикоготь, если дома есть животные.",
      ro: "«Vesta» încape ușor chiar și într-o cameră mică sau garsonieră: lățimea totală este de doar 1.70 m, iar mecanismul «Eurocarte» extinde o suprafață de 1.70 × 2.00 m. Recomandată cu stofă Anti-gheare dacă aveți animale.",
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
      ru: "Прямой диван с тонкими подлокотниками, деревянными опорами и ящиком для белья.",
      ro: "Canapea dreaptă cu cotiere subțiri, picioare din lemn și ladă pentru lenjerie.",
    },
    description: {
      ru: "В «Scandi» тонкие подлокотники не съедают ширину сиденья, поэтому модель остаётся компактной (2.00 × 0.95 м), но даёт полноценное спальное место 1.45 × 2.00 м. Под сиденьем есть короб для белья, а ножки позволяют легко убирать под диваном.",
      ro: "La modelul «Scandi», cotierele subțiri lasă mai mult loc util pe șezut, păstrând formatul compact de 2.00 × 0.95 m și oferind un loc de dormit de 1.45 × 2.00 m. Sub șezut există ladă, iar picioarele înalte ușurează curățenia.",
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
      ru: "Хит продаж: простой и выносливый диван-книжка на металлическом каркасе с ящиком для белья.",
      ro: "Bestseller: canapea simplă și durabilă tip carte pe cadru metalic, cu ladă pentru lenjerie.",
    },
    description: {
      ru: "«Mars» выбирают за надёжность и честную цену. Прочный металлический каркас, классический механизм «Книжка», упругий поролон с пружиной-змейкой и короб под сиденьем. Модель без лишних подлокотников легко помещается на кухне-студии, в спальне или детской.",
      ro: "«Mars» este aleasă pentru fiabilitate și preț corect. Cadru metalic rezistent, mecanism clasic tip carte, burete dens cu arc sinusoidal și ladă sub șezut. Fără cotiere voluminoase, încape ușor în bucătărie-studio, dormitor sau birou.",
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
      ru: "Один из самых востребованных диванов длиной 2.20 м по доступной цене с коробом и спальным местом 1.50 × 2.20 м.",
      ro: "Unul dintre cele mai populare modele de 2.20 m la preț accesibil, cu ladă și pat de 1.50 × 2.20 m.",
    },
    description: {
      ru: "«Trio» ценят за лучшее сочетание длины 2.20 м и цены с производства (7 300 MDL). На нём свободно сидят трое взрослых, а выкатная «Еврокнижка» раскладывается в ровное спальное место 1.50 × 2.20 м с коробом внутри.",
      ro: "«Trio» este apreciată pentru raportul excelent între lungimea de 2.20 m și prețul direct de producție (7 300 MDL). Oferă loc comod pentru trei persoane ziua și un pat de 1.50 × 2.20 m noaptea, plus ladă interioară.",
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
      ru: "Лёгкий диван на ножках с тремя положениями спинки по стартовой цене 5 500 MDL.",
      ro: "Canapea ușoară pe picioare cu 3 poziții ale spătarului la preț de pornire 5 500 MDL.",
    },
    description: {
      ru: "«Klick» подходит для первой квартиры, гостевой комнаты, дачи или кабинета. Стальной механизм «Клик-Кляк» фиксирует спинку в трёх положениях (сидя, полулёжа и лёжа), а высокие опоры облегчают уборку.",
      ro: "«Klick» este o alegere practică pentru prima locuință, cameră de oaspeți sau birou. Mecanismul din oțel «Clic-Clac» blochează spătarul în trei poziții (șezut, relaxare și dormit), iar picioarele înalte permit curățarea ușoară.",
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
      ru: "Кровать с высоким мягким изголовьем 1.40 м с крупными прямоугольными блоками и подъёмником 1200N.",
      ro: "Pat cu tăblie înaltă de 1.40 m din panouri dreptunghiulare mari și pistoane 1200N.",
    },
    description: {
      ru: "«Domino» выбирают, когда хочется высокое мягкое изголовье (1.40 м) с крупными квадратными и прямоугольными подушками. Надёжный каркас из ЛДСП и ДСП дополнен упругими фанерными ламелями, мощным газлифтом 1200N и коробом на всю площадь кровати.",
      ro: "«Domino» este ales pentru tăblia înaltă de 1.40 m cu segmente geometrice mari. Carcasa solidă din PAL și PAL melaminat este completată cu lamele din placaj stratificat, pistoane pe gaz 1200N și ladă pe toată baza patului.",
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
      ru: "Одна из самых популярных кроватей Crispol: мягкое изголовье из двух панелей с аккуратным кантом, фанерные ламели и газлифт 1200N.",
      ro: "Unul dintre cele mai alese paturi Crispol: tăblie din două panouri moi cu bordură fină, lamele stratificate și ridicare pe gaz 1200N.",
    },
    description: {
      ru: "«Siena» сочетает сдержанное мягкое изголовье из двух панелей с аккуратным кантом и прочный каркас с большим коробом для хранения. Металлическая рама с упругими фанерными ламелями и газлифтами 1200N поднимается легко одной рукой.",
      ro: "«Siena» combină o tăblie moale din două panouri cu bordură curată și o carcasă rigidă cu ladă mare de depozitare. Rama metalică cu lamele din placaj stratificat și pistoane 1200N se ridică ușor cu o singură mână.",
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
      ru: "Популярная кровать с мягким изголовьем из двух широких подушек, фанерными ламелями и газлифтом 1200N.",
      ro: "Pat apreciat cu tăblie din două panouri moi confortabile, lamele din placaj stratificat și ridicare 1200N.",
    },
    description: {
      ru: "В кровати «Riva» удобно опираться на мягкое изголовье перед сном, когда читаете или смотрите фильм. Надёжная рама с упругими фанерными ламелями легко поднимается на газлифтах 1200N и открывает большой ламинированный короб.",
      ro: "Pe patul «Riva» este foarte comod să te sprijini de tăblia moale când citești sau lucrezi la laptop. Somiera cu lamele din placaj stratificat se ridică ușor pe pistoane 1200N, deschizând o ladă mare laminată.",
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
      ru: "Кровать с ромбовидной стяжкой на мягком изголовье и подъёмным механизмом 1200N.",
      ro: "Pat cu tăblie matlasată în romburi și mecanism de ridicare pe gaz 1200N.",
    },
    description: {
      ru: "«Verona» объединяет классическую ромбовидную стяжку без лишних деталей и прочную конструкцию с газлифтом 1200N. Внутри предусмотрен глубокий короб, а рама собрана с упругими фанерными ламелями.",
      ro: "«Verona» combină matlasarea clasică în romburi fără decorațiuni excesive cu o carcasă solidă și pistoane 1200N. Include ladă adâncă și somieră cu lamele din placaj stratificat.",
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
      ru: "Кровать с глубокой квадратной стёжкой изголовья и подъёмным механизмом 1200N.",
      ro: "Pat cu tăblie matlasată în pătrate voluminoase și ridicare pe gaz 1200N.",
    },
    description: {
      ru: "Модель «Cube» выделяется глубокими мягкими квадратами на изголовье и царге. Прочный каркас комплектуется рамой с фанерными ламелями и газлифтами 1200N. Делаем под матрас 140×200, 160×200, 180×200 или 200×200 см.",
      ro: "Modelul «Cube» se recunoaște după pătratele adânci și moi de pe tăblie și cadru. Structura rezistentă are somieră cu lamele din placaj stratificat și pistoane 1200N. Executăm pentru saltea 140×200, 160×200, 180×200 sau 200×200 cm.",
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
      ru: "Хит продаж: кровать с вертикальной стёжкой на изголовье и царге, мягкими боками и газлифтом 1200N.",
      ro: "Model foarte ales: pat cu linii verticale pe tăblie și cadru, margini moi și pistoane 1200N.",
    },
    description: {
      ru: "«Linea» имеет ровную вертикальную стёжку и на изголовье, и на передней царге. Мягкие обитые борта безопасны для детей, а подъёмник 1200N с фанерными ламелями открывает большой бельевой короб.",
      ro: "«Linea» are cusături verticale uniforme atât pe tăblie, cât și pe partea frontală. Lateralele moi sunt sigure pentru copii, iar pistoanele 1200N cu lamele din placaj stratificat deschid o ladă mare.",
    },
    highlights: {
      ru: [
        "Вертикальная простёжка на изголовье и царге в едином ритме",
        "Мягкие безопасные борта и прочный каркас без скрипа",
        "Газовый подъёмный механизм 1200N и фанерные ламели",
      ],
      ro: [
        "Matlasare verticală unitară pe tăblie și pe laterale",
        "Margini moi sigure și structură solidă fără scârțâit",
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
      ru: "Кровать с высоким изголовьем в геометрических гранях и подъёмным механизмом 1200N.",
      ro: "Pat cu tăblie geometrică în fațete și mecanism de ridicare pe gaz 1200N.",
    },
    description: {
      ru: "Дизайн «Vertex» построен на строгих геометрических линиях изголовья. Модель укомплектована газлифтом 1200N, рамой с упругими фанерными ламелями и большим коробом для хранения вещей.",
      ro: "Designul «Vertex» mizează pe linii geometrice clare pe tăblie. Modelul este dotat cu pistoane pe gaz 1200N, somieră cu lamele din placaj stratificat și ladă adâncă de depozitare.",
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
      ru: "Хит продаж: кровать с широкой мягкой царгой, скрытыми опорами и подъёмником 1200N.",
      ro: "Model popular: pat cu margini late moi, bază retrasă și mecanism de ridicare 1200N.",
    },
    description: {
      ru: "«Como» (Koma) выбирают за широкий мягкий подиум, округлые безопасные края и скрытые опоры. Под ортопедической рамой с фанерными ламелями и газлифтами 1200N расположен вместительный короб для белья.",
      ro: "«Como» este apreciat pentru rama lată moale, marginile rotunjite și picioarele retrase. Sub somiera cu lamele din placaj stratificat și pistoane 1200N se află o ladă încăpătoare pentru lenjerie.",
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
      ru: "Кровать с двумя объёмными подушками на изголовье и подъёмным механизмом 1200N.",
      ro: "Pat cu două perne moi integrate în tăblie și mecanism de ridicare 1200N.",
    },
    description: {
      ru: "«Monza» создана для тех, кто любит читать или работать с ноутбуком в кровати. Две пышные подушки изголовья удобно поддерживают спину, а под рамой с фанерными ламелями скрыт глубокий ящик на газлифте 1200N.",
      ro: "Modelul «Monza» este gândit pentru cei care citesc sau lucrează seara din pat. Cele două perne moi din tăblie susțin comod spatele, iar sub somiera cu lamele stratificate este integrată o ladă mare pe gaz 1200N.",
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
      ru: "Одна из самых популярных кроватей с мягким изголовьем в спокойную вертикальную полосу и газлифтом 1200N.",
      ro: "Unul dintre cele mai căutate paturi cu tăblie moale în dungi verticale și pistoane pe gaz 1200N.",
    },
    description: {
      ru: "«Alba» ценят за мягкое ровное изголовье, просторный короб для белья и доступную цену 8 700 MDL. Рама с упругими фанерными ламелями поднимается на газлифтах 1200N, а размеры спального места можно выбрать под любой матрас.",
      ro: "«Alba» este apreciată pentru tăblia moale simplă, lada mare de depozitare și prețul corect de 8 700 MDL. Somiera cu lamele din placaj stratificat se ridică pe pistoane 1200N, iar patul se execută pentru orice saltea.",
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
      ru: "Кровать с невысоким изголовьем 1.05 м и открытым просветом под основанием для лёгкой уборки.",
      ro: "Pat cu tăblie joasă de 1.05 m și spațiu deschis sub cadru pentru curățare ușoară.",
    },
    description: {
      ru: "«Plana» часто выбирают в комнаты с окнами, картинами или невысокими стенами. Изголовье высотой 1.05 м не перегружает спальню, фанерные ламели обеспечивают ровную поддержку матраса, а под кроватью свободно проходит уборка.",
      ro: "Modelul «Plana» este ales des pentru dormitoare cu ferestre, tablouri sau pereți mai joși. Tăblia de 1.05 m păstrează camera aerisită, lamelele din placaj stratificat susțin bine salteaua, iar dedesubt se curăță ușor.",
    },
    highlights: {
      ru: [
        "Невысокое изголовье 1.05 м удобно встаёт под окнами или картинами",
        "Усиленный каркас с упругими фанерными ламелями без скрипа",
        "Свободный доступ под кроватью для уборки и вентиляции матраса",
      ],
      ro: [
        "Tăblie joasă de 1.05 m potrivită sub ferestre sau tablouri",
        "Carcasă întărită cu lamele din placaj stratificat fără scârțâit",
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
      ru: "Кровать с высоким изголовьем 1.75 м и тонким лёгким основанием на высоких ножках.",
      ro: "Pat cu tăblie înaltă de 1.75 m și cadru subțire pe picioare înalte.",
    },
    description: {
      ru: "В модели «Aero» («Airo») высокое мягкое изголовье 1.75 м работает как стеновая панель, а тонкая царга на высоких опорах оставляет пол открытым. Простая и прочная конструкция по прямой цене производства 7 000 MDL.",
      ro: "La modelul «Aero», tăblia moale înaltă de 1.75 m înlocuiește un panou de perete, iar rama subțire pe picioare înalte lasă podeaua deschisă. Construcție simplă și solidă la preț direct de 7 000 MDL.",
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
      ru: "Односпальная кровать с вертикальной стёжкой изголовья для детской или гостевой комнаты.",
      ro: "Pat de o persoană cu linii verticale pe tăblie, potrivit pentru camera copilului sau oaspeți.",
    },
    description: {
      ru: "«Lineo»: аккуратная односпальная кровать с мягкими бортами и вертикальной простёжкой. Компактные внешние габариты каркаса 105 × 200 см позволяют поставить её в детскую, подростковую или гостевую комнату.",
      ro: "«Lineo» este un pat practic de o persoană cu margini moi și matlasare verticală. Dimensiunile exterioare compacte ale cadrului de 105 × 200 cm îl fac ușor de așezat în camera copilului sau pentru oaspeți.",
    },
    highlights: {
      ru: [
        "Односпальный формат с мягкой безопасной обивкой для детской",
        "Прочное основание с упругими фанерными ламелями",
        "Любой цвет и фактура ткани на выбор",
      ],
      ro: [
        "Format single cu tapițerie moale sigură pentru camera copilului",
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
      ru: "Односпальная кровать с невысоким изголовьем 0.88 м для мансард, ниш и детских.",
      ro: "Pat compact de o persoană cu tăblie joasă de 0.88 m pentru mansarde și camere de tineret.",
    },
    description: {
      ru: "«Urban» рассчитан на комнаты со скошенными потолками, нишами или низкими подоконниками. Низкое мягкое изголовье 0.88 м, ровные борта и прочные ножки делают модель практичной для ежедневного сна.",
      ro: "Modelul «Urban» este gândit pentru camere cu tavane înclinate, nișe sau ferestre joase. Tăblia joasă de 0.88 m, lateralele drepte și picioarele solide îl fac foarte practic.",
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
      ru: "Односпальная кровать с ультранизким мягким изголовьем 0.82 м для небольших комнат.",
      ro: "Pat de o persoană cu tăblie joasă de 0.82 m pentru camere mici și mansarde.",
    },
    description: {
      ru: "«Loft»: простая односпальная кровать с низким изголовьем 0.82 м. Она не загромождает маленькую комнату и даёт прочную опору под матрас на упругих фанерных ламелях.",
      ro: "«Loft» este un pat simplu de o persoană cu tăblie joasă de 0.82 m. Nu încarcă vizual camera și oferă susținere solidă pentru saltea pe lamele din placaj stratificat.",
    },
    highlights: {
      ru: [
        "Компактный размер каркаса 105 × 200 см и низкое изголовье 0.82 м",
        "Основание на фанерных ламелях без скрипа",
        "Фиксированная цена производства 6 000 MDL",
      ],
      ro: [
        "Cadru exterior compact de 105 × 200 cm și tăblie joasă de 0.82 m",
        "Somieră pe lamele din placaj stratificat fără scârțâit",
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
      ru: "Двуспальная кровать с широкими вертикальными панелями изголовья по стартовой цене 5 500 MDL.",
      ro: "Pat dublu cu panouri verticale late pe tăblie la prețul de pornire de 5 500 MDL.",
    },
    description: {
      ru: "«Moderna» показывает, что аккуратная двуспальная кровать 160 × 200 см может стоить 5 500 MDL без наценок салона. Широкие мягкие полосы изголовья, прочный каркас из ДСП/ЛДСП и фанерные ламели в комплекте.",
      ro: "«Moderna» arată că un pat dublu îngrijit de 160 × 200 cm poate costa 5 500 MDL fără adaos de salon. Panouri verticale moi pe tăblie, carcasă solidă din PAL și lamele din placaj stratificat incluse.",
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
      ru: "Компактная двуспальная кровать с минимальной внешней шириной каркаса 165 см под матрас 160 × 200 см.",
      ro: "Pat dublu compact cu lățime exterioară a cadrului de doar 165 cm pentru saltea 160 × 200 cm.",
    },
    description: {
      ru: "«Ligna» сделана максимально узкой по внешним габаритам каркаса: всего 165 × 210 см при стандартном спальном месте 160 × 200 см. Она свободно помещается в спальню, куда не проходят широкие кровати-подиумы.",
      ro: "«Ligna» are dimensiuni exterioare reduse ale cadrului: doar 165 × 210 cm pentru o saltea standard de 160 × 200 cm. Încape ușor în dormitoare unde paturile cu margini late nu au loc.",
    },
    highlights: {
      ru: [
        "Внешняя ширина каркаса всего 165 см при спальном месте 160 × 200 см",
        "Прочный каркас из ДСП/ЛДСП с фанерными ламелями без скрипа",
        "Честная стартовая цена 5 500 MDL напрямую с производства",
      ],
      ro: [
        "Lățime exterioară a cadrului de doar 165 cm pentru saltea 160 × 200 cm",
        "Carcasă solidă fără scârțâit cu lamele din placaj stratificat",
        "Preț accesibil de 5 500 MDL direct de la atelier",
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
