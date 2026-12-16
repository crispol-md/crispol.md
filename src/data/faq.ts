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
    id: "availability-lead-time",
    question: {
      ru: "Когда я смогу получить мебель?",
      ro: "Când pot primi mobila?",
    },
    answer: {
      ru: "Готовую модель привезём ближайшим рейсом. Если на складе нет нужного размера или оттенка, изготовим в Бельцах за 1–2 недели. Сложный заказ может занять до 3 недель. Срок уточним заранее.",
      ro: "Dacă modelul este în stoc, îl livrăm la următoarea cursă. Pentru altă dimensiune sau nuanță avem nevoie de 1–2 săptămâni. Lucrările complexe pot dura până la 3 săptămâni. Confirmăm termenul din timp.",
    },
  },
  {
    id: "fabrics-daylight",
    question: {
      ru: "Как выбрать обивку из другого города?",
      ro: "Cum aleg stofa de la distanță?",
    },
    answer: {
      ru: "Выберите фактуру и оттенок. Пришлём фото или видео образца при дневном свете в WhatsApp, Telegram или Viber. На экране цвет может отличаться. Велюр, рогожка и букле входят в базовую цену. Доплату за Антикоготь уточним отдельно, за Waterproof — 200 MDL/м² по расходу ткани.",
      ro: "Alege textura și nuanța. Îți trimitem imagini cu mostra la lumină naturală pe WhatsApp, Telegram sau Viber. Culoarea de pe ecran poate diferi. Velurul, rogojina și materialul buclat sunt incluse în prețul de bază. Calculăm separat diferența pentru Anti-gheare, iar pentru Waterproof se adaugă 200 MDL/m² în funcție de consum.",
    },
  },
  {
    id: "bed-sizes",
    question: {
      ru: "Можно заказать кровать под свой матрас?",
      ro: "Puteți face un pat pe măsura saltelei mele?",
    },
    answer: {
      ru: "Да. Укажите ширину и длину матраса и выберите изголовье. Делаем кровати 90, 105, 140, 160, 180 и 200 см в ширину при длине 200 см, а также по вашим размерам. До заказа сверьте и внешние габариты каркаса.",
      ro: "Da. Alege tăblia și spune-ne lățimea și lungimea saltelei. Lucrăm cu lățimi de 90, 105, 140, 160, 180 și 200 cm la lungimea de 200 cm, dar și cu alte dimensiuni la cerere. Verifică și dimensiunile exterioare ale cadrului.",
    },
  },
  {
    id: "delivery-services",
    question: {
      ru: "Сколько стоит доставка, подъём на этаж и сборка?",
      ro: "Cât costă livrarea, urcarea la etaj și montajul?",
    },
    answer: {
      ru: "В Бельцах и Кишинёве доставляем бесплатно до подъезда. Другие маршруты из Бельц — 9 MDL/км в одну сторону (18 MDL/км туда и обратно от Бельц). Стоимость маршрута уточним до заказа. Подъём с лифтом и без — 50 MDL за этаж. Сборка дивана или кровати без подъёмника — 200 MDL, с подъёмником — 300 MDL.",
      ro: "În Bălți și Chișinău livrăm gratuit până la scară. Pentru alte localități, tariful din Bălți este de 9 MDL/km într-un sens (18 MDL/km tur-retur din Bălți). Confirmăm suma înainte de comandă. Urcarea costă 50 MDL pe etaj, cu sau fără lift. Montajul costă 200 MDL pentru canapele și paturi fără mecanism de ridicare sau 300 MDL pentru paturi cu mecanism de ridicare.",
    },
  },
  {
    id: "prepayment",
    question: {
      ru: "Нужна ли предоплата?",
      ro: "Este necesar avans?",
    },
    answer: {
      ru: "За готовую мебель платите при получении после осмотра. Для изготовления под заказ нужен аванс 20%. Оставшиеся 80% оплачиваете после осмотра при получении.",
      ro: "Pentru mobilierul din stoc plătești la primire, după verificare. Pentru producția la comandă achiți un avans de 20% și restul de 80% după ce verifici mobila la livrare.",
    },
  },
  {
    id: "direct-pricing",
    question: {
      ru: "Что можно согласовать напрямую с мастерской?",
      ro: "Ce pot discuta direct cu atelierul?",
    },
    answer: {
      ru: "В Бельцах мы раскраиваем плиты, собираем каркас, шьём чехлы и обиваем мебель. С нами можно обсудить размер кровати, сравнить образцы тканей и заранее узнать стоимость выбранной комплектации.",
      ro: "La Bălți debităm panourile, asamblăm cadrul, coasem husele și tapițăm mobilierul. Poți discuta cu noi despre dimensiunile patului, compara mostrele și afla prețul configurației alese.",
    },
  },
  {
    id: "warranty-company",
    question: {
      ru: "На что действует гарантия?",
      ro: "Ce acoperă garanția?",
    },
    answer: {
      ru: "Гарантия на конструкцию и механизмы — 18 месяцев при бережной эксплуатации. Производитель CRISPOL SRL, IDNO 1003602009025. Делаем мебель с 1990 года, компания зарегистрирована в 1997 году. Бельцы, ул. Пушкина 98, +373 78 128 316.",
      ro: "Garanția acoperă structura și mecanismele timp de 18 luni, în condiții de utilizare atentă. Producătorul este CRISPOL SRL, IDNO 1003602009025. Facem mobilă din 1990, iar compania a fost înregistrată în 1997. Bălți, str. Pușkin 98, +373 78 128 316.",
    },
  },
];
