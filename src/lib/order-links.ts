import type {
  ContactMethod,
  FabricColorId,
  FabricTextureId,
  Locale,
} from "@/types/catalog";
import { BRAND } from "@/data/brand";
import { getColorById, getTextureById } from "@/data/fabrics";
import { formatPriceMdl } from "@/lib/format";

export interface OrderSummaryItem {
  slug: string;
  name?: string;
  priceMdl?: number;
  textureId: FabricTextureId;
  colorId: FabricColorId;
  quantity: number;
}

export interface OrderLinkSummaryInput {
  locale: Locale;
  customer: {
    name: string;
    phone: string;
    contactMethod: ContactMethod;
    comment?: string;
  };
  items: OrderSummaryItem[];
}

export function buildOrderSummaryText(
  orderId: string,
  payload: OrderLinkSummaryInput,
  totalMdl: number
): string {
  const isRo = payload.locale === "ro";
  const lines: string[] = [];

  lines.push(
    isRo
      ? `Bună ziua! Cerere ${orderId} de pe crispol.md:`
      : `Здравствуйте! Заявка ${orderId} с сайта crispol.md:`
  );

  lines.push(
    `${isRo ? "Client" : "Имя"}: ${payload.customer.name} (${payload.customer.phone})`
  );

  const methodMap: Record<ContactMethod, string> = {
    telegram: "Telegram",
    phone: isRo ? "Apel" : "Звонок",
    whatsapp: "WhatsApp",
    viber: "Viber",
  };
  lines.push(
    `${isRo ? "Contact preferat" : "Способ связи"}: ${methodMap[payload.customer.contactMethod]}`
  );

  if (payload.items.length > 0) {
    lines.push("");
    for (const item of payload.items) {
      const texture = getTextureById(item.textureId);
      const color = getColorById(item.colorId);
      const modelLabel = item.name || item.slug;
      const fabricLabel = `${texture.shortName[payload.locale]}, ${color.name[payload.locale]}`;
      const priceSuffix =
        typeof item.priceMdl === "number"
          ? ` — ${formatPriceMdl(item.priceMdl * item.quantity)}`
          : "";
      lines.push(`• ${modelLabel} × ${item.quantity} (${fabricLabel})${priceSuffix}`);
    }
    if (totalMdl > 0) {
      lines.push(`${isRo ? "Total" : "Итого"}: ${formatPriceMdl(totalMdl)}`);
    }
  }

  if (payload.customer.comment?.trim()) {
    lines.push("");
    lines.push(
      `${isRo ? "Comentariu" : "Комментарий"}: ${payload.customer.comment.trim()}`
    );
  }

  return lines.join("\n");
}

export function buildTelegramOrderUrl(
  orderId: string,
  payload: OrderLinkSummaryInput,
  totalMdl: number
): string {
  const text = buildOrderSummaryText(orderId, payload, totalMdl);
  return `${BRAND.telegramUrl}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppOrderUrl(
  orderId: string,
  payload: OrderLinkSummaryInput,
  totalMdl: number
): string {
  const text = buildOrderSummaryText(orderId, payload, totalMdl);
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
