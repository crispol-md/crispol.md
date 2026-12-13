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
      ru: "Есть ли модель в наличии прямо сейчас, и сколько ждать под заказ?",
      ro: "Este modelul în stoc acum și cât durează executarea la comandă?",
    },
    answer: {
      ru: "Часть моделей и ходовых цветов есть готовыми на складе: привезём в ближайший рейс. Если нужной модели или оттенка нет в наличии, изготовим под заказ за 1-2 недели на нашем производстве в Бельцах. Редкие сложные заказы занимают до 3 недель, о чём всегда предупреждаем заранее до оформления.",
      ro: "O parte din modele și culorile populare sunt gata pe stoc și le livrăm cu următoarea cursă. Dacă modelul sau nuanța dorită nu este în stoc, o producem la comandă în 1-2 săptămâni la atelierul nostru din Bălți. Comenzile rare și complexe durează până la 3 săptămâni, despre care anunțăm întotdeauna din timp.",
    },
  },
  {
    id: "fabrics-daylight",
    question: {
      ru: "Какие цвета и ткани доступны, как выбрать оттенок из Кишинёва?",
      ro: "Ce culori și stofe sunt disponibile și cum aleg nuanța din Chișinău?",
    },
    answer: {
      ru: "Работаем с любыми мебельными тканями: велюр, букле, рогожка, Антикоготь и усиленные водоотталкивающие ткани (Waterproof, +200 MDL/м²). Если вы находитесь в Кишинёве или другом городе, отправляем живые фото и видео нужных образцов при дневном свете в Telegram, WhatsApp или Viber, чтобы цвет не отличался на экране.",
      ro: "Lucrăm cu orice tip de stofă de mobilier: velur, bucle, rogojină, Anti-gheare și stofe impermeabile întărite (Waterproof, +200 MDL/m²). Dacă sunteți în Chișinău sau în alt oraș, vă trimitem poze și video reale ale mostrelor la lumină naturală pe Telegram, WhatsApp sau Viber.",
    },
  },
  {
    id: "bed-sizes",
    question: {
      ru: "Какие есть размеры кроватей?",
      ro: "Ce dimensiuni de paturi sunt disponibile?",
    },
    answer: {
      ru: "Сделаем любой размер под ваш матрас: односпальную (90×200, 105×200 см), 140×200, 160×200, 180×200 или 200×200 см с любой понравившейся спинкой из нашего каталога. В карточке каждой кровати отдельно указаны размер спального места (под матрас) и внешние габариты каркаса, чтобы кровать точно встала в спальню.",
      ro: "Executăm orice dimensiune pentru salteaua dvs.: single (90×200, 105×200 cm), 140×200, 160×200, 180×200 sau 200×200 cm cu orice tăblie din catalogul nostru. În fișa fiecărui pat sunt indicate separat dimensiunea spațiului de dormit și dimensiunile exterioare ale cadrului.",
    },
  },
  {
    id: "delivery-services",
    question: {
      ru: "Сколько стоит доставка, подъём на этаж и сборка?",
      ro: "Cât costă livrarea, urcarea la etaj și montajul?",
    },
    answer: {
      ru: "В Кишинёв машина едет каждую неделю (в четверг или пятницу), заранее даём прямой контакт водителя; также есть точка выдачи и хранения в Кишинёве на Calea Orheiului. Доставка по Бельцам и Кишинёву бесплатная до подъезда. В другие города Молдовы доставка стоит 9 MDL/км в одну сторону (18 MDL/км туда и обратно от Бельц). Подъём в квартиру: 50 MDL за этаж (с лифтом или без). Сборка на месте: диван 200 MDL, кровать без механизма 200 MDL, кровать с подъёмным механизмом 300 MDL.",
      ro: "Spre Chișinău mașina pleacă săptămânal (joi sau vineri), oferim din timp contactul șoferului; există și punct de ridicare și depozitare în Chișinău pe Calea Orheiului. Livrarea în Bălți și Chișinău este gratuită până la scară. În alte orașe din Moldova costă 9 MDL/km într-un sens (18 MDL/km tur-retur din Bălți). Urcarea în apartament: 50 MDL pe etaj (cu sau fără lift). Montajul la domiciliu: canapea 200 MDL, pat fără mecanism 200 MDL, pat cu mecanism de ridicare 300 MDL.",
    },
  },
  {
    id: "prepayment",
    question: {
      ru: "Нужна ли предоплата?",
      ro: "Este necesar avans?",
    },
    answer: {
      ru: "Модели, которые есть готовыми в наличии, оплачиваются полностью при получении после осмотра. Изготовление под заказ (в выбранном цвете, ткани или размере) оформляется с предоплатой 20%, а оставшиеся 80% вы оплачиваете при получении после осмотра мебели.",
      ro: "Modelele aflate gata în stoc se achită integral la livrare, după verificare. Executarea la comandă (în culoarea, stofa sau dimensiunea aleasă) se face cu un avans de 20%, iar restul de 80% se achită la livrare după verificarea mobilierului.",
    },
  },
  {
    id: "direct-pricing",
    question: {
      ru: "Почему цены ниже, чем в мебельных салонах Кишинёва?",
      ro: "De ce prețurile sunt mai mici decât în saloanele din Chișinău?",
    },
    answer: {
      ru: "У нас полный цикл производства в Бельцах: распил, сборка каркаса, пошив чехлов, обивка и своя доставка. Мы не платим за аренду дорогих выставочных залов в торговых центрах Кишинёва и работаем напрямую без посредников, поэтому вы платите честную цену производителя.",
      ro: "Avem ciclu complet de producție la Bălți: debitare, asamblare carcasă, croitorie, tapițare și transport propriu. Nu plătim chirii mari pentru showroomuri în centrele comerciale din Chișinău și vindem direct fără intermediari.",
    },
  },
  {
    id: "warranty-company",
    question: {
      ru: "Какая гарантия и кто производитель?",
      ro: "Ce garanție oferiți și cine este producătorul?",
    },
    answer: {
      ru: "Официальная гарантия 1,5 года (18 месяцев) на конструкцию и механизмы при бережной эксплуатации. Производитель: CRISPOL SRL, IDNO 1003602009025. Делаем мебель с 1990 года (официальная регистрация компании в 1997 году). Адрес производства и салона: г. Бельцы, ул. Пушкина 98 (телефон +373 78 128 316).",
      ro: "Oferim garanție oficială de 1,5 ani (18 luni) pentru structură și mecanisme la exploatare atentă. Producător: CRISPOL SRL, IDNO 1003602009025. Producem mobilier din 1990 (înregistrare oficială în 1997). Adresa atelierului și salonului: Bălți, str. Pușkin 98 (telefon +373 78 128 316).",
    },
  },
];
