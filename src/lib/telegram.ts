import fs from "node:fs";
import path from "node:path";
import type { ContactMethod, OrderPayload } from "@/types/catalog";
import { BRAND } from "@/data/brand";
import { getProductBySlug } from "@/data/catalog";
import {
  calculateConfigurationPricing,
  formatBedSizeLabel,
  formatDeliveryCityLabel,
  formatFabricSummary,
  getMattressById,
  sanitizeProductConfiguration,
} from "@/data/configurator";
import { formatPriceMdl, localizePath } from "@/lib/format";

const TELEGRAM_API_BASE = "https://api.telegram.org";

export function getTelegramConfig(): {
  botToken: string;
  adminChatId: string;
  webhookSecret: string;
} {
  return {
    botToken: process.env.TELEGRAM_BOT_TOKEN?.trim() ?? "",
    adminChatId: process.env.TELEGRAM_CHAT_ID?.trim() ?? "",
    webhookSecret: process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "",
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export interface TelegramApiResult<T = Record<string, unknown>> {
  ok: boolean;
  result?: T;
  description?: string;
}

export async function callTelegramApi<T = Record<string, unknown>>(
  method: string,
  payload: Record<string, unknown>
): Promise<TelegramApiResult<T>> {
  const { botToken } = getTelegramConfig();
  if (!botToken) {
    return { ok: false, description: "Missing TELEGRAM_BOT_TOKEN" };
  }

  try {
    const res = await fetch(`${TELEGRAM_API_BASE}/bot${botToken}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as TelegramApiResult<T>;
    return data;
  } catch (err) {
    return {
      ok: false,
      description: err instanceof Error ? err.message : "Telegram request failed",
    };
  }
}

export async function sendTelegramMessage(
  chatId: number | string,
  text: string,
  extra: Record<string, unknown> = {}
): Promise<TelegramApiResult<{ message_id: number }>> {
  return callTelegramApi<{ message_id: number }>("sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    ...extra,
  });
}

export async function editTelegramMessageText(
  chatId: number | string,
  messageId: number,
  text: string,
  extra: Record<string, unknown> = {}
): Promise<TelegramApiResult> {
  return callTelegramApi("editMessageText", {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    ...extra,
  });
}

export async function answerCallbackQuery(
  callbackQueryId: string,
  text?: string,
  showAlert = false
): Promise<void> {
  await callTelegramApi("answerCallbackQuery", {
    callback_query_id: callbackQueryId,
    ...(text ? { text, show_alert: showAlert } : {}),
  });
}

export async function copyTelegramMessage(
  chatId: number | string,
  fromChatId: number | string,
  messageId: number,
  extra: Record<string, unknown> = {}
): Promise<TelegramApiResult<{ message_id: number }>> {
  return callTelegramApi<{ message_id: number }>("copyMessage", {
    chat_id: chatId,
    from_chat_id: fromChatId,
    message_id: messageId,
    ...extra,
  });
}

export async function sendTelegramPhotoFromPublic(
  chatId: number | string,
  publicRelativePath: string,
  caption: string,
  extra: Record<string, unknown> = {}
): Promise<TelegramApiResult<{ message_id: number }>> {
  const { botToken } = getTelegramConfig();
  if (!botToken) {
    return { ok: false, description: "Missing TELEGRAM_BOT_TOKEN" };
  }

  const normalized = publicRelativePath.replace(/^\/+/, "");
  const absPath = path.resolve(process.cwd(), "public", normalized);

  try {
    if (fs.existsSync(absPath)) {
      const fileBuffer = fs.readFileSync(absPath);
      const ext = path.extname(absPath).toLowerCase();
      const mime = ext === ".png" ? "image/png" : "image/jpeg";
      const form = new FormData();
      form.append("chat_id", String(chatId));
      form.append("photo", new Blob([fileBuffer], { type: mime }), path.basename(absPath));
      form.append("caption", caption.slice(0, 1020));
      form.append("parse_mode", "HTML");
      if (extra.reply_markup) {
        form.append("reply_markup", JSON.stringify(extra.reply_markup));
      }

      const res = await fetch(`${TELEGRAM_API_BASE}/bot${botToken}/sendPhoto`, {
        method: "POST",
        body: form,
      });
      const parsed = (await res.json()) as TelegramApiResult<{ message_id: number }>;
      if (parsed.ok) return parsed;
    }

    // Fallback to text card if file upload is unavailable
    return sendTelegramMessage(chatId, caption, extra);
  } catch {
    return sendTelegramMessage(chatId, caption, extra);
  }
}

export async function sendStructuredAdminLead(
  orderId: string,
  payload: OrderPayload,
  totalMdl: number,
  options: {
    notionSaved?: boolean;
    notionUrl?: string;
    sourceLabel?: string;
  } = {}
): Promise<TelegramApiResult<{ message_id: number }>> {
  const { adminChatId } = getTelegramConfig();
  if (!adminChatId) {
    return { ok: false, description: "Missing TELEGRAM_CHAT_ID" };
  }

  const typeHeaders: Record<OrderPayload["type"], string> = {
    cart: "🛒 <b>НОВЫЙ ЗАКАЗ ИЗ КОРЗИНЫ</b>",
    "quick-book": "⚡ <b>БЫСТРАЯ БРОНЬ В 1 КЛИК</b>",
    consultation: "🎨 <b>ПОДБОР МОДЕЛИ / ОБРАЗЦЫ</b>",
    callback: "📞 <b>ЗАПРОС ОБРАТНОГО ЗВОНКА</b>",
    bot: "🤖 <b>ЗАЯВКА ЧЕРЕЗ TELEGRAM-БОТА</b>",
  };

  const methodLabels: Record<ContactMethod, string> = {
    telegram: "✈️ Telegram",
    phone: "📞 Звонок",
    whatsapp: "💬 WhatsApp",
    viber: "💜 Viber",
  };

  const lines: string[] = [];
  lines.push(typeHeaders[payload.type]);
  lines.push(
    `<code>${escapeHtml(orderId)}</code> · Язык: <b>${payload.locale.toUpperCase()}</b>${
      options.sourceLabel ? ` · ${escapeHtml(options.sourceLabel)}` : ""
    }`
  );
  lines.push("");

  const cleanDigits = payload.customer.phone.replace(/[^\d+]/g, "");
  const telLink = cleanDigits ? `tel:${cleanDigits}` : "";

  lines.push(`👤 <b>Клиент:</b> ${escapeHtml(payload.customer.name)}`);
  lines.push(
    `📱 <b>Телефон:</b> ${
      telLink
        ? `<a href="${escapeHtml(telLink)}">${escapeHtml(payload.customer.phone)}</a>`
        : escapeHtml(payload.customer.phone)
    }`
  );
  lines.push(
    `📨 <b>Способ связи:</b> ${methodLabels[payload.customer.contactMethod] ?? "Telegram"}`
  );

  if (payload.customer.address?.trim()) {
    lines.push(
      `📍 <b>Район / Адрес:</b> ${escapeHtml(payload.customer.address.trim())}`
    );
  }

  if (payload.customer.telegramUsername) {
    lines.push(
      `✈️ <b>Telegram:</b> @${escapeHtml(payload.customer.telegramUsername.replace(/^@/, ""))}`
    );
  }
  if (payload.customer.telegramChatId) {
    lines.push(`🆔 <code>#uid:${payload.customer.telegramChatId}</code>`);
  }

  let firstProductUrl = "";
  let hasDistanceDelivery = false;
  let hasQuote = false;

  if (payload.items.length > 0) {
    lines.push("");
    lines.push("🛋 <b>Выбранные модели и комплектация:</b>");
    for (const item of payload.items) {
      const product = getProductBySlug(item.slug);
      if (!product) continue;
      if (!firstProductUrl) {
        firstProductUrl = `${BRAND.siteUrl}${localizePath(`/catalog/${product.slug}`, payload.locale)}`;
      }
      const normalizedConfig = sanitizeProductConfiguration(
        product,
        item.config,
        item.textureId
      );
      const pricing = calculateConfigurationPricing(product, normalizedConfig);
      if (pricing.hasDistanceDelivery) hasDistanceDelivery = true;

      const fabricLabel = formatFabricSummary(
        item.textureId,
        item.colorId,
        normalizedConfig.fabricTierId,
        "ru"
      );
      const cityLabel = formatDeliveryCityLabel(normalizedConfig, "ru");
      const mattress = getMattressById(normalizedConfig.mattressId);
      const lineTotal = pricing.unitTotalMdl * item.quantity;

      const detailLines = [
        `• <b>${escapeHtml(product.name)}</b> × ${item.quantity}: <code>${escapeHtml(
          formatPriceMdl(lineTotal)
        )}</code> (база ${escapeHtml(formatPriceMdl(pricing.basePriceMdl))})`,
      ];

      if (product.category === "beds") {
        detailLines.push(
          `  <i>Размер:</i> ${escapeHtml(
            formatBedSizeLabel(product, normalizedConfig, "ru")
          )}`
        );
      }

      detailLines.push(`  <i>Ткань и цвет:</i> ${escapeHtml(fabricLabel)}`);

      if (product.category === "beds") {
        detailLines.push(
          `  <i>Матрас:</i> ${escapeHtml(mattress.name.ru)}${
            pricing.mattressPriceMdl > 0
              ? ` (+${escapeHtml(formatPriceMdl(pricing.mattressPriceMdl))})`
              : ""
          }`
        );
      }

      detailLines.push(
        `  <i>Доставка:</i> ${escapeHtml(cityLabel)} (${
          pricing.hasDistanceDelivery ? "9 MDL/км от Бельц" : "Бесплатно до подъезда"
        })`
      );
      detailLines.push(
        `  <i>Подъём:</i> ${
          normalizedConfig.carryUpEnabled
            ? `${normalizedConfig.carryUpFloor} этаж (+${escapeHtml(
                formatPriceMdl(pricing.carryUpPriceMdl)
              )})`
            : "до подъезда (0 MDL)"
        }`
      );
      detailLines.push(
        `  <i>Сборка:</i> ${
          normalizedConfig.assemblyEnabled
            ? `мастером (+${escapeHtml(formatPriceMdl(pricing.assemblyPriceMdl))})`
            : "соберу сам (0 MDL)"
        }`
      );

      if (pricing.hasQuoteOptions) {
        hasQuote = true;
        detailLines.push("  Доплата за ткань или размер требует подтверждения.");
      }
      lines.push(detailLines.join("\n"));
    }
    lines.push("");
    if (hasQuote) lines.push("Доплаты по согласованию не входят в сумму.");
    lines.push(
      `💰 <b>Предварительная сумма:</b> <code>${escapeHtml(formatPriceMdl(totalMdl))}</code>${
        hasDistanceDelivery ? " (+ доставка по км от Бельц)" : ""
      }`
    );
  }

  if (payload.customer.comment?.trim()) {
    lines.push("");
    lines.push(`💬 <b>Пожелания:</b>\n${escapeHtml(payload.customer.comment.trim())}`);
  }

  lines.push("");
  lines.push(
    options.notionSaved
      ? "🗂 <b>Notion CRM:</b> сохранено в базе «Продажи»"
      : "🗂 <b>Notion CRM:</b> база заказов не подключена или недоступна"
  );

  const inlineButtons: Array<Array<{ text: string; url: string }>> = [];
  const row1: Array<{ text: string; url: string }> = [];
  if (firstProductUrl) {
    row1.push({ text: "🌐 Открыть модель", url: firstProductUrl });
  }
  if (options.notionUrl) {
    row1.push({ text: "🗂 Открыть в Notion", url: options.notionUrl });
  }
  if (row1.length > 0) inlineButtons.push(row1);

  if (payload.customer.telegramUsername) {
    inlineButtons.push([
      {
        text: "✈️ Написать клиенту в Telegram",
        url: `https://t.me/${payload.customer.telegramUsername.replace(/^@/, "")}`,
      },
    ]);
  }

  return sendTelegramMessage(adminChatId, lines.join("\n"), {
    ...(inlineButtons.length > 0 ? { reply_markup: { inline_keyboard: inlineButtons } } : {}),
  });
}
