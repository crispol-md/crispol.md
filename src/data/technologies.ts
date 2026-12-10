import type { LocalizedText } from "@/types/catalog";

export interface TechnologyStep {
  index: string;
  spec: string;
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
    spec: "100 000+ Martindale · Easy Clean",
    title: {
      ru: "Защита Антикоготь и гидрофобный барьер",
      ro: "Protecție Anti-gheare și barieră hidrofobă",
    },
    summary: {
      ru: "Обивка, которая спокойно выдерживает активную жизнь с детьми и питомцами.",
      ro: "Tapițerie gândită pentru viața reală alături de copii și animale de companie.",
    },
    detail: {
      ru: "Микроволокно без свободных петель не боится когтей и не образует затяжек, а водоотталкивающая пропитка удерживает кофе или сок на поверхности — достаточно промокнуть салфеткой.",
      ro: "Microfibra fără bucle libere împiedică agățarea ghearelor, iar tratamentul hidrofob menține lichidele la suprafață astfel încât să poată fi șterse imediat cu un șervețel.",
    },
    image: "/media/renders/vesta/04.jpg",
    video: "/media/clips/kitten-anticlaw.mp4",
    poster: "/media/clips/kitten-anticlaw-poster.jpg",
    alt: {
      ru: "Ткань Антикоготь на диване Vesta в гостиной",
      ro: "Stofă Anti-gheare pe canapeaua Vesta în living",
    },
  },
  {
    index: "02",
    spec: "Газлифт 1200N · Пантограф",
    title: {
      ru: "Бесшумные механизмы трансформации",
      ro: "Mecanisme silențioase de transformare",
    },
    summary: {
      ru: "Плавное раскладывание дивана и лёгкий подъём ортопедической рамы одной рукой.",
      ro: "Extindere lină a canapelei și ridicare ușoară a somierei cu o singură mână.",
    },
    detail: {
      ru: "На диванах используются надёжные системы Еврокнижка, шаговый Пантограф и Дельфин с прорезиненными роликами для защиты пола, а кровати комплектуются пневматикой 1200N.",
      ro: "Canapelele folosesc sisteme testate Eurocarte, Pantograf pas cu pas și Delfin cu role cauciucate ce protejează podeaua, iar paturile sunt dotate cu pistoane pneumatice 1200N.",
    },
    image: "/media/renders/alba/04.jpg",
    alt: {
      ru: "Подъёмный механизм с газлифтом в кровати Alba",
      ro: "Mecanism de ridicare pe gaz la patul Alba",
    },
  },
  {
    index: "03",
    spec: "ЛДСП высокой плотности · Металл",
    title: {
      ru: "Усиленный каркас и скрытое хранение",
      ro: "Carcasă întărită și depozitare inteligentă",
    },
    summary: {
      ru: "Полноценная система хранения внутри мебели без скрипа и деформаций годами.",
      ro: "Spațiu amplu de depozitare integrat discret, fără scârțâit sau deformări în timp.",
    },
    detail: {
      ru: "Ламинированные короба выдерживают вес сезонных вещей, одеял и подушек, а жёсткий силовой каркас из плотного мебельного ЛДСП и стали держит геометрию при ежедневной нагрузке.",
      ro: "Lăzile laminate susțin cu ușurință pilotele și lucrurile de sezon, iar structura de rezistență din PAL de densitate înaltă și oțel păstrează geometria perfect stabilă.",
    },
    image: "/media/renders/riva/06.jpg",
    video: "/media/clips/kids-jumping.mp4",
    poster: "/media/clips/kids-jumping-poster.jpg",
    alt: {
      ru: "Прочный каркас кровати Riva выдерживает активные игры детей",
      ro: "Structura solidă a patului Riva rezistă jocului activ al copiilor",
    },
  },
  {
    index: "04",
    spec: "Шаг ±5 см · 50+ оттенков",
    title: {
      ru: "Адаптация пропорций под вашу комнату",
      ro: "Proporții adaptate exact camerei tale",
    },
    summary: {
      ru: "Подстраиваем длину, глубину, спальное место и высоту изголовья под планировку дома.",
      ro: "Ajustăm lungimea, adâncimea, suprafața de dormit și înălțimea tăbliei după planul casei.",
    },
    detail: {
      ru: "Не нужно подгонять интерьер под типовые рамки: собираем кровати под матрасы 140×200, 160×200, 180×200, 200×200 см и корректируем габариты диванов с точностью до нескольких сантиметров.",
      ro: "Nu trebuie să înghesui camera în formate standard: producem paturi pentru saltele 140×200, 160×200, 180×200, 200×200 cm și adaptăm gabaritul canapelelor la centimetru.",
    },
    image: "/media/renders/plana/05.jpg",
    imagePosition: "object-[58%_center]",
    alt: {
      ru: "Семья в солнечной спальне с кроватью Plana по индивидуальным размерам",
      ro: "Familie într-un dormitor luminos cu patul Plana adaptat camerei",
    },
  },
  {
    index: "05",
    spec: "С 1997 года · Made in Moldova",
    title: {
      ru: "Собрано в Молдове — контроль каждой строчки",
      ro: "Asamblat în Moldova — control al fiecărei cusături",
    },
    summary: {
      ru: "Локальная сборка, быстрая доставка и оплата только после осмотра у вас дома.",
      ro: "Producție locală atentă, livrare rapidă și achitare doar după verificare acasă.",
    },
    detail: {
      ru: "Каждая модель собирается мастерами Crispol в Бельцах с 1997 года, проходит проверку швов, механизмов и плотности наполнителя, а оплачивается при получении в Кишинёве и любом районе страны.",
      ro: "Fiecare model este asamblat de echipa Crispol la Bălți din 1997, verificat la cusături și mecanisme și achitat la primire în Chișinău și în orice localitate din țară.",
    },
    image: "/media/renders/nova/04.jpg",
    video: "/media/clips/dad-son-lego.mp4",
    poster: "/media/clips/dad-son-lego-poster.jpg",
    alt: {
      ru: "Семейный вечер на диване Nova, созданном в Молдове",
      ro: "Seară în familie pe canapeaua Nova produsă în Moldova",
    },
  },
];

export interface MechanismDetail {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  spec: string;
  summary: LocalizedText;
  idealFor: LocalizedText;
}

export const MECHANISMS_DETAIL: MechanismDetail[] = [
  {
    id: "eurobook",
    name: { ru: "Еврокнижка", ro: "Eurocarte" },
    category: { ru: "Диваны для ежедневного сна", ro: "Canapele pentru somn zilnic" },
    spec: "Выкатной / Шаговый ход",
    summary: {
      ru: "Сиденье выдвигается вперёд на прорезиненных роликах, а спинка плавно опускается в освободившуюся нишу, образуя ровную поверхность без перепадов.",
      ro: "Șezutul glisează înainte pe role cauciucate, iar spătarul coboară lin, formând o suprafață dreaptă fără denivelări.",
    },
    idealFor: {
      ru: "Ежедневный сон, компактные гостиные и наличие короба",
      ro: "Somn zilnic, livinguri compacte și ladă spațioasă",
    },
  },
  {
    id: "pantograph",
    name: { ru: "Шаговый Пантограф («Тик-Так»)", ro: "Pantograf pas cu pas («Tic-Tac»)" },
    category: { ru: "Премиальные прямые диваны", ro: "Canapele drepte premium" },
    spec: "0% трения о пол",
    summary: {
      ru: "Механизм мягко приподнимает сиденье по дуге и «шагает» вперёд, не касаясь паркета или высокого ворса ковра.",
      ro: "Mecanismul ridică ușor șezutul în aer și îl așază înainte fără să atingă parchetul sau covorul.",
    },
    idealFor: {
      ru: "Натуральный паркет, ковры и частая трансформация",
      ro: "Parchet natural, covoare și utilizare frecventă",
    },
  },
  {
    id: "dolphin",
    name: { ru: "Дельфин", ro: "Delfin" },
    category: { ru: "Угловые диваны", ro: "Colțare" },
    spec: "Скрытый выкатной блок",
    summary: {
      ru: "Дополнительная секция выкатывается из-под сиденья и поднимается на уровень основного матраса одним плавным движением за петлю.",
      ro: "Secțiunea ascunsă rulează de sub șezut și se ridică la același nivel dintr-o singură mișcare.",
    },
    idealFor: {
      ru: "Просторные угловые решения с глубокой оттоманкой",
      ro: "Colțare generoase cu otomană și ladă pe gaz",
    },
  },
  {
    id: "click-clack",
    name: { ru: "Клик-Кляк", ro: "Clic-Clac" },
    category: { ru: "Компактные диваны-кровати", ro: "Canapele compacte" },
    spec: "3 положения фиксации",
    summary: {
      ru: "Лёгкий стальной механизм с фиксацией спинки под тремя углами: для работы и общения, расслабленного отдыха «релакс» и полноценного сна.",
      ro: "Mecanism ușor din oțel cu blocare în 3 poziții: șezut clasic, relaxare semi-înclinată și poziție de dormit.",
    },
    idealFor: {
      ru: "Студии, молодёжные комнаты, кабинеты",
      ro: "Garsoniere, camere de tineret, birouri",
    },
  },
  {
    id: "gaslift",
    name: { ru: "Газлифт 1200N + ортопедическая рама", ro: "Pistoane pe gaz 1200N + somieră" },
    category: { ru: "Кровати с подъёмным механизмом", ro: "Paturi cu sistem de ridicare" },
    spec: "Усилие 1200 Ньютон",
    summary: {
      ru: "Два пневматических амортизатора компенсируют вес цельнометаллической рамы с буковыми ламелями и матрасом, открывая короб под всей площадью кровати.",
      ro: "Două amortizoare pneumatice preiau greutatea ramei metalice cu lamele din fag și a saltelei, oferind acces complet la lada de sub pat.",
    },
    idealFor: {
      ru: "Максимум порядка и хранения в спальне",
      ro: "Organizare completă și spațiu generos în dormitor",
    },
  },
];
