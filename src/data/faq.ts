export interface FaqItem {
  id: string;
  question: {
    ru: string;
    ro: string;
  };
  answer: {
    ru: string;
    ro: string;
  };
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "delivery",
    question: {
      ru: "Сколько стоит доставка в Кишинёв и Бельцы?",
      ro: "Cât costă livrarea în Chișinău și Bălți?",
    },
    answer: {
      ru: "Доставка с нашей фабрики в Бельцах в Кишинёв и по Бельцам — бесплатная. Также доставляем мебель собственным транспортом по всей территории Молдовы (стоимость доставки в другие районы заранее уточняет менеджер при оформлении заказа).",
      ro: "Livrarea de la fabrica noastră din Bălți către Chișinău și în municipiul Bălți este gratuită. De asemenea, livrăm cu transport propriu în toată Moldova (pentru alte raioane, costul exact este comunicat transparent de manager la confirmarea comenzii).",
    },
  },
  {
    id: "payment",
    question: {
      ru: "Как происходит оплата? Нужна ли предоплата?",
      ro: "Cum se face achitarea? Este necesar avans?",
    },
    answer: {
      ru: "На стандартные модели оплата производится наличными при получении — уже после того, как мебель привезли и вы лично осмотрели качество обивки, швов и работу механизма. Для нестандартных индивидуальных размеров детали оплаты согласовываются индивидуально.",
      ro: "Pentru modelele standard, achitarea se face numerar la livrare — doar după ce mobilierul ajunge la tine și verifici personal cusăturile, stofa și mecanismul. Pentru dimensiuni atipice la comandă, condițiile se stabilesc individual.",
    },
  },
  {
    id: "custom-size",
    question: {
      ru: "Можно ли изменить размеры дивана или кровати под мою комнату?",
      ro: "Se pot adapta dimensiunile canapelei sau patului pentru camera mea?",
    },
    answer: {
      ru: "Да, благодаря собственному производству мы адаптируем длину, глубину, ширину спального места, угол оттоманки или высоту изголовья с шагом от 5 см. Просто укажите нужные габариты при бронировании или напишите в Telegram / WhatsApp.",
      ro: "Da, datorită producției proprii putem adapta lungimea, adâncimea, suprafața de dormit, partea colțarului sau înălțimea tăbliei cu pas de la 5 cm. Menționați dimensiunile dorite la rezervare sau pe Telegram / WhatsApp.",
    },
  },
  {
    id: "fabrics",
    question: {
      ru: "Как выбрать ткань и оттенок вживую?",
      ro: "Cum pot alege stofa și nuanța pe viu?",
    },
    answer: {
      ru: "В базе Crispol 10 базовых оттенков и более 50 вариантов тканей: велюр, букле, рогожка, Антикоготь и ткани с пропиткой Waterproof. Мы отправляем подробные фото и видео образцов при дневном свете или помогаем с подбором живых отрезов в Бельцах и Кишинёве.",
      ro: "În colecția Crispol ai 10 nuanțe de bază și peste 50 de opțiuni de stofe: velur, bucle, rogojină, Anti-gheare și țesături Waterproof. Trimitem fotografii și video la lumină naturală sau oferim asistență pentru mostre reale în Bălți și Chișinău.",
    },
  },
  {
    id: "lead-time",
    question: {
      ru: "Какие сроки изготовления?",
      ro: "Care este termenul de producție?",
    },
    answer: {
      ru: "Средний срок изготовления на фабрике составляет от 7 до 14 рабочих дней в зависимости от выбранной модели и наличия ткани на складе. Многие популярные позиции доступны быстрее — точный срок фиксируем при подтверждении заявки.",
      ro: "Termenul mediu de execuție la fabrică este de 7 până la 14 zile lucrătoare, în funcție de model și disponibilitatea stofei. Multe modele populare pot fi gata mai rapid — confirmăm data exactă la preluarea comenzii.",
    },
  },
  {
    id: "warranty",
    question: {
      ru: "Есть ли гарантия и официальные документы?",
      ro: "Oferiți garanție și acte oficiale?",
    },
    answer: {
      ru: "Да. Мы работаем официально как F.P.C. CRISPOL S.R.L. (IDNO 1003602009025) с 1997 года — почти 30 лет на рынке мебели Молдовы. Предоставляем официальный гарантийный талон и поддержку по любым вопросам после доставки.",
      ro: "Da. Activăm oficial ca F.P.C. CRISPOL S.R.L. (IDNO 1003602009025) din 1997 — aproape 30 de ani pe piața de mobilă din Moldova. Oferim certificat de garanție oficial și suport post-livrare.",
    },
  },
  {
    id: "showroom",
    question: {
      ru: "Можно ли приехать и посмотреть производство и модели вживую?",
      ro: "Pot vizita fabrica sau showroomul să văd modelele pe viu?",
    },
    answer: {
      ru: "Конечно. Наша фабрика и выставочный зал находятся по адресу: г. Бельцы, ул. Пушкина 98А (Пн–Сб, 09:00 – 19:00). Перед визитом позвоните на +373 78 128 316, чтобы мастер подготовил интересующие модели и каталоги тканей.",
      ro: "Desigur. Fabrica și showroomul nostru se află pe adresa: mun. Bălți, str. Pușkin 98A (Lun–Sâm, 09:00 – 19:00). Sunați înainte la +373 78 128 316 pentru a pregăti modelele și mostrele care vă interesează.",
    },
  },
  {
    id: "pets",
    question: {
      ru: "Какие ткани лучше всего подходят, если дома дети или животные?",
      ro: "Ce stofe sunt recomandate dacă avem copii sau animale de companie?",
    },
    answer: {
      ru: "Рекомендуем плотный микровелюр категории Антикоготь (100 000+ циклов по тесту Мартиндейла — без рыхлых петель, когти не цепляются) или ткани с защитой Waterproof: пролитые напитки не впитываются сразу и легко убираются сухой салфеткой.",
      ro: "Recomandăm micro-velurul dens Anti-gheare (peste 100 000 cicluri Martindale — fără bucle în care să se agațe ghearele) sau țesăturile cu tratament Waterproof, unde lichidele rămân la suprafață și se șterg ușor.",
    },
  },
];
