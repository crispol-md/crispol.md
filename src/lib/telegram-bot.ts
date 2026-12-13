import type {
  FabricColorId,
  FabricTextureId,
  Locale,
  OrderPayload,
  Product,
} from "@/types/catalog";
import { BRAND } from "@/data/brand";
import { getCategoryLabel } from "@/data/catalog";
import { FABRIC_COLORS, FABRIC_TEXTURES, getColorById, getTextureById } from "@/data/fabrics";
import { FAQ_ITEMS } from "@/data/faq";
import { formatPriceMdl, generateOrderId, localizePath } from "@/lib/format";
import {
  getLiveCatalogWithNotionOverlay,
  submitOrderToNotion,
} from "@/lib/notion";
import {
  answerCallbackQuery,
  callTelegramApi,
  copyTelegramMessage,
  editTelegramMessageText,
  escapeHtml,
  getTelegramConfig,
  sendStructuredAdminLead,
  sendTelegramMessage,
  sendTelegramPhotoFromPublic,
} from "@/lib/telegram";

const PAGE_SIZE = 6;

export interface TelegramUser {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface TelegramMessage {
  message_id: number;
  from?: TelegramUser;
  chat: {
    id: number;
    type: string;
    first_name?: string;
    username?: string;
  };
  date?: number;
  text?: string;
  caption?: string;
  contact?: {
    phone_number: string;
    first_name?: string;
    user_id?: number;
  };
  reply_to_message?: {
    message_id: number;
    text?: string;
    caption?: string;
  };
  photo?: unknown[];
  voice?: unknown;
  video?: unknown;
  document?: unknown;
  audio?: unknown;
  sticker?: unknown;
}

export interface TelegramCallbackQuery {
  id: string;
  from: TelegramUser;
  message?: TelegramMessage;
  data?: string;
}

export interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
  callback_query?: TelegramCallbackQuery;
}

type BotStep =
  | { type: "idle" }
  | {
      type: "await_phone_booking";
      slug: string;
      textureId: FabricTextureId;
      colorId: FabricColorId;
    }
  | { type: "await_custom_details" }
  | { type: "await_custom_phone"; customDetails: string };

interface BotSession {
  locale: Locale;
  step: BotStep;
}

const sessions = new Map<number, BotSession>();

function getSession(chatId: number, tgLang?: string): BotSession {
  const existing = sessions.get(chatId);
  if (existing) return existing;
  const initialLocale: Locale = tgLang?.toLowerCase().startsWith("ro") ? "ro" : "ru";
  const fresh: BotSession = { locale: initialLocale, step: { type: "idle" } };
  sessions.set(chatId, fresh);
  return fresh;
}

function formatClientName(user?: TelegramUser): string {
  const full = [user?.first_name, user?.last_name].filter(Boolean).join(" ").trim();
  return full || user?.username || "Клиент Telegram";
}

function buildMainMenuMarkup(locale: Locale) {
  const isRo = locale === "ro";
  return {
    inline_keyboard: [
      [
        {
          text: isRo ? "🛋 Canapele (14)" : "🛋 Диваны (14)",
          callback_data: "m:cat:sofas:0",
        },
        {
          text: isRo ? "🛏 Paturi (17)" : "🛏 Кровати (17)",
          callback_data: "m:cat:beds:0",
        },
      ],
      [
        {
          text: isRo ? "✨ Populare" : "✨ Популярные",
          callback_data: "m:cat:top:0",
        },
        {
          text: isRo ? "🎨 Stofe și culori" : "🎨 Ткани и цвета",
          callback_data: "m:fab",
        },
      ],
      [
        {
          text: isRo ? "📏 Dimensiune pat" : "📏 Размер под матрас",
          callback_data: "m:custom",
        },
        {
          text: isRo ? "❓ Întrebări frecvente" : "❓ Частые вопросы",
          callback_data: "m:faq",
        },
      ],
      [
        {
          text: isRo ? "💬 Scrie managerului" : "💬 Написать менеджеру",
          callback_data: "m:support",
        },
        {
          text: isRo ? "🌐 crispol.md" : "🌐 Сайт crispol.md",
          url: `${BRAND.siteUrl}${localizePath("/", locale)}`,
        },
      ],
      [
        {
          text: locale === "ru" ? "🇷🇴 Переключить на Română" : "🇷🇺 Schimbă în Русский",
          callback_data: `lang:${locale === "ru" ? "ro" : "ru"}`,
        },
      ],
    ],
  };
}

function buildMainMenuText(locale: Locale, isAdmin = false): string {
  const isRo = locale === "ro";
  const base = isRo
    ? [
        "<b>Crispol · Producție de mobilier în Moldova din 1990</b>",
        "",
        "Canapele și paturi la preț direct de la atelierul din Bălți în MDL. Livrare gratuită în Bălți și Chișinău.",
        "",
        "Alegeți o categorie mai jos sau scrieți direct orice întrebare. Managerul vă răspunde aici.",
      ]
    : [
        "<b>Crispol · Мебельное производство в Молдове с 1990 года</b>",
        "",
        "Диваны и кровати напрямую с производства в Бельцах по честной цене в MDL. Бесплатная доставка в Бельцы и Кишинёв.",
        "",
        "Выберите раздел ниже или напишите любой вопрос в чат. Менеджер ответит прямо здесь.",
      ];

  if (isAdmin) {
    base.push(
      "",
      "🔧 <i>Режим владельца:</i> используйте /stats (сводка CRM) или /sync (обновить цены из Notion). Отвечайте (Reply) на заявки с <code>#uid:...</code>, чтобы написать клиенту напрямую."
    );
  }

  return base.join("\n");
}

async function sendOrEditMainMenu(
  chatId: number,
  locale: Locale,
  isAdmin: boolean,
  editMessageId?: number
): Promise<void> {
  const text = buildMainMenuText(locale, isAdmin);
  const reply_markup = buildMainMenuMarkup(locale);

  if (editMessageId) {
    const edited = await editTelegramMessageText(chatId, editMessageId, text, { reply_markup });
    if (edited.ok) return;
  }
  await sendTelegramMessage(chatId, text, { reply_markup });
}

function filterProductsByFilterKey(products: Product[], filterKey: string): Product[] {
  if (filterKey === "sofas") return products.filter((p) => p.category === "sofas");
  if (filterKey === "beds") return products.filter((p) => p.category === "beds");
  return products.filter((p) => p.featured);
}

async function showCatalogPage(
  chatId: number,
  locale: Locale,
  filterKey: string,
  page: number,
  editMessageId?: number
): Promise<void> {
  const isRo = locale === "ro";
  const { products, syncedFromNotion } = await getLiveCatalogWithNotionOverlay();
  const list = filterProductsByFilterKey(products, filterKey);
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const safePage = Math.max(0, Math.min(totalPages - 1, page));
  const slice = list.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  const categoryHeading =
    filterKey === "sofas"
      ? isRo
        ? "🛋 Canapele Crispol"
        : "🛋 Диваны Crispol"
      : filterKey === "beds"
      ? isRo
        ? "🛏 Paturi Crispol"
        : "🛏 Кровати Crispol"
      : isRo
      ? "✨ Modele populare Crispol"
      : "✨ Популярные модели Crispol";

  const lines = [
    `<b>${categoryHeading}</b> (${list.length})`,
    isRo
      ? `Pagina ${safePage + 1} din ${totalPages}${syncedFromNotion ? " · Prețuri sincronizate cu CRM" : ""}`
      : `Страница ${safePage + 1} из ${totalPages}${syncedFromNotion ? " · Цены синхронизированы с CRM" : ""}`,
    "",
  ];

  for (const item of slice) {
    const typeEmoji = item.category === "sofas" ? "🛋" : "🛏";
    lines.push(
      `${typeEmoji} <b>${escapeHtml(item.name)}</b>: <code>${escapeHtml(
        formatPriceMdl(item.priceMdl)
      )}</code>\n<i>${escapeHtml(item.dimensions)} · ${escapeHtml(item.mechanism[locale])}</i>`
    );
  }

  lines.push(
    "",
    isRo ? "Apăsați pe un model pentru poze, dimensiuni și rezervare:" : "Нажмите на модель для фото, характеристик и брони:"
  );

  const rows: Array<Array<{ text: string; callback_data: string }>> = [];
  for (let i = 0; i < slice.length; i += 2) {
    const pair = slice.slice(i, i + 2).map((item) => ({
      text: `${item.name} · ${Math.round(item.priceMdl).toLocaleString("ru-RU")} MDL`,
      callback_data: `p:${item.slug}:0`,
    }));
    rows.push(pair);
  }

  const navRow: Array<{ text: string; callback_data: string }> = [];
  if (safePage > 0) {
    navRow.push({
      text: isRo ? "⬅️ Înapoi" : "⬅️ Назад",
      callback_data: `m:cat:${filterKey}:${safePage - 1}`,
    });
  }
  if (safePage + 1 < totalPages) {
    navRow.push({
      text: isRo ? "Înainte ➡️" : "Вперёд ➡️",
      callback_data: `m:cat:${filterKey}:${safePage + 1}`,
    });
  }
  if (navRow.length > 0) rows.push(navRow);

  rows.push([
    {
      text: isRo ? "🏠 Meniu principal" : "🏠 Главное меню",
      callback_data: "m:home",
    },
  ]);

  const text = lines.join("\n");
  const reply_markup = { inline_keyboard: rows };

  if (editMessageId) {
    const edited = await editTelegramMessageText(chatId, editMessageId, text, { reply_markup });
    if (edited.ok) return;
  }
  await sendTelegramMessage(chatId, text, { reply_markup });
}

async function showProductCard(
  chatId: number,
  locale: Locale,
  slug: string,
  photoIdx: number,
  replaceMessageId?: number
): Promise<void> {
  const isRo = locale === "ro";
  const { products } = await getLiveCatalogWithNotionOverlay();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    await sendTelegramMessage(
      chatId,
      isRo ? "Modelul nu a fost găsit." : "Модель не найдена."
    );
    return;
  }

  const totalPhotos = Math.max(1, product.renders.length);
  const safePhotoIdx = ((photoIdx % totalPhotos) + totalPhotos) % totalPhotos;
  const nextPhotoIdx = (safePhotoIdx + 1) % totalPhotos;
  const photoPath = product.renders[safePhotoIdx] ?? "/media/renders/siena/01.jpg";
  const categoryLabel = getCategoryLabel(product.category, locale);

  const dimsLabel =
    product.category === "beds"
      ? isRo
        ? "Dimensiuni exterioare cadru"
        : "Внешние габариты каркаса"
      : isRo
        ? "Dimensiuni generale"
        : "Общие габариты";

  const caption = [
    `<b>${escapeHtml(categoryLabel)} ${escapeHtml(product.name)}</b>`,
    `💰 <code>${escapeHtml(formatPriceMdl(product.priceMdl))}</code>`,
    "",
    `🛏 <b>${isRo ? "Spațiu de dormit" : "Спальное место"}:</b> ${escapeHtml(product.sleepingArea)}`,
    `📐 <b>${dimsLabel}:</b> ${escapeHtml(product.dimensions)}`,
    `⚙️ <b>${isRo ? "Mecanism" : "Механизм"}:</b> ${escapeHtml(product.mechanism[locale])}`,
    `📦 <b>${isRo ? "Ladă de depozitare" : "Бельевой короб"}:</b> ${escapeHtml(product.storageDescription[locale])}`,
    "",
    escapeHtml(product.summary[locale]),
  ].join("\n");

  const webUrl = `${BRAND.siteUrl}${localizePath(`/catalog/${product.slug}`, locale)}`;
  const ytUrl = product.youtubeUrl || `https://www.youtube.com/watch?v=${product.youtubeId}`;

  const inline_keyboard: Array<Array<{ text: string; callback_data?: string; url?: string }>> = [
    [
      {
        text: isRo ? "✅ Rezervă modelul" : "✅ Забронировать модель",
        callback_data: `b:${product.slug}`,
      },
    ],
    [
      ...(totalPhotos > 1
        ? [
            {
              text: isRo
                ? `🖼 Altă fotografie (${safePhotoIdx + 1}/${totalPhotos})`
                : `🖼 Другой ракурс (${safePhotoIdx + 1}/${totalPhotos})`,
              callback_data: `p:${product.slug}:${nextPhotoIdx}`,
            },
          ]
        : []),
      {
        text: isRo ? "🎬 Video YouTube" : "🎬 Видеообзор",
        url: ytUrl,
      },
    ],
    [
      {
        text: isRo ? "🌐 Pe site" : "🌐 Открыть на сайте",
        url: webUrl,
      },
      {
        text: isRo ? "⬅️ Înapoi la catalog" : "⬅️ Назад в каталог",
        callback_data: `m:cat:${product.category}:0`,
      },
    ],
  ];

  if (replaceMessageId) {
    await callTelegramApi("deleteMessage", {
      chat_id: chatId,
      message_id: replaceMessageId,
    });
  }

  await sendTelegramPhotoFromPublic(chatId, photoPath, caption, {
    reply_markup: { inline_keyboard },
  });
}

async function showBookingTextureStep(
  chatId: number,
  locale: Locale,
  slug: string
): Promise<void> {
  const isRo = locale === "ro";
  const { products } = await getLiveCatalogWithNotionOverlay();
  const product = products.find((p) => p.slug === slug);
  if (!product) return;

  const text = [
    `<b>${isRo ? "Pasul 1/3 · Alege textura stofei" : "Шаг 1/3 · Выберите фактуру ткани"}</b>`,
    `${escapeHtml(getCategoryLabel(product.category, locale))} <b>${escapeHtml(
      product.name
    )}</b> · <code>${escapeHtml(formatPriceMdl(product.priceMdl))}</code>`,
  ].join("\n");

  const rows: Array<Array<{ text: string; callback_data: string }>> = [];
  for (let i = 0; i < FABRIC_TEXTURES.length; i += 2) {
    rows.push(
      FABRIC_TEXTURES.slice(i, i + 2).map((tex) => ({
        text: tex.shortName[locale],
        callback_data: `bt:${slug}:${tex.id}`,
      }))
    );
  }
  rows.push([
    {
      text: isRo ? "⬅️ Înapoi la model" : "⬅️ Назад к модели",
      callback_data: `p:${slug}:0`,
    },
  ]);

  await sendTelegramMessage(chatId, text, { reply_markup: { inline_keyboard: rows } });
}

async function showBookingColorStep(
  chatId: number,
  locale: Locale,
  slug: string,
  textureId: FabricTextureId,
  editMessageId?: number
): Promise<void> {
  const isRo = locale === "ro";
  const texture = getTextureById(textureId);

  const text = [
    `<b>${isRo ? "Pasul 2/3 · Alege nuanța" : "Шаг 2/3 · Выберите оттенок"}</b>`,
    `${isRo ? "Textură" : "Фактура"}: <b>${escapeHtml(texture.shortName[locale])}</b>`,
  ].join("\n");

  const rows: Array<Array<{ text: string; callback_data: string }>> = [];
  for (let i = 0; i < FABRIC_COLORS.length; i += 2) {
    rows.push(
      FABRIC_COLORS.slice(i, i + 2).map((col) => ({
        text: col.name[locale],
        callback_data: `bc:${slug}:${textureId}:${col.id}`,
      }))
    );
  }
  rows.push([
    {
      text: isRo ? "⬅️ Schimbă textura" : "⬅️ Изменить фактуру",
      callback_data: `b:${slug}`,
    },
  ]);

  if (editMessageId) {
    const res = await editTelegramMessageText(chatId, editMessageId, text, {
      reply_markup: { inline_keyboard: rows },
    });
    if (res.ok) return;
  }
  await sendTelegramMessage(chatId, text, { reply_markup: { inline_keyboard: rows } });
}

async function promptBookingPhone(
  chatId: number,
  session: BotSession,
  slug: string,
  textureId: FabricTextureId,
  colorId: FabricColorId
): Promise<void> {
  const isRo = session.locale === "ro";
  session.step = { type: "await_phone_booking", slug, textureId, colorId };

  const texture = getTextureById(textureId);
  const color = getColorById(colorId);
  const { products } = await getLiveCatalogWithNotionOverlay();
  const product = products.find((p) => p.slug === slug);

  const text = [
    `<b>${isRo ? "Pasul 3/3 · Număr de contact" : "Шаг 3/3 · Ваш номер телефона"}</b>`,
    product
      ? `${escapeHtml(getCategoryLabel(product.category, session.locale))} <b>${escapeHtml(
          product.name
        )}</b> (${escapeHtml(texture.shortName[session.locale])}, ${escapeHtml(
          color.name[session.locale]
        )})`
      : "",
    "",
    isRo
      ? "Apăsați butonul de mai jos pentru a trimite numărul sau scrieți telefonul (și orașul/dimensiunile dorite, ex: <code>+373 78 000 000, Chișinău</code>)."
      : "Нажмите кнопку ниже, чтобы отправить свой номер, или введите телефон текстом (можно добавить город и пожелания по размеру, например: <code>+373 78 000 000, Кишинёв</code>).",
  ]
    .filter(Boolean)
    .join("\n");

  await sendTelegramMessage(chatId, text, {
    reply_markup: {
      keyboard: [
        [{ text: isRo ? "📱 Trimite numărul meu" : "📱 Отправить мой номер", request_contact: true }],
        [{ text: isRo ? "❌ Anulează" : "❌ Отмена" }],
      ],
      resize_keyboard: true,
      one_time_keyboard: true,
    },
  });
}

async function showFabricsOverview(
  chatId: number,
  locale: Locale,
  editMessageId?: number
): Promise<void> {
  const isRo = locale === "ro";
  const lines = [
    `<b>🎨 ${isRo ? "Paleta de stofe Crispol" : "Палитра тканей Crispol"}</b>`,
    "",
    ...FABRIC_TEXTURES.map(
      (tex, i) =>
        `<b>0${i + 1}. ${escapeHtml(tex.name[locale])}</b> (<code>${escapeHtml(
          tex.specBadge
        )}</code>)\n${escapeHtml(tex.description[locale])}`
    ),
    "",
    isRo
      ? "Mostre reale în Bălți și Chișinău · 16 nuanțe de bază și peste 50 de opțiuni."
      : "Живые образцы привезём или покажем на фото при дневном свете · 16 оттенков и 50+ вариантов.",
  ];

  const reply_markup = {
    inline_keyboard: [
      [
        {
          text: isRo ? "🛋 Alege model din catalog" : "🛋 Выбрать модель в каталоге",
          callback_data: "m:cat:sofas:0",
        },
        {
          text: isRo ? "💬 Cere poze reale" : "💬 Запросить живые фото",
          callback_data: "m:custom",
        },
      ],
      [
        {
          text: isRo ? "🏠 Meniu principal" : "🏠 Главное меню",
          callback_data: "m:home",
        },
      ],
    ],
  };

  if (editMessageId) {
    const edited = await editTelegramMessageText(chatId, editMessageId, lines.join("\n"), {
      reply_markup,
    });
    if (edited.ok) return;
  }
  await sendTelegramMessage(chatId, lines.join("\n"), { reply_markup });
}

async function showFaqMenu(
  chatId: number,
  locale: Locale,
  selectedIdx?: number,
  editMessageId?: number
): Promise<void> {
  const isRo = locale === "ro";
  let text: string;

  if (typeof selectedIdx === "number" && FAQ_ITEMS[selectedIdx]) {
    const item = FAQ_ITEMS[selectedIdx];
    text = [
      `<b>❓ ${escapeHtml(item.question[locale])}</b>`,
      "",
      escapeHtml(item.answer[locale]),
    ].join("\n");
  } else {
    text = isRo
      ? "<b>❓ Întrebări frecvente</b>\nSelectați întrebarea de mai jos sau scrieți direct în chat:"
      : "<b>❓ Частые вопросы</b>\nВыберите вопрос ниже или просто напишите свой вопрос в чат:";
  }

  const rows = FAQ_ITEMS.map((item, idx) => [
    {
      text: `${idx + 1}. ${item.question[locale].slice(0, 42)}${
        item.question[locale].length > 42 ? "..." : ""
      }`,
      callback_data: `m:faq:${idx}`,
    },
  ]);

  rows.push([
    {
      text: isRo ? "💬 Altă întrebare" : "💬 Задать свой вопрос",
      callback_data: "m:support",
    },
    {
      text: isRo ? "🏠 Meniu" : "🏠 Меню",
      callback_data: "m:home",
    },
  ]);

  const reply_markup = { inline_keyboard: rows };
  if (editMessageId) {
    const edited = await editTelegramMessageText(chatId, editMessageId, text, { reply_markup });
    if (edited.ok) return;
  }
  await sendTelegramMessage(chatId, text, { reply_markup });
}

async function completeBotOrder(
  chatId: number,
  user: TelegramUser | undefined,
  session: BotSession,
  phone: string,
  extraComment: string,
  step:
    | {
        type: "await_phone_booking";
        slug: string;
        textureId: FabricTextureId;
        colorId: FabricColorId;
      }
    | { type: "await_custom_phone"; customDetails: string }
): Promise<void> {
  const isRo = session.locale === "ro";
  const orderId = generateOrderId();
  const { products } = await getLiveCatalogWithNotionOverlay();

  let totalMdl = 0;
  let items: OrderPayload["items"] = [];
  let comment = extraComment.trim();
  let type: OrderPayload["type"] = "consultation";

  if (step.type === "await_phone_booking") {
    const product = products.find((p) => p.slug === step.slug);
    totalMdl = product?.priceMdl ?? 0;
    items = [{ slug: step.slug, textureId: step.textureId, colorId: step.colorId, quantity: 1 }];
    type = "bot";
  } else {
    comment = [step.customDetails, comment].filter(Boolean).join(" | ");
  }

  const payload: OrderPayload = {
    type,
    locale: session.locale,
    customer: {
      name: formatClientName(user),
      phone,
      contactMethod: "telegram",
      comment,
      telegramUsername: user?.username,
      telegramChatId: chatId,
    },
    items,
  };

  session.step = { type: "idle" };

  const notionRes = await submitOrderToNotion(orderId, payload, totalMdl, {
    sourceLabel: "Telegram-бот @crispol_bot",
  });

  await sendStructuredAdminLead(orderId, payload, totalMdl, {
    notionSaved: notionRes.ok,
    notionUrl: notionRes.pageUrl,
    sourceLabel: `@${BRAND.telegramBotUsername}`,
  });

  const confirmText = isRo
    ? [
        `✅ <b>Cererea <code>${escapeHtml(orderId)}</code> a fost înregistrată!</b>`,
        "",
        totalMdl > 0 ? `💰 Total orientativ: <code>${escapeHtml(formatPriceMdl(totalMdl))}</code>` : "",
        `📱 Telefon: <code>${escapeHtml(phone)}</code>`,
        "",
        "Managerul Crispol revine în curând direct aici sau la telefon pentru a confirma stofa și livrarea.",
      ]
        .filter(Boolean)
        .join("\n")
    : [
        `✅ <b>Заявка <code>${escapeHtml(orderId)}</code> успешно принята!</b>`,
        "",
        totalMdl > 0 ? `💰 Ориентировочная сумма: <code>${escapeHtml(formatPriceMdl(totalMdl))}</code>` : "",
        `📱 Телефон: <code>${escapeHtml(phone)}</code>`,
        "",
        "Менеджер Crispol свяжется с вами в ближайшее время здесь в Telegram или по телефону, чтобы уточнить ткань и доставку.",
      ]
        .filter(Boolean)
        .join("\n");

  await sendTelegramMessage(chatId, confirmText, {
    reply_markup: { remove_keyboard: true },
  });

  await sendTelegramMessage(
    chatId,
    isRo ? "Cu ce vă mai putem ajuta?" : "Что хотите посмотреть дальше?",
    {
      reply_markup: buildMainMenuMarkup(session.locale),
    }
  );
}

async function handleAdminMessage(msg: TelegramMessage, session: BotSession): Promise<void> {
  const chatId = msg.chat.id;
  const text = (msg.text ?? "").trim();

  if (text === "/stats") {
    const { products, syncedFromNotion, notionRowsCount } =
      await getLiveCatalogWithNotionOverlay();
    const sofas = products.filter((p) => p.category === "sofas").length;
    const beds = products.filter((p) => p.category === "beds").length;

    await sendTelegramMessage(
      chatId,
      [
        "📊 <b>Сводка Crispol Bot (@crispol_bot)</b>",
        "",
        `• Моделей в каталоге: <b>${products.length}</b> (диваны: ${sofas}, кровати: ${beds})`,
        `• Каталог Notion CRM: ${
          syncedFromNotion ? `✅ синхронизирован (${notionRowsCount} позиций)` : "⚠️ локальный фолбэк"
        }`,
        `• База «Продажи» для лидов: ${
          process.env.NOTION_ORDERS_DATABASE_ID ? "✅ подключена" : "⚠️ не задана ID"
        }`,
        `• Активных сессий диалогов: <b>${sessions.size}</b>`,
      ].join("\n")
    );
    return;
  }

  if (text === "/sync") {
    const { syncedFromNotion, notionRowsCount } = await getLiveCatalogWithNotionOverlay(true);
    await sendTelegramMessage(
      chatId,
      syncedFromNotion
        ? `🔄 Каталог успешно обновлён из Notion CRM (${notionRowsCount} моделей).`
        : "⚠️ Не удалось обновить из Notion, используется локальный каталог."
    );
    return;
  }

  // Two-way support: Admin replying to a client message with #uid:123456
  if (msg.reply_to_message) {
    const sourceText = msg.reply_to_message.text ?? msg.reply_to_message.caption ?? "";
    const uidMatch = sourceText.match(/#uid:(\d+)/);
    if (uidMatch) {
      const targetClientId = Number(uidMatch[1]);
      const clientSession = getSession(targetClientId);
      const isRo = clientSession.locale === "ro";

      if (text) {
        const res = await sendTelegramMessage(
          targetClientId,
          `💬 <b>${
            isRo ? "Răspuns de la managerul Crispol" : "Ответ менеджера Crispol"
          }:</b>\n\n${escapeHtml(text)}`,
          {
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: isRo ? "🏠 Meniu principal" : "🏠 Главное меню",
                    callback_data: "m:home",
                  },
                ],
              ],
            },
          }
        );
        await sendTelegramMessage(
          chatId,
          res.ok
            ? `✅ Ответ отправлен клиенту (<code>#uid:${targetClientId}</code>).`
            : `❌ Не удалось отправить клиенту: ${escapeHtml(res.description ?? "ошибка")}`
        );
        return;
      }

      const copied = await copyTelegramMessage(targetClientId, chatId, msg.message_id);
      await sendTelegramMessage(
        chatId,
        copied.ok
          ? `✅ Медиа-ответ отправлен клиенту (<code>#uid:${targetClientId}</code>).`
          : `❌ Не удалось отправить медиа: ${escapeHtml(copied.description ?? "ошибка")}`
      );
      return;
    }
  }

  if (text.startsWith("/start") || text.startsWith("/menu")) {
    await sendOrEditMainMenu(chatId, session.locale, true);
    return;
  }
  if (text.startsWith("/catalog")) {
    await showCatalogPage(chatId, session.locale, "sofas", 0);
    return;
  }
  if (text.startsWith("/faq")) {
    await showFaqMenu(chatId, session.locale);
    return;
  }

  await sendOrEditMainMenu(chatId, session.locale, true);
}

async function handleClientMessage(msg: TelegramMessage, session: BotSession): Promise<void> {
  const chatId = msg.chat.id;
  const text = (msg.text ?? "").trim();
  const isRo = session.locale === "ro";

  if (text === "/start" || text === "/menu" || text === "🏠 Меню") {
    session.step = { type: "idle" };
    await sendOrEditMainMenu(chatId, session.locale, false);
    return;
  }

  if (text === "/catalog") {
    session.step = { type: "idle" };
    await showCatalogPage(chatId, session.locale, "sofas", 0);
    return;
  }

  if (text === "/faq") {
    session.step = { type: "idle" };
    await showFaqMenu(chatId, session.locale);
    return;
  }

  if (text === "/contact") {
    session.step = { type: "idle" };
    await sendTelegramMessage(
      chatId,
      isRo
        ? `📞 Telefon: <a href="tel:${BRAND.phoneRaw}">${BRAND.phoneDisplay}</a>\n✈️ Telegram manager: ${BRAND.telegramUrl}\n🏭 Fabrica: ${BRAND.factoryAddress.ro}\n🌐 ${BRAND.siteUrl}`
        : `📞 Телефон: <a href="tel:${BRAND.phoneRaw}">${BRAND.phoneDisplay}</a>\n✈️ Telegram менеджера: ${BRAND.telegramUrl}\n🏭 Фабрика: ${BRAND.factoryAddress.ru}\n🌐 ${BRAND.siteUrl}`
    );
    return;
  }

  if (text === "/lang") {
    session.locale = session.locale === "ru" ? "ro" : "ru";
    await sendOrEditMainMenu(chatId, session.locale, false);
    return;
  }

  if (text === "❌ Отмена" || text === "❌ Anulează") {
    session.step = { type: "idle" };
    await sendTelegramMessage(chatId, isRo ? "Anulat." : "Отменено.", {
      reply_markup: { remove_keyboard: true },
    });
    await sendOrEditMainMenu(chatId, session.locale, false);
    return;
  }

  // Handle interactive phone capture step
  if (
    session.step.type === "await_phone_booking" ||
    session.step.type === "await_custom_phone"
  ) {
    const contactPhone = msg.contact?.phone_number?.trim();
    const rawText = contactPhone || text;
    const digits = rawText.replace(/\D/g, "");

    if (digits.length >= 6) {
      const phoneMatch = rawText.match(/[+\d][\d\s()\-]{5,20}/);
      const cleanPhone = contactPhone || (phoneMatch ? phoneMatch[0].trim() : rawText);
      const remainder = contactPhone
        ? ""
        : rawText.replace(cleanPhone, "").replace(/^[,.;\-\s]+/, "").trim();

      await completeBotOrder(chatId, msg.from, session, cleanPhone, remainder, session.step);
      return;
    }

    await sendTelegramMessage(
      chatId,
      isRo
        ? "Introduceți un număr de telefon valid (minim 6 cifre, de ex. <code>+373 78 000 000</code>) sau apăsați «Trimite numărul meu»."
        : "Пожалуйста, укажите корректный номер телефона (от 6 цифр, например <code>+373 78 000 000</code>) или нажмите кнопку «Отправить мой номер»."
    );
    return;
  }

  // Handle custom sizing details step
  if (session.step.type === "await_custom_details") {
    if (text.length < 3) {
      await sendTelegramMessage(
        chatId,
        isRo
          ? "Scrieți pe scurt ce dimensiuni sau model vă interesează:"
          : "Напишите кратко нужные габариты или пожелания по модели:"
      );
      return;
    }
    session.step = { type: "await_custom_phone", customDetails: text };
    await sendTelegramMessage(
      chatId,
      isRo
        ? "Mulțumim! Acum trimiteți numărul de telefon pentru a reveni cu calculul exact:"
        : "Отлично! Теперь укажите ваш номер телефона или нажмите кнопку ниже, и мастер сделает точный расчёт:",
      {
        reply_markup: {
          keyboard: [
            [{ text: isRo ? "📱 Trimite numărul meu" : "📱 Отправить мой номер", request_contact: true }],
            [{ text: isRo ? "❌ Anulează" : "❌ Отмена" }],
          ],
          resize_keyboard: true,
          one_time_keyboard: true,
        },
      }
    );
    return;
  }

  // Forward free-text / media question to Admin with #uid tag for 2-way support
  const { adminChatId } = getTelegramConfig();
  if (adminChatId) {
    const clientName = escapeHtml(formatClientName(msg.from));
    const userHandle = msg.from?.username
      ? ` (@${escapeHtml(msg.from.username)})`
      : "";
    const messageBody = text || msg.caption || (isRo ? "[Mesaj media]" : "[Медиа-сообщение]");

    const adminHeader = [
      `💬 <b>НОВОЕ СООБЩЕНИЕ В ПОДДЕРЖКУ</b>`,
      `🆔 <code>#uid:${chatId}</code>`,
      `👤 ${clientName}${userHandle} · Язык: <b>${session.locale.toUpperCase()}</b>`,
      "",
      escapeHtml(messageBody),
      "",
      "<i>Ответьте (Reply) на это сообщение, чтобы ответить клиенту в боте.</i>",
    ].join("\n");

    await sendTelegramMessage(adminChatId, adminHeader, {
      ...(msg.from?.username
        ? {
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "✈️ Открыть диалог с клиентом",
                    url: `https://t.me/${msg.from.username}`,
                  },
                ],
              ],
            },
          }
        : {}),
    });

    if (!text && (msg.photo || msg.voice || msg.video || msg.document)) {
      await copyTelegramMessage(adminChatId, chatId, msg.message_id);
    }
  }

  await sendTelegramMessage(
    chatId,
    isRo
      ? "✉️ Mesajul dvs. a fost transmis managerului Crispol. Vă răspundem aici în cel mai scurt timp!"
      : "✉️ Ваше сообщение передано менеджеру Crispol. Ответим прямо здесь в ближайшее время!",
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: isRo ? "🏠 Meniu principal" : "🏠 Главное меню",
              callback_data: "m:home",
            },
          ],
        ],
      },
    }
  );
}

async function handleCallbackQuery(query: TelegramCallbackQuery): Promise<void> {
  await answerCallbackQuery(query.id);

  const chatId = query.message?.chat.id ?? query.from.id;
  const msgId = query.message?.message_id;
  const data = query.data ?? "";
  const session = getSession(chatId, query.from.language_code);
  const { adminChatId } = getTelegramConfig();
  const isAdmin = Boolean(adminChatId && String(chatId) === String(adminChatId));

  if (data === "m:home") {
    session.step = { type: "idle" };
    const hasMedia = Boolean(query.message?.photo);
    await sendOrEditMainMenu(chatId, session.locale, isAdmin, hasMedia ? undefined : msgId);
    return;
  }

  if (data.startsWith("lang:")) {
    const nextLang = data.split(":")[1] === "ro" ? "ro" : "ru";
    session.locale = nextLang;
    await sendOrEditMainMenu(chatId, session.locale, isAdmin, msgId);
    return;
  }

  if (data.startsWith("m:cat:")) {
    const parts = data.split(":");
    const filterKey = parts[2] ?? "sofas";
    const page = Number(parts[3] ?? 0) || 0;
    const hasMedia = Boolean(query.message?.photo);
    await showCatalogPage(chatId, session.locale, filterKey, page, hasMedia ? undefined : msgId);
    return;
  }

  if (data === "m:fab") {
    await showFabricsOverview(chatId, session.locale, msgId);
    return;
  }

  if (data === "m:faq") {
    await showFaqMenu(chatId, session.locale, undefined, msgId);
    return;
  }

  if (data.startsWith("m:faq:")) {
    const idx = Number(data.split(":")[2]);
    await showFaqMenu(chatId, session.locale, idx, msgId);
    return;
  }

  if (data === "m:custom") {
    const isRo = session.locale === "ro";
    session.step = { type: "await_custom_details" };
    await sendTelegramMessage(
      chatId,
      isRo
        ? "📏 <b>Pat la dimensiunea saltelei dvs.</b>\n\nScrieți într-un mesaj ce model v-a plăcut și dimensiunea necesară (de o persoană, 160x200, 180x200). Calculăm costul exact și termenul (de regulă 1-2 săptămâni):"
        : "📏 <b>Изготовление кровати под ваш матрас</b>\n\nНапишите в чат понравившуюся модель и нужный размер спального места (односпальный, 160x200, 180x200 и т.д.). Менеджер назовёт точную цену и срок (обычно 1-2 недели):"
    );
    return;
  }

  if (data === "m:support") {
    const isRo = session.locale === "ro";
    session.step = { type: "idle" };
    await sendTelegramMessage(
      chatId,
      isRo
        ? "💬 Scrieți întrebarea dvs. aici în chat (sau atașați o poză cu camera/interiorul). O trimitem imediat managerului Crispol."
        : "💬 Напишите ваш вопрос прямо сюда в чат (можно прикрепить фото комнаты или понравившегося дивана). Мы сразу передадим его менеджеру Crispol."
    );
    return;
  }

  if (data.startsWith("p:")) {
    const parts = data.split(":");
    const slug = parts[1] ?? "";
    const photoIdx = Number(parts[2] ?? 0) || 0;
    const isReplacingPhoto = Boolean(query.message?.photo);
    await showProductCard(
      chatId,
      session.locale,
      slug,
      photoIdx,
      isReplacingPhoto ? msgId : undefined
    );
    return;
  }

  if (data.startsWith("b:")) {
    const slug = data.slice(2);
    await showBookingTextureStep(chatId, session.locale, slug);
    return;
  }

  if (data.startsWith("bt:")) {
    const parts = data.split(":");
    const slug = parts[1] ?? "";
    const textureId = (parts[2] ?? "velour") as FabricTextureId;
    await showBookingColorStep(chatId, session.locale, slug, textureId, msgId);
    return;
  }

  if (data.startsWith("bc:")) {
    const parts = data.split(":");
    const slug = parts[1] ?? "";
    const textureId = (parts[2] ?? "velour") as FabricTextureId;
    const colorId = (parts[3] ?? "sand") as FabricColorId;
    await promptBookingPhone(chatId, session, slug, textureId, colorId);
    return;
  }
}

export async function handleTelegramUpdate(update: TelegramUpdate): Promise<void> {
  if (update.callback_query) {
    await handleCallbackQuery(update.callback_query);
    return;
  }

  if (update.message) {
    const msg = update.message;
    const chatId = msg.chat.id;
    const session = getSession(chatId, msg.from?.language_code);
    const { adminChatId } = getTelegramConfig();
    const isAdmin = Boolean(adminChatId && String(chatId) === String(adminChatId));

    if (isAdmin) {
      await handleAdminMessage(msg, session);
    } else {
      await handleClientMessage(msg, session);
    }
  }
}

export async function registerTelegramBotCommands(): Promise<void> {
  await callTelegramApi("setMyCommands", {
    commands: [
      { command: "start", description: "Главное меню / Meniu principal" },
      { command: "catalog", description: "Каталог диванов и кроватей" },
      { command: "faq", description: "Частые вопросы и доставка" },
      { command: "contact", description: "Контакты фабрики Crispol" },
      { command: "lang", description: "Сменить язык RU / RO" },
    ],
  });
}
