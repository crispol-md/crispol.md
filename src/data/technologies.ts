import type { LocalizedText } from "@/types/catalog";

export interface TechnologyStep {
  index: string;
  spec: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  image: string;
  imagePosition?: string;
  video?: string;
  poster?: string;
  alt: LocalizedText;
}

export const TECHNOLOGIES: TechnologyStep[] = [
  {
    index: "01",
    spec: {
      ru: "ДСП / ЛДСП / ДВП · Фанерные ламели",
      ro: "PAL / PFL · Lamele stratificate",
    },
    title: {
      ru: "Прочный каркас и начинка для сна каждый день",
      ro: "Carcasă solidă și umplutură pentru somn zilnic",
    },
    summary: {
      ru: "Собираем жёсткую основу из ДСП, ЛДСП и ДВП без скрипа и проседания.",
      ro: "Asamblăm o bază rigidă din PAL, PAL melaminat și PFL fără scârțâit sau lăsare.",
    },
    detail: {
      ru: "Внутри диванов и кроватей работают упругие фанерные ламели, мебельный поролон высокой плотности и пружинный блок (в ряде моделей используется пружина-змейка). Такая основа держит форму годами и подходит для ежедневного сна.",
      ro: "La interior folosim lamele elastice din placaj stratificat, burete de mobilier de densitate înaltă și bloc de arcuri (în anumite modele arc sinusoidal). Structura își păstrează fermitatea ani la rând.",
    },
    image: "/media/renders/riva/04.jpg",
    alt: {
      ru: "Основание кровати Crispol с фанерными ламелями и металлическим каркасом",
      ro: "Somiera patului Crispol cu lamele din placaj stratificat și cadru metalic",
    },
  },
  {
    index: "02",
    spec: {
      ru: "Еврокнижка · Подъёмник 1200N",
      ro: "Eurocarte · Pistoane 1200N",
    },
    title: {
      ru: "Надёжные механизмы: «Еврокнижка» и подъёмник кроватей",
      ro: "Mecanisme fiabile: «Eurocarte» și ridicare paturi",
    },
    summary: {
      ru: "Простая ежедневная раскладка диванов и лёгкий подъём матраса с доступом к коробу.",
      ro: "Extindere simplă zilnică pentru canapele și ridicare ușoară a saltelei spre ladă.",
    },
    detail: {
      ru: "Основной механизм наших диванов: проверенная «Еврокнижка» в разных модификациях (выкатная и шаговый пантограф), а также «Дельфин», «Книжка» и «Клик-Кляк». На кровати с коробом ставим усиленный газлифт 1200N.",
      ro: "Mecanismul de bază al canapelelor noastre este «Eurocarte» în mai multe variante (extensibil și pantograf pas cu pas), alături de «Delfin», «Carte» și «Clic-Clac». Paturile cu ladă sunt echipate cu pistoane pe gaz 1200N.",
    },
    image: "/media/renders/alba/04.jpg",
    alt: {
      ru: "Подъёмный механизм кровати Alba с газлифтом 1200N и бельевым коробом",
      ro: "Mecanism de ridicare pe gaz 1200N și ladă de depozitare la patul Alba",
    },
  },
  {
    index: "03",
    spec: {
      ru: "Велюр · Букле · Рогожка · Waterproof +200 MDL/м²",
      ro: "Velur · Bucle · Rogojină · Waterproof +200 MDL/m²",
    },
    title: {
      ru: "Ткани под любые задачи: от велюра до Waterproof",
      ro: "Stofe pentru orice necesitate: de la velur la Waterproof",
    },
    summary: {
      ru: "Шьём в велюре, букле, рогожке, плотном Антикогте и водоотталкивающих тканях.",
      ro: "Tapițăm în velur, bucle, rogojină, Anti-gheare și stofe impermeabile.",
    },
    detail: {
      ru: "Для домов с детьми и животными есть плотный Антикоготь без свободных петель и усиленные водоотталкивающие ткани Waterproof (+200 MDL/м²). Перед заказом отправляем фото и видео выбранного оттенка при дневном свете.",
      ro: "Pentru case cu copii și animale oferim stofă densă Anti-gheare fără bucle libere și stofe impermeabile întărite Waterproof (+200 MDL/m²). Înainte de producție trimitem poze și video la lumină naturală.",
    },
    image: "/media/renders/vesta/04.jpg",
    video: "/media/clips/kitten-anticlaw.mp4",
    poster: "/media/clips/kitten-anticlaw-poster.jpg",
    alt: {
      ru: "Котёнок на диване Vesta в плотной ткани Антикоготь",
      ro: "Pisoi pe canapeaua Vesta cu stofă densă Anti-gheare",
    },
  },
  {
    index: "04",
    spec: {
      ru: "Любой размер кровати · Срок 1-2 недели",
      ro: "Orice dimensiune pat · Termen 1-2 săptămâni",
    },
    title: {
      ru: "Любой размер кровати и честные сроки 1-2 недели",
      ro: "Orice dimensiune de pat și termen corect 1-2 săptămâni",
    },
    summary: {
      ru: "Сделаем кровать под ваш матрас с любой спинкой из каталога без долгого ожидания.",
      ro: "Executăm patul după salteaua dvs. cu orice tăblie din catalog, fără așteptare lungă.",
    },
    detail: {
      ru: "Изготавливаем односпальные кровати, 140×200, 160×200, 180×200 и 200×200 см. Часть моделей держим готовыми в наличии, а под заказ шьём за 1-2 недели (редкие сложные заказы до 3 недель, предупреждаем сразу).",
      ro: "Producem paturi single, 140×200, 160×200, 180×200 și 200×200 cm. O parte din modele sunt pe stoc, iar la comandă le realizăm în 1-2 săptămâni (comenzile complexe rare până la 3 săptămâni, anunțăm din timp).",
    },
    image: "/media/renders/siena/01.jpg",
    alt: {
      ru: "Кровать Siena с мягким изголовьем под нужный размер матраса",
      ro: "Patul Siena cu tăblie moale executat pentru dimensiunea dorită a saltelei",
    },
  },
  {
    index: "05",
    spec: {
      ru: "Бельцы, ул. Пушкина 98 · С 1990 года",
      ro: "Bălți, str. Pușkin 98 · Din 1990",
    },
    title: {
      ru: "Производство в Бельцах без аренды дорогих салонов",
      ro: "Producție la Bălți fără chirii de saloane scumpe",
    },
    summary: {
      ru: "Полный цикл у нас в цеху и своя доставка каждую неделю по всей Молдове.",
      ro: "Ciclu complet în atelierul nostru și livrare săptămânală proprie în toată Moldova.",
    },
    detail: {
      ru: "Делаем мебель с 1990 года (официальная регистрация CRISPOL SRL в 1997 году, более 42 000 изделий). Распил, сборка каркаса, пошив чехлов, обивка и доставка в одном месте. Официальная гарантия 1,5 года (18 месяцев).",
      ro: "Producem mobilier din 1990 (înregistrare oficială CRISPOL SRL în 1997, peste 42 000 de piese realizate). Debitare, asamblare, croitorie, tapițare și transport propriu. Garanție oficială 1,5 ani (18 luni).",
    },
    image: "/media/renders/trio/01.jpg",
    alt: {
      ru: "Диван Trio производства Crispol в Бельцах",
      ro: "Canapeaua Trio produsă de Crispol la Bălți",
    },
  },
];

export interface MechanismDetail {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  spec: LocalizedText;
  summary: LocalizedText;
  bestFor: LocalizedText;
  durability: LocalizedText;
  comfort: LocalizedText;
  idealFor: LocalizedText;
}

export const MECHANISMS_DETAIL: MechanismDetail[] = [
  {
    id: "eurobook",
    name: { ru: "Еврокнижка", ro: "Eurocarte" },
    category: { ru: "Диваны для ежедневного сна", ro: "Canapele pentru somn zilnic" },
    spec: { ru: "Основной механизм", ro: "Mecanism principal" },
    summary: {
      ru: "Сиденье выдвигается вперёд, а спинка опускается на его место, образуя ровную поверхность без стыков и перепадов.",
      ro: "Șezutul glisează înainte, iar spătarul coboară în locul lui, formând o suprafață dreaptă fără denivelări.",
    },
    bestFor: {
      ru: "Ежедневный сон в гостиной",
      ro: "Somn zilnic în living",
    },
    durability: {
      ru: "Без сложных узлов, годы работы",
      ro: "Fără piese fragile, ani de uz",
    },
    comfort: {
      ru: "Ровный стык + вместительный короб",
      ro: "Suprafață dreaptă + ladă mare",
    },
    idealFor: {
      ru: "Ежедневный сон, простая конструкция и большой короб для белья",
      ro: "Somn zilnic, construcție simplă și ladă mare pentru lenjerie",
    },
  },
  {
    id: "pantograph",
    name: { ru: "Шаговая Еврокнижка (Пантограф)", ro: "Eurocarte pas cu pas (Pantograf)" },
    category: { ru: "Прямые диваны", ro: "Canapele drepte" },
    spec: { ru: "Не трёт пол", ro: "Protejează podeaua" },
    summary: {
      ru: "Механизм мягко приподнимает сиденье по дуге и ставит вперёд, не касаясь паркета или высокого ворса ковра.",
      ro: "Mecanismul ridică ușor șezutul în aer și îl așază înainte fără să atingă parchetul sau covorul.",
    },
    bestFor: {
      ru: "Комнаты с паркетом и коврами",
      ro: "Camere cu parchet și covoare",
    },
    durability: {
      ru: "Усиленный шаговый ход",
      ro: "Mecanism pas cu pas întărit",
    },
    comfort: {
      ru: "Не царапает пол при раскладке",
      ro: "Nu zgârie podeaua la extindere",
    },
    idealFor: {
      ru: "Паркет, ламинат, ковры и ежедневное раскладывание",
      ro: "Parchet, laminat, covoare și utilizare zilnică",
    },
  },
  {
    id: "dolphin",
    name: { ru: "Дельфин", ro: "Delfin" },
    category: { ru: "Угловые диваны", ro: "Colțare" },
    spec: { ru: "Выкатной блок", ro: "Modul extensibil" },
    summary: {
      ru: "Скрытая секция выкатывается из-под сиденья и поднимается в один уровень с основным местом за тканевую петлю.",
      ro: "Secțiunea ascunsă rulează de sub șezut și se ridică la același nivel dintr-o singură mișcare.",
    },
    bestFor: {
      ru: "Угловые диваны для семьи",
      ro: "Colțare pentru toată familia",
    },
    durability: {
      ru: "Выкатной блок на направляющих",
      ro: "Modul extensibil pe ghidaje",
    },
    comfort: {
      ru: "Раскладка за одну петлю",
      ro: "Extindere dintr-o mișcare",
    },
    idealFor: {
      ru: "Угловые диваны с оттоманкой и дополнительным ящиком",
      ro: "Colțare cu otomană și ladă separată de depozitare",
    },
  },
  {
    id: "book-click-clack",
    name: { ru: "Книжка и Клик-Кляк", ro: "Carte și Clic-Clac" },
    category: { ru: "Компактные диваны", ro: "Canapele compacte" },
    spec: { ru: "Стальной каркас", ro: "Cadru metalic" },
    summary: {
      ru: "Надёжные механизмы на прочной металлической раме с пружиной-змейкой: быстро раскладываются и экономят место в небольшой комнате.",
      ro: "Mecanisme compacte pe cadru metalic rezistent cu arc sinusoidal: se extind rapid și economisesc spațiu.",
    },
    bestFor: {
      ru: "Студии, детские, небольшие комнаты",
      ro: "Garsoniere, camere mici, birouri",
    },
    durability: {
      ru: "Стальная рама + пружина-змейка",
      ro: "Cadru din oțel + arc sinusoidal",
    },
    comfort: {
      ru: "Минимум места, быстрый режим сна",
      ro: "Economie de spațiu, pliere rapidă",
    },
    idealFor: {
      ru: "Небольшие комнаты, студии, кухни, детские и гостевые",
      ro: "Camere mici, garsoniere, bucătării, camere de tineret",
    },
  },
  {
    id: "gaslift",
    name: { ru: "Газлифт 1200N + фанерные ламели", ro: "Pistoane pe gaz 1200N + lamele stratificate" },
    category: { ru: "Кровати с подъёмным механизмом", ro: "Paturi cu sistem de ridicare" },
    spec: { ru: "Усилие 1200 Ньютон", ro: "Forță 1200 Newton" },
    summary: {
      ru: "Два газовых амортизатора легко поднимают металлическую раму с упругими фанерными ламелями и матрасом, открывая короб под всей кроватью.",
      ro: "Două amortizoare pneumatice ridică ușor rama metalică cu lamele elastice din placaj stratificat și salteaua, oferind acces complet la ladă.",
    },
    bestFor: {
      ru: "Кровати 140×200 - 200×200 см",
      ro: "Paturi 140×200 - 200×200 cm",
    },
    durability: {
      ru: "2 газлифта 1200N + металл-рама",
      ro: "2 pistoane 1200N + cadru metalic",
    },
    comfort: {
      ru: "Лёгкий подъём, короб под всей кроватью",
      ro: "Ridicare ușoară, ladă sub tot patul",
    },
    idealFor: {
      ru: "Удобное хранение сезонных вещей, одеял и подушек в спальне",
      ro: "Depozitare practică a pilotelor și lucrurilor de sezon în dormitor",
    },
  },
];
