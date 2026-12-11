import type { CatalogCardItem, Locale, Product } from "@/types/catalog";
import { getCategoryLabel } from "@/lib/format";

export { getCategoryLabel };

function buildRenders(slug: string, count: number): string[] {
  return Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, "0");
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
    featured: true,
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
      ru: "Монументальный двухсекционный диван с глубокой посадкой и двумя бельевыми коробами.",
      ro: "Canapea monumentală din două secțiuni cu șezut adânc și două lăzi de depozitare.",
    },
    description: {
      ru: "Флагманский диван «Giga» спроектирован для просторных гостиных и ежедневного сна. Глубокая релакс-посадка, широкие мягкие подлокотники и ровное спальное место 2.60 × 1.65 м сочетаются с двумя отдельными ламинированными коробами под сиденьем.",
      ro: "Modelul emblematic «Giga» este proiectat pentru livinguri generoase și somn zilnic. Șezutul adânc de relaxare, cotierele late și suprafața de dormit de 2.60 × 1.65 m sunt completate de două lăzi laminate independente.",
    },
    highlights: {
      ru: [
        "Двухсекционная усиленная конструкция на базе плотного ЛДСП и высокоэластичного наполнителя",
        "Два раздельных ламинированных ящика для белья и подушек",
        "Надёжная выкатная система Еврокнижка для ежедневной трансформации",
      ],
      ro: [
        "Construcție întărită din două secțiuni cu PAL de densitate înaltă și spumă elastică",
        "Două compartimente laminate separate pentru lenjerie și perne",
        "Mecanism fiabil Eurocarte conceput pentru extindere zilnică",
      ],
    },
    renders: buildRenders("giga", 6),
    youtubeUrl: "https://youtu.be/psYg2IWER7o",
    youtubeId: "psYg2IWER7o",
    defaultTextureId: "velour",
    defaultColorId: "ivory",
  },
  {
    slug: "nova",
    name: "Nova",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 14500,
    featured: true,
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
      ru: "Широкий диван с выкатной системой и спальным местом уровня полноценной двуспальной кровати.",
      ro: "Canapea amplă cu sistem extensibil și suprafață de dormit la nivel de pat matrimonial.",
    },
    description: {
      ru: "«Nova» объединяет чистую геометрию с увеличенным спальным местом 1.85 × 2.00 м. Выкатной механизм рассчитан на регулярную нагрузку, а упругий наполнитель сохраняет ровную упругую поддержку без провалов.",
      ro: "Modelul «Nova» îmbină geometria curată cu un spațiu de dormit generos de 1.85 × 2.00 m. Mecanismul extensibil este calibrat pentru utilizare regulată, iar umplutura densă își păstrează fermitatea.",
    },
    highlights: {
      ru: [
        "Полноразмерное спальное место 1.85 × 2.00 м на базе выкатного механизма",
        "Высокоплотное ортопедическое наполнение посадочной зоны",
        "Пропорции, адаптируемые под размеры вашей комнаты",
      ],
      ro: [
        "Suprafață completă de dormit 1.85 × 2.00 m pe mecanism extensibil",
        "Umplutură ortopedică de densitate ridicată în zona de ședere",
        "Proporții ajustabile la dimensiunile livingului dumneavoastră",
      ],
    },
    renders: buildRenders("nova", 5),
    youtubeUrl: "https://youtu.be/XH0MIh9HkuQ",
    youtubeId: "XH0MIh9HkuQ",
    defaultTextureId: "velour",
    defaultColorId: "sand",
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
      ru: "Статусный диван с объёмной простёжкой и выкатным спальным местом длиной 2.25 м.",
      ro: "Canapea cu matlasare expresivă și spațiu de dormit extensibil cu lungimea de 2.25 m.",
    },
    description: {
      ru: "Модель «Orion» выделяется выразительной геометрической простёжкой сиденья и глубокими приспинными подушками. Выкатная трансформация вперёд открывает удлинённое спальное место 2.25 × 1.90 м.",
      ro: "Modelul «Orion» se remarcă prin matlasarea geometrică a șezutului și pernele adânci de spătar. Extinderea înainte creează o suprafață amplă de dormit de 2.25 × 1.90 m.",
    },
    highlights: {
      ru: [
        "Увеличенное спальное место длиной 2.25 м для комфортного сна без ограничений",
        "Архитектурная стежка поверхности, удерживающая ткань от растяжения",
        "Широкие устойчивые подлокотники и прочная база каркаса",
      ],
      ro: [
        "Spațiu extins de dormit cu lungimea de 2.25 m pentru confort deplin",
        "Cusături structurale ce previn întinderea stofei în timp",
        "Cotiere late și bază solidă proiectată pentru sarcini mari",
      ],
    },
    renders: buildRenders("orion", 5),
    youtubeUrl: "https://youtu.be/t8RMnhM5ERs",
    youtubeId: "t8RMnhM5ERs",
    defaultTextureId: "velour",
    defaultColorId: "oat",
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
      ru: "Собранный силуэт с наклонными подушками подлокотников и упругой посадкой.",
      ro: "Siluetă echilibrată cu cotiere înclinate anatomic și șezut elastic.",
    },
    description: {
      ru: "«Prado» создан для гостиных и рабочих кабинетов: эргономичный наклон подлокотников и спинки поддерживает корпус при посадке, а механизм Еврокнижка быстро формирует спальное место 1.50 × 1.90 м.",
      ro: "Modelul «Prado» este conceput pentru livinguri și birouri: înclinația ergonomică a cotierelor și a spătarului susține postura, iar mecanismul Eurocarte formează rapid un pat de 1.50 × 1.90 m.",
    },
    highlights: {
      ru: [
        "Массивные подлокотники с мягкой эргономичной геометрией",
        "Ровное спальное место на базе надёжной Еврокнижки",
        "Износостойкая обивка с возможностью выбора текстуры и оттенка",
      ],
      ro: [
        "Cotiere sculptate cu geometrie ergonomică confortabilă",
        "Suprafață uniformă de dormit prin mecanism Eurocarte",
        "Tapițerie rezistentă disponibilă în întreaga paletă Crispol",
      ],
    },
    renders: buildRenders("prado", 5),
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
    featured: false,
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
      ru: "Бионический силуэт с мягкими скруглёнными формами и лаунж-посадкой в букле или велюре.",
      ro: "Siluetă bionică cu contururi rotunjite și șezut lounge în stofă bucle sau velur.",
    },
    description: {
      ru: "Модель «Luna» отказывается от жёстких углов в пользу плавной архитектуры. Безопасный мягкий периметр особенно удобен для семей с детьми, а трансформация Еврокнижка открывает спальное место 1.45 × 2.00 м.",
      ro: "Modelul «Luna» înlocuiește colțurile rigide cu linii fluide. Perimetrul moale fără muchii ascuțite este ideal pentru familiile cu copii, iar extinderea Eurocarte oferă un spațiu de dormit de 1.45 × 2.00 m.",
    },
    highlights: {
      ru: [
        "Плавная бионическая геометрия без твёрдых выступающих углов",
        "Выразительно раскрывается в фактуре Букле Architecture",
        "Компактная глубина 0.90 м в сложенном виде",
      ],
      ro: [
        "Geometrie bionică fluidă fără colțuri dure expuse",
        "Textură pusă în valoare de stofa Bucle Architecture",
        "Adâncime compactă de 0.90 m în poziție strânsă",
      ],
    },
    renders: buildRenders("luna", 5),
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
      ru: "Салонный диван с шагающим механизмом «Тик-Так», не задевающим паркет или ковёр.",
      ro: "Canapea cu mecanism pantograf «Tic-Tac» ce se extinde fără frecare pe podea.",
    },
    description: {
      ru: "В основе «Polo» — шаговый механизм пантограф, при котором сиденье плавно приподнимается над полом и не оставляет следов на покрытии. Модель дополнена просторным бельевым коробом и глубокими подушками.",
      ro: "«Polo» utilizează mecanismul pantograf care ridică ușor șezutul în aer la extindere, protejând parchetul și covoarele. Include o ladă generoasă de depozitare și perne confortabile.",
    },
    highlights: {
      ru: [
        "Шагающий механизм пантограф бережёт паркет, ламинат и ковры",
        "Полноценное спальное место 2.10 × 1.45 м и вместительный короб",
        "Длина 2.10 м удобна даже для высокого роста",
      ],
      ro: [
        "Mecanismul pas cu pas protejează parchetul, laminatul și covoarele",
        "Suprafață de dormit 2.10 × 1.45 m și ladă mare pentru lenjerie",
        "Lungime generoasă de 2.10 m pentru confort sporit",
      ],
    },
    renders: buildRenders("polo", 5),
    youtubeUrl: "https://youtu.be/NLVedSlD1uI",
    youtubeId: "NLVedSlD1uI",
    defaultTextureId: "velour",
    defaultColorId: "caramel",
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
      ru: "Мягкий диван в фактурном букле с шагающим механизмом пантограф и ящиком для белья.",
      ro: "Canapea moale în stofă bucle texturată cu mecanism pantograf și ladă pentru lenjerie.",
    },
    description: {
      ru: "«Cloud» сочетает воздушную мягкость и выверенную конструкцию. Шагающий пантограф легко трансформирует диван в спальное место 2.00 × 1.45 м без трения о пол, а вместительный короб решает вопрос хранения.",
      ro: "«Cloud» combină confortul moale cu o structură precisă. Mecanismul pantograf transformă canapeaua într-un pat de 2.00 × 1.45 m fără contact cu podeaua, iar lada integrată oferă spațiu suplimentar.",
    },
    highlights: {
      ru: [
        "Тактильное наполнение повышенной мягкости и объёмная простёжка",
        "Бесшумный шагающий механизм пантограф + вместительный короб",
        "Сбалансированные габариты 2.00 × 0.90 м для светлых гостиных",
      ],
      ro: [
        "Confort moale de relaxare și cusături voluminoase",
        "Mecanism silențios pantograf plus ladă încăpătoare pentru lenjerie",
        "Dimensiuni echilibrate 2.00 × 0.90 m potrivite oricărui living",
      ],
    },
    renders: buildRenders("cloud", 6),
    youtubeUrl: "https://youtu.be/p34yRSCTUjk",
    youtubeId: "p34yRSCTUjk",
    defaultTextureId: "boucle",
    defaultColorId: "ivory",
  },
  {
    slug: "cruz",
    name: "Cruz",
    category: "sofas",
    subCategory: "corner",
    priceMdl: 8300,
    featured: true,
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
      ru: "Функциональный угловой диван с оттоманкой, механизмом «Дельфин» и коробом на газлифте.",
      ro: "Colțar funcțional cu otomană, mecanism «Delfin» și ladă cu piston pe gaz.",
    },
    description: {
      ru: "Угловой диван «Cruz» организован для комфортного отдыха всей семьи: широкая оттоманка скрывает большой ящик с газовым подъёмником, а выкатной блок «Дельфин» раскладывается в ровное спальное место 1.40 × 2.00 м.",
      ro: "Colțarul «Cruz» este gândit pentru întreaga familie: otomana ascunde o ladă mare asistată de piston pe gaz, iar modulul «Delfin» extinde suprafața de dormit la 1.40 × 2.00 m într-o singură mișcare.",
    },
    highlights: {
      ru: [
        "Универсальный угловой формат 2.30 × 1.50 м для зонирования комнаты",
        "Быстрая трансформация «Дельфин» для ежедневного сна",
        "Объёмный бельевой отсек в оттоманке с плавным газлифтом",
      ],
      ro: [
        "Format ergonomic de colț 2.30 × 1.50 m pentru delimitarea zonei de zi",
        "Extindere rapidă «Delfin» potrivită pentru somn zilnic",
        "Compartiment generos în otomană cu ridicare pe gaz",
      ],
    },
    renders: buildRenders("cruz", 6),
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
      ru: "Компактный в сложенном виде (1.75 м), но раскладывающийся в широкое спальное место 1.60 × 2.00 м.",
      ro: "Compact strâns (1.75 m), dar se extinde într-un pat matrimonial complet de 1.60 × 2.00 m.",
    },
    description: {
      ru: "Инженерное решение «Neo» экономит площадь днём и дарит двуспальный комфорт ночью. Прорезиненные ролики защищают пол при раскладывании, а внутри предусмотрен удобный короб для постельного белья.",
      ro: "Arhitectura modelului «Neo» economisește spațiu ziua și oferă un pat dublu generos noaptea. Rolele cauciucate protejează podeaua, iar lada integrată păstrează lenjeria ordonată.",
    },
    highlights: {
      ru: [
        "Спальное место 1.60 × 2.00 м при компактной ширине 1.75 м",
        "Прорезиненные ролики для плавного выкатывания без царапин на полу",
        "Ровный стык секций и встроенный ящик для хранения",
      ],
      ro: [
        "Spațiu de dormit 1.60 × 2.00 m dintr-un format compact de 1.75 m",
        "Role cauciucate pentru rulare lină fără zgârieturi pe pardoseală",
        "Îmbinare uniformă a secțiunilor și ladă practică integrată",
      ],
    },
    renders: buildRenders("neo", 5),
    youtubeUrl: "https://youtu.be/9Z4i1oB6iRg",
    youtubeId: "9Z4i1oB6iRg",
    defaultTextureId: "rogozhka",
    defaultColorId: "sage",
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
      ru: "Изящный компактный диван для студий и небольших комнат в мягком велюре или Антикоготь.",
      ro: "Canapea compactă elegantă pentru garsoniere și spații reduse, în velur sau stofă Anti-gheare.",
    },
    description: {
      ru: "«Vesta» создана для современных студий и детских комнат: лёгкий визуальный профиль на аккуратных опорах занимает всего 1.70 м по ширине, при этом трансформация Еврокнижка раскладывает полноценное ложе 1.70 × 2.00 м.",
      ro: "«Vesta» este creată pentru apartamente moderne și camere de tineret: profilul aerisit ocupă doar 1.70 m în lățime, oferind prin extindere Eurocarte o suprafață comodă de 1.70 × 2.00 m.",
    },
    highlights: {
      ru: [
        "Удобный формат для студий, спален-гостиных и детских",
        "Отлично работает с защитными тканями Антикоготь & Waterproof",
        "Мягкие приспинные подушки и быстрая ежедневная раскладка",
      ],
      ro: [
        "Format practic pentru garsoniere, camere de oaspeți și tineret",
        "Ideală cu tapițeria protectoare Anti-gheare & Waterproof",
        "Perne moi de spătar și extindere rapidă zilnică",
      ],
    },
    renders: buildRenders("vesta", 5),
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
      ru: "Скандинавская сдержанность в серой рогожке с тонкими подлокотниками и деревянными опорами.",
      ro: "Sobrietate scandinavă în stofă gri Nordic cu cotiere subțiri și picioare din lemn.",
    },
    description: {
      ru: "Модель «Scandi» объединяет тонкие архитектурные подлокотники с практичным спальным местом 1.45 × 2.00 м. Дышащая рогожка Nordic не вытягивается и уверенно держит геометрию, а под сиденьем скрыт короб.",
      ro: "Modelul «Scandi» combină cotierele subțiri și arhitecturale cu un pat confortabil de 1.45 × 2.00 m. Stofa Nordic respirabilă își păstrează linia dreaptă, iar sub șezut se află lada pentru lenjerie.",
    },
    highlights: {
      ru: [
        "Тонкие подлокотники сохраняют максимум полезной ширины сиденья",
        "Удобный бельевой ящик и плотное ортопедическое наполнение",
        "Скандинавские опоры облегчают влажную уборку и работу робота-пылесоса",
      ],
      ro: [
        "Cotierele subțiri maximizează zona utilă de ședere",
        "Ladă practică pentru lenjerie și susținere ortopedică fermă",
        "Picioare în stil scandinav ce permit acces ușor pentru curățare",
      ],
    },
    renders: buildRenders("scandi", 6),
    youtubeUrl: "https://youtu.be/FeR6-EwUSZE",
    youtubeId: "FeR6-EwUSZE",
    defaultTextureId: "rogozhka",
    defaultColorId: "sage",
  },
  {
    slug: "mars",
    name: "Mars",
    category: "sofas",
    subCategory: "straight",
    priceMdl: 7500,
    featured: false,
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
      ru: "Проверенная классическая «книжка» на усиленном металлическом каркасе с коробом для белья.",
      ro: "Mecanism clasic fiabil «carte» pe cadru metalic întărit cu ladă pentru lenjerie.",
    },
    description: {
      ru: "«Mars» — лаконичный и выносливый диван на усиленной стальной раме с механизмом «Книжка». Декоративный кант подчёркивает чистый силуэт, а под сиденьем расположен полноценный ящик для хранения.",
      ro: "«Mars» este o canapea durabilă pe ramă metalică întărită cu mecanism clasic tip carte. Bordura decorativă conturează silueta clară, iar sub șezut este integrată o ladă încăpătoare.",
    },
    highlights: {
      ru: [
        "Усиленный стальной каркас и долговечный механизм «Книжка»",
        "Декоративный кант и практичный ящик для белья",
        "Компактные габариты 1.85 × 0.90 м для спальни, кухни-студии или кабинета",
      ],
      ro: [
        "Cadru metalic întărit și mecanism durabil tip carte",
        "Bordură decorativă și compartiment practic pentru lenjerie",
        "Format compact 1.85 × 0.90 m ideal pentru dormitor, birou sau studio",
      ],
    },
    renders: buildRenders("mars", 5),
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
    featured: false,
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
      ru: "Удлинённый графитовый диван длиной 2.20 м для всей семьи с коробом и ровным спальным местом.",
      ro: "Canapea alungită de 2.20 m pentru întreaga familie cu ladă și pat uniform.",
    },
    description: {
      ru: "Благодаря длине 2.20 м диван «Trio» комфортно размещает троих взрослых гостей днём и превращается в просторное спальное место 1.50 × 2.20 м ночью. Практичная честная цена с фабрики сочетается с вместительным коробом.",
      ro: "Datorită lungimii de 2.20 m, canapeaua «Trio» oferă loc confortabil pentru întreaga familie ziua și un pat generos de 1.50 × 2.20 m noaptea. Preț echilibrat de fabrică și ladă mare integrată.",
    },
    highlights: {
      ru: [
        "Увеличенная длина 2.20 м по цене базового дивана",
        "Выкатная Еврокнижка для ежедневного использования",
        "Прочный усиленный каркас и короб для постельных принадлежностей",
      ],
      ro: [
        "Lungime extinsă de 2.20 m la preț direct de producător",
        "Mecanism Eurocarte fiabil pentru utilizare zilnică",
        "Carcasă întărită și ladă generoasă pentru lenjerie",
      ],
    },
    renders: buildRenders("trio", 5),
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
      ru: "Лёгкий скандинавский диван с 3 уровнями наклона спинки и самой доступной фабричной ценой.",
      ro: "Canapea scandinavă ușoară cu 3 poziții ale spătarului la cel mai accesibil preț de fabrică.",
    },
    description: {
      ru: "«Klick» — рациональный выбор для первой квартиры, гостевой комнаты или кабинета. Механизм Клик-Кляк фиксирует спинку в положениях сидя, релакс и лежа, а стёганый чехол сохраняет опрятный вид.",
      ro: "«Klick» este alegerea practică pentru apartamente tinere, camere de oaspeți sau birou. Mecanismul Clic-Clac blochează spătarul în pozițiile șezut, relaxare și pat, iar husa matlasată menține aspectul îngrijit.",
    },
    highlights: {
      ru: [
        "Три положения наклона спинки: сидя, полулёжа и спальное место",
        "Устойчивые опоры с удобным доступом для уборки под диваном",
        "Честная стартовая цена 5 500 MDL напрямую с производства",
      ],
      ro: [
        "Trei poziții de reglare a spătarului: șezut, relaxare și dormit",
        "Picioare stabile cu acces liber pentru curățenie",
        "Preț accesibil de 5 500 MDL direct de pe linia de producție",
      ],
    },
    renders: buildRenders("klick", 5),
    youtubeUrl: "https://youtu.be/zi_y6h-Z334",
    youtubeId: "zi_y6h-Z334",
    defaultTextureId: "velour",
    defaultColorId: "sage",
  },

  // ======================== BEDS (17) ========================
  {
    slug: "domino",
    name: "Domino",
    category: "beds",
    subCategory: "double",
    priceMdl: 9700,
    featured: false,
    dimensions: "2.20 × 1.75 м",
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
      ru: "Высокое изголовье 1.40 м с графичной геометрией крупных прямоугольников и газлифтом 1200N.",
      ro: "Tăblie înaltă de 1.40 m cu geometrie grafică din dreptunghiuri mari și pistoane 1200N.",
    },
    description: {
      ru: "«Domino» формирует архитектурный акцент в спальне за счёт высокого изголовья 1.40 м и объёмного рельефа. В полной комплектации модель оснащается мощными газлифтами 1200N и вместительным коробом по всей площади основания.",
      ro: "Modelul «Domino» creează un punct central architectural prin tăblia înaltă de 1.40 m și relieful geometric. Este echipat cu pistoane pe gaz de 1200N și ladă de depozitare pe toată suprafața bazei.",
    },
    highlights: {
      ru: [
        "Эффектное изголовье высотой 1.40 м с глубокими прямоугольными секциями",
        "Мощный газлифт 1200N на металлической ортопедической раме",
        "Возможность изготовления под матрас 140×200, 160×200, 180×200 или 200×200 см",
      ],
      ro: [
        "Tăblie impunătoare de 1.40 m înălțime cu secțiuni dreptunghiulare adânci",
        "Sistem pneumatic de 1200N pe ramă metalică ortopedică",
        "Execuție disponibilă pentru saltele 140×200, 160×200, 180×200 sau 200×200 cm",
      ],
    },
    renders: buildRenders("domino", 6),
    youtubeUrl: "https://youtu.be/io1sxkW9lxQ",
    youtubeId: "io1sxkW9lxQ",
    defaultTextureId: "velour",
    defaultColorId: "deep-blue",
  },
  {
    slug: "siena",
    name: "Siena",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: true,
    dimensions: "2.15 × 1.75 м",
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
      ru: "Средиземноморская эстетика с мягким двухпанельным изголовьем, тёплым кантом и газлифтом.",
      ro: "Estetică mediteraneană cu tăblie din două panouri moi, bordură fină și ridicare pe gaz.",
    },
    description: {
      ru: "«Siena» сочетает мягкие линии двухсекционного изголовья и чистую посадку царг. Тёплый велюр с аккуратным кантом, металлическое ортопедическое основание и лёгкий подъём одной рукой делают модель одной из самых востребованных на фабрике.",
      ro: "«Siena» îmbină liniile calme ale tăbliei bipartite cu proporțiile curate ale ramei. Velurul plăcut cu bordură fină, somiera ortopedică metalică și ridicarea ușoară cu o mână o transformă într-un bestseller Crispol.",
    },
    highlights: {
      ru: [
        "Двухпанельное мягкое изголовье с аккуратной защитной окантовкой",
        "Плавные газлифты 1200N и полноразмерный короб для хранения",
        "Индивидуальная адаптация размера спального места и цвета ткани",
      ],
      ro: [
        "Tăblie moale din două panouri cu finisaj perimetral precis",
        "Pistoane pe gaz 1200N și ladă generoasă de depozitare",
        "Adaptare personalizată pentru dimensiunea și nuanța dorită",
      ],
    },
    renders: buildRenders("siena", 7),
    youtubeUrl: "https://youtu.be/PE9Krjiztzo",
    youtubeId: "PE9Krjiztzo",
    defaultTextureId: "velour",
    defaultColorId: "oat",
  },
  {
    slug: "riva",
    name: "Riva",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: true,
    dimensions: "2.15 × 1.75 м",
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
      ru: "Скандинавская сбалансированность, мягкие подушки изголовья и мощный подъёмный механизм.",
      ro: "Echilibru scandinav, tăblie capitonată în panouri și mecanism de ridicare pe gaz.",
    },
    description: {
      ru: "В модели «Riva» фокус сделан на пропорции и удобство посадки перед сном. Мягкое изголовье комфортно для чтения, металлическая рама с ортопедическими ламелями поднимается легко, открывая вместительный короб.",
      ro: "Modelul «Riva» pune accent pe proporții și confortul sprijinirii înainte de somn. Tăblia capitonată este comodă pentru citit, iar rama metalică cu lamele ortopedice dezvăluie o ladă foarte încăpătoare.",
    },
    highlights: {
      ru: [
        "Комфортное изголовье с мягкой поддержкой спины при чтении",
        "Надёжная металлическая фурнитура и газовые амортизаторы 1200N",
        "Гигиеничный ламинированный короб, защищённый от пыли",
      ],
      ro: [
        "Tăblie confortabilă ce susține spatele la citit sau relaxare",
        "Feronerie metalică robustă și amortizoare pneumatice 1200N",
        "Ladă laminată igienică protejată împotriva prafului",
      ],
    },
    renders: buildRenders("riva", 7),
    youtubeUrl: "https://youtu.be/pCM_K2YmsZE",
    youtubeId: "pCM_K2YmsZE",
    defaultTextureId: "velour",
    defaultColorId: "ivory",
  },
  {
    slug: "verona",
    name: "Verona",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: false,
    dimensions: "2.15 × 1.80 м",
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
      ru: "Неоклассическое изголовье с ромбовидной стяжкой в мягком антивандальном велюре.",
      ro: "Tăblie neoclasică cu matlasare în romburi și velur dens rezistent la uzură.",
    },
    description: {
      ru: "«Verona» переосмысливает классическую ромбовидную стяжку в спокойном современном прочтении без лишнего декора. Усиленная конструкция каркаса с газлифтом 1200N сочетает эстетику и максимальную вместительность.",
      ro: "«Verona» reinterpretează matlasarea clasică în romburi într-o manieră modernă și echilibrată. Carcasa întărită cu pistoane 1200N îmbină eleganța cu funcționalitatea zilnică.",
    },
    highlights: {
      ru: [
        "Ромбовидная простёжка изголовья с плотной утяжкой",
        "Металлокаркас с ортопедическими ламелями и газлифтом",
        "Богатый выбор нейтральных и глубоких оттенков велюра",
      ],
      ro: [
        "Matlasare distinsă în romburi cu butoni finisați atent",
        "Cadru metalic cu lamele ortopedice și ridicare pe gaz",
        "Disponibilă atât în nuanțe neutre, cât și în tonuri profunde",
      ],
    },
    renders: buildRenders("verona", 5),
    youtubeUrl: "https://youtu.be/hkd-rnk1GwQ",
    youtubeId: "hkd-rnk1GwQ",
    defaultTextureId: "velour",
    defaultColorId: "sand",
  },
  {
    slug: "cube",
    name: "Cube",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: false,
    dimensions: "2.15 × 1.80 м",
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
      ru: "Объёмная квадратная каретная стяжка, ставшая фирменной геометрией спален Crispol.",
      ro: "Matlasare geometrică cu pătrate voluminoase — semnătura dormitoarelor Crispol.",
    },
    description: {
      ru: "Модель «Cube» узнаваема с первого взгляда по глубоким квадратным ячейкам на изголовье. Конструкция собрана на усиленном каркасе с подъёмной рамой 1200N и выполняется в любом стандартном или индивидуальном размере.",
      ro: "Modelul «Cube» se recunoaște imediat după pătratele adânci și voluminoase ale tăbliei. Structura pe ramă metalică cu pistoane de 1200N poate fi produsă în orice dimensiune standard sau individuală.",
    },
    highlights: {
      ru: [
        "Глубокая квадратная стежка с ровной геометрией швов",
        "Газовый подъёмник 1200N и вместительный короб без перегородок",
        "Адаптируем ширину под 140, 160, 180 или 200 см",
      ],
      ro: [
        "Matlasare adâncă în pătrate cu linii simetrice",
        "Pistoane pe gaz 1200N și ladă de depozitare continuă",
        "Executăm la lățime de 140, 160, 180 sau 200 cm",
      ],
    },
    renders: buildRenders("cube", 5),
    youtubeUrl: "https://youtu.be/5Z926Y19aHw",
    youtubeId: "5Z926Y19aHw",
    defaultTextureId: "velour",
    defaultColorId: "ivory",
  },
  {
    slug: "linea",
    name: "Linea",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: true,
    dimensions: "2.15 × 1.75 м",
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
      ru: "Строгая вертикальная простёжка изголовья и царги, визуально вытягивающая пространство спальни.",
      ro: "Matlasare verticală riguroasă pe tăblie și ramă ce alungește vizual spațiul camerei.",
    },
    description: {
      ru: "«Linea» задаёт спокойный вертикальный ритм во всём периметре кровати — от изголовья до передней царги. Чистая европейская архитектура дополнена бархатистым велюром, газлифтом 1200N и большим коробом.",
      ro: "«Linea» trasează un ritm vertical coerent pe întregul perimetru al patului — de la tăblie până la laterale. Arhitectura europeană curată este completată de velur catifelat și ladă spațioasă cu ridicare pe gaz.",
    },
    highlights: {
      ru: [
        "Синхронная вертикальная простёжка на изголовье и царге",
        "Визуально делает потолки в спальне выше",
        "Газовый подъёмный механизм и ортопедическое основание",
      ],
      ro: [
        "Linii verticale sincronizate pe tăblie și partea frontală",
        "Creează impresia de tavan mai înalt în dormitor",
        "Mecanism de ridicare pe gaz și somieră ortopedică inclusă",
      ],
    },
    renders: buildRenders("linea", 5),
    youtubeUrl: "https://youtu.be/_LGyH18FYgg",
    youtubeId: "_LGyH18FYgg",
    defaultTextureId: "velour",
    defaultColorId: "oat",
  },
  {
    slug: "vertex",
    name: "Vertex",
    category: "beds",
    subCategory: "double",
    priceMdl: 9500,
    featured: false,
    dimensions: "2.15 × 1.80 м",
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
      ru: "Выразительное архитектурное изголовье с диагональными и геометрическими гранями.",
      ro: "Tăblie arhitecturală expresivă cu fațete geometrice și linii diagonale.",
    },
    description: {
      ru: "Дизайн «Vertex» построен на игре света и тени по геометрическим граням изголовья. Модель рассчитана на современные спальни и оснащена бесшумным подъёмным механизмом с доступом к глубокому коробу.",
      ro: "Designul «Vertex» mizează pe jocul de lumini și umbre pe fațetele geometrice ale tăbliei. Model conceput pentru dormitoare contemporane, dotat cu mecanism pneumatic silențios și ladă adâncă.",
    },
    highlights: {
      ru: [
        "Скульптурное изголовье с выразительными геометрическими гранями",
        "Усиленный короб и плавный подъём рамы на газлифтах",
        "Практичный выбор в графитовых, бежевых и тёплых оттенках",
      ],
      ro: [
        "Tăblie sculpturală cu fațete geometrice clare",
        "Ladă întărită și ridicare ușoară a ramei pe pistoane",
        "Aspect remarcabil în nuanțe de grafit, bej sau tonuri calde",
      ],
    },
    renders: buildRenders("vertex", 5),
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
    featured: false,
    dimensions: "2.20 × 1.85 м",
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
      ru: "Итальянский минимализм с широкой мягкой царгой, глубоким изголовьем и эффектом парения.",
      ro: "Minimalism italian cu margini late, tăblie adâncă și efect vizual de plutire.",
    },
    description: {
      ru: "«Como» выделяется широким мягким подиумом и спокойным, сдержанным профилем. Скрытое заглубление опор создаёт ощущение парящей конструкции при сохранении полноразмерного короба на газлифтах.",
      ro: "«Como» se remarcă prin conturul lat tapițat și profilul jos echilibrat. Retragerea discretă a bazei oferă senzația unui pat plutitor, păstrând în interior o ladă completă pe pistoane.",
    },
    highlights: {
      ru: [
        "Широкая мягкая царга в духе итальянского подиумного минимализма",
        "Скрытый подъёмный механизм с ортопедическими ламелями",
        "Стойкая обивка шенилл или велюр с лёгкой чисткой",
      ],
      ro: [
        "Margini late moi în spiritul minimalismului italian",
        "Mecanism ascuns de ridicare cu somieră ortopedică",
        "Stofe rezistente de tip chenille sau velur cu întreținere simplă",
      ],
    },
    renders: buildRenders("como", 5),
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
    dimensions: "2.15 × 1.80 м",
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
      ru: "Изголовье с двумя объёмными подушками-блоками для максимально комфортной посадки.",
      ro: "Tăblie cu două perne voluminoase integrate pentru sprijin ergonomic al spatelui.",
    },
    description: {
      ru: "Модель «Monza» спроектирована для тех, кто любит читать или работать с ноутбуком в кровати: две пышные анатомические секции изголовья заменяют дополнительные подушки, а внизу скрыт вместительный короб на газлифте.",
      ro: "Modelul «Monza» este creat pentru cei care citesc sau lucrează seara din pat: cele două secțiuni moi integrate în tăblie oferă sprijin anatomic, iar baza ascunde o ladă spațioasă.",
    },
    highlights: {
      ru: [
        "Две мягкие объёмные подушки на изголовье с поддержкой поясницы",
        "Плавный газлифт 1200N и прочный каркас с ламелями",
        "Доступен выбор размера спального места и 50+ тканей",
      ],
      ro: [
        "Două perne mari integrate în tăblie cu susținere lombară",
        "Pistoane silențioase pe gaz 1200N și ramă ortopedică solidă",
        "Disponibil în orice dimensiune și peste 50 de nuanțe",
      ],
    },
    renders: buildRenders("monza", 6),
    youtubeUrl: "https://youtu.be/vhLOOkI77KY",
    youtubeId: "vhLOOkI77KY",
    defaultTextureId: "velour",
    defaultColorId: "sand",
  },
  {
    slug: "alba",
    name: "Alba",
    category: "beds",
    subCategory: "double",
    priceMdl: 8700,
    featured: true,
    dimensions: "2.20 × 1.95 м",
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
      ru: "Обтекаемое мягкое изголовье со спокойной драпировкой, газлифтом 1200N и вместительным коробом.",
      ro: "Tăblie moale cu forme rotunjite, drapaj discret, pistoane pe gaz și ladă mare.",
    },
    description: {
      ru: "«Alba» привносит в спальню мягкую камерную эстетику благодаря обтекаемой геометрии изголовья и тёплой посадке. Полная комплектация включает газовый подъёмник и просторный ламинированный ящик.",
      ro: "«Alba» aduce o atmosferă calmă în dormitor prin formele rotunjite ale tăbliei și proporțiile primitoare. Configurația completă include pistoane pe gaz și ladă laminată generoasă.",
    },
    highlights: {
      ru: [
        "Мягкий обтекаемый силуэт изголовья без жёстких углов",
        "Газовый подъёмный механизм с ортопедической рамой в комплекте",
        "Отличная тактильность в велюре и текстурном букле",
      ],
      ro: [
        "Siluetă moale și rotunjită a tăbliei fără margini rigide",
        "Mecanism de ridicare pe gaz cu somieră ortopedică inclusă",
        "Textură rafinată în velur sau stofă bucle",
      ],
    },
    renders: buildRenders("alba", 7),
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
    featured: false,
    dimensions: "2.20 × 1.75 м",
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
      ru: "Низкое широкое изголовье 1.05 м и лёгкий парящий силуэт с открытым просветом для уборки.",
      ro: "Tăblie joasă de 1.05 m și siluetă ușoară cu spațiu liber sub pat.",
    },
    description: {
      ru: "«Plana» выбирают для минималистичных интерьеров и помещений с низкими подоконниками. Изголовье высотой 1.05 м не перегружает стену, а открытое пространство под основанием облегчает циркуляцию воздуха и уборку.",
      ro: "Modelul «Plana» este apreciat în interioare minimaliste și camere cu ferestre joase. Tăblia de 1.05 m păstrează peretele aerisit, iar spațiul deschis de sub pat facilitează curățarea.",
    },
    highlights: {
      ru: [
        "Невысокое широкое изголовье 1.05 м — гармонирует с окнами и картинами",
        "Усиленный ортопедический каркас без скрипов",
        "Свободный доступ под кровать для робота-пылесоса",
      ],
      ro: [
        "Tăblie joasă de 1.05 m — ideală sub ferestre sau tablouri",
        "Carcasă ortopedică întărită fără scârțâit",
        "Acces complet sub pat pentru robotul aspirator",
      ],
    },
    renders: buildRenders("plana", 7),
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
    featured: false,
    dimensions: "2.15 × 1.75 м",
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
      ru: "Эффектное высокое изголовье 1.75 м в сочетании с тонкой лёгкой царгой на ножках.",
      ro: "Tăblie spectaculoasă de 1.75 m înălțime asociată cu o bază subțire pe picioare.",
    },
    description: {
      ru: "Архитектурный контраст модели «Aero» — высокое изголовье 1.75 м, заменяющее стеновую панель, и лёгкая тонкая царга на высоких опорах. Конструкция оставляет пол открытым и визуально расширяет спальню.",
      ro: "Contrastul arhitectural al modelului «Aero» îmbină o tăblie înaltă de 1.75 m, cu rol de panou decorativ, și o ramă subțire pe picioare înalte ce păstrează podeaua liberă.",
    },
    highlights: {
      ru: [
        "Впечатляющая высота изголовья 1.75 м — готовая акцентная стена",
        "Тонкая царга с открытым клиренсом для лёгкой уборки",
        "Устойчивые ламели и доступная фабричная стоимость 7 000 MDL",
      ],
      ro: [
        "Înălțime impunătoare a tăbliei de 1.75 m — perete de accent gata finisat",
        "Margine subțire cu gardă la sol pentru curățare ușoară",
        "Lamele rezistente la un preț onest de 7 000 MDL",
      ],
    },
    renders: buildRenders("aero", 5),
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
    dimensions: "2.00 × 1.05 м",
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
      ru: "Односпальная кровать с вертикальной рельефной стёжкой — идеальна для детской или гостевой.",
      ro: "Pat de o persoană cu striații verticale — ideal pentru camera copilului sau oaspeți.",
    },
    description: {
      ru: "«Lineo» — аккуратная односпальная кровать с вертикальной рельефной обивкой изголовья. Компактные внешние габариты 1.05 × 2.00 м позволяют удобно разместить её в детской, подростковой или гостевой спальне.",
      ro: "«Lineo» este un pat de o persoană elegant cu tăblie matlasată vertical. Dimensiunile exterioare compacte de 1.05 × 2.00 m îl fac ușor de integrat în camera copilului, a adolescentului sau pentru oaspeți.",
    },
    highlights: {
      ru: [
        "Удобный односпальный формат 1.05 × 2.00 м без лишних выступов",
        "Износостойкая мягкая обивка защищает от ударов в детской комнате",
        "Возможен пошив в любых нейтральных или ярких оттенках",
      ],
      ro: [
        "Format compact de o persoană 1.05 × 2.00 m fără margini inutile",
        "Tapițerie moale pe tot perimetrul pentru siguranță în camera copilului",
        "Posibilitate de personalizare în orice nuanță și textură",
      ],
    },
    renders: buildRenders("lineo", 6),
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
    dimensions: "2.00 × 1.05 м",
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
      ru: "Компактная односпальная модель с невысоким изголовьем для мансард и студий.",
      ro: "Pat compact de o persoană cu tăblie joasă pentru mansarde și studiouri.",
    },
    description: {
      ru: "«Urban» спроектирован с учётом планировок со скошенными потолками, нишами и окнами. Низкое мягкое изголовье, чистые линии царги и прочные опоры создают лёгкий современный силуэт.",
      ro: "Modelul «Urban» este adaptat pentru încăperi cu tavane înclinate, nișe sau ferestre joase. Tăblia joasă, lateralele drepte și picioarele rezistente asigură un profil modern și aerisit.",
    },
    highlights: {
      ru: [
        "Низкое изголовье уверенно становится под мансардный скос или подоконник",
        "Хорошая вентиляция матраса и свободный доступ при уборке",
        "Устойчивый каркас, выдерживающий ежедневную нагрузку",
      ],
      ro: [
        "Tăblia joasă se potrivește perfect sub ferestre sau mansarde",
        "Ventilație bună a saltelei și acces facil pentru curățenie",
        "Structură stabilă pentru utilizare zilnică îndelungată",
      ],
    },
    renders: buildRenders("urban", 6),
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
    dimensions: "2.00 × 1.05 м",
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
      ru: "Ультранизкое мягкое изголовье в индустриальной эстетике для мансардных спален.",
      ro: "Tăblie ultrajoasă în estetică industrială calmă pentru dormitoare de mansardă.",
    },
    description: {
      ru: "«Loft» — лаконичная односпальная кровать с ультранизким изголовьем под мансардные окна и минималистичные спальни. Лёгкая конструкция сохраняет воздух в небольших комнатах, обеспечивая прочную ортопедическую опору.",
      ro: "«Loft» este un pat minimalist de o persoană cu tăblie ultrajoasă, creat special pentru ferestre de mansardă și spații restrânse. Liniile curate oferă susținere ortopedică fără a încărca vizual camera.",
    },
    highlights: {
      ru: [
        "Компактный размер 1.05 × 2.00 м и минимальная высота изголовья",
        "Ортопедическое основание без скрипа и лишних деталей",
        "Фиксированная фабричная стоимость 6 000 MDL",
      ],
      ro: [
        "Dimensiune practică 1.05 × 2.00 m și profil foarte jos al tăbliei",
        "Somieră ortopedică silențioasă fără elemente superfluu",
        "Preț fix direct de la fabrică: 6 000 MDL",
      ],
    },
    renders: buildRenders("loft", 5),
    youtubeUrl: "https://youtu.be/NS1xWkof5CE",
    youtubeId: "NS1xWkof5CE",
    defaultTextureId: "velour",
    defaultColorId: "sand",
  },
  {
    slug: "moderna",
    name: "Moderna",
    category: "beds",
    subCategory: "double",
    priceMdl: 5500,
    featured: false,
    dimensions: "2.10 × 1.70 м",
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
      ru: "Двуспальная кровать с широкими вертикальными панелями изголовья по стартовой фабричной цене.",
      ro: "Pat matrimonial cu panouri verticale late pe tăblie la preț de pornire de la fabrică.",
    },
    description: {
      ru: "«Moderna» доказывает, что чистый интерьерный дизайн доступен без переплат. Широкие мягкие вертикальные панели на изголовье, прочное ортопедическое основание 160 × 200 см и лаконичная база делают её оптимальным стартовым решением.",
      ro: "«Moderna» demonstrează că designul curat de interior este accesibil fără adaosuri. Panourile verticale moi, somiera ortopedică 160 × 200 cm și profilul laconic o transformă într-o alegere excelentă pentru orice buget.",
    },
    highlights: {
      ru: [
        "Широкие вертикальные секции мягкого изголовья",
        "Полноразмерное спальное место 160 × 200 см по цене 5 500 MDL",
        "Надёжная сборка каркаса с ортопедическим основанием",
      ],
      ro: [
        "Panouri verticale late pe tăblia tapițată",
        "Spațiu complet de dormit 160 × 200 cm la prețul de 5 500 MDL",
        "Asamblare rigidă cu somieră ortopedică inclusă",
      ],
    },
    renders: buildRenders("moderna", 5),
    youtubeUrl: "https://youtu.be/lYFX9BDv_ks",
    youtubeId: "lYFX9BDv_ks",
    defaultTextureId: "velour",
    defaultColorId: "sand",
  },
  {
    slug: "ligna",
    name: "Ligna",
    category: "beds",
    subCategory: "double",
    priceMdl: 5500,
    featured: false,
    dimensions: "2.10 × 1.65 м",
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
      ru: "Минимальные внешние габариты (всего 1.65 м по ширине) для компактных спален 160 × 200 см.",
      ro: "Dimensiuni exterioare minime (doar 1.65 m lățime) pentru dormitoare compacte 160 × 200 cm.",
    },
    description: {
      ru: "Инженеры Crispol сделали «Ligna» максимально компактной снаружи при сохранении стандартного спального места 160 × 200 см. Ширина каркаса составляет всего 1.65 м — кровать свободно встаёт там, где не помещаются широкие подиумные модели.",
      ro: "Inginerii Crispol au proiectat modelul «Ligna» cu dimensiuni exterioare reduse păstrând salteaua standard de 160 × 200 cm. Cu doar 1.65 m lățime totală, patul încape ușor în dormitoare compacte.",
    },
    highlights: {
      ru: [
        "Внешняя ширина всего 1.65 м при спальном месте 160 × 200 см",
        "Прочный износостойкий каркас без скрипа и лишнего объёма",
        "Лучшая фабричная цена в категории двуспальных кроватей",
      ],
      ro: [
        "Lățime exterioară de doar 1.65 m pentru saltea 160 × 200 cm",
        "Carcasă solidă fără scârțâit și fără margini voluminoase",
        "Cel mai accesibil preț de fabrică pentru un pat matrimonial",
      ],
    },
    renders: buildRenders("ligna", 6),
    youtubeUrl: "https://youtu.be/iVFkrW9lzuk",
    youtubeId: "iVFkrW9lzuk",
    defaultTextureId: "velour",
    defaultColorId: "oat",
  },
];

export function getAllProducts(): Product[] {
  return CATALOG;
}

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOG.find((item) => item.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = CATALOG.filter(
    (item) => item.category === product.category && item.slug !== product.slug
  );
  // Prefer nearby price tier for thoughtful recommendations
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
    hasStorage: product.hasStorage,
    defaultTextureId: product.defaultTextureId,
    defaultColorId: product.defaultColorId,
    primaryRender: product.renders[0],
    secondaryRender: product.renders[1],
    searchText: `${product.name} ${product.summary[locale]} ${product.mechanism[locale]}`.toLowerCase(),
  };
}
