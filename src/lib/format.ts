import type { ContactMethod, Locale, OrderPayload } from "@/types/catalog";
import { BRAND } from "@/data/brand";
import { getColorById, getTextureById } from "@/data/fabrics";
import { getProductBySlug } from "@/data/catalog";

export function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `CR-${y}${m}${d}-${suffix}`;
}

export function formatPriceMdl(price: number): string {
  const formatted = Math.round(price)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${formatted} MDL`;
}

export function localizePath(path: string, targetLocale: Locale): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const stripped = cleanPath === "/ro" ? "/" : cleanPath.replace(/^\/ro(?=\/|$)/, "") || "/";

  if (targetLocale === "ro") {
    return stripped === "/" ? "/ro" : `/ro${stripped}`;
  }
  return stripped;
}

export function buildOrderSummaryText(
  orderId: string,
  payload: OrderPayload,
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
      const product = getProductBySlug(item.slug);
      if (!product) continue;
      const texture = getTextureById(item.textureId);
      const color = getColorById(item.colorId);
      const modelLabel = product.name;
      const fabricLabel = `${texture.shortName[payload.locale]}, ${color.name[payload.locale]}`;
      lines.push(
        `• ${modelLabel} × ${item.quantity} (${fabricLabel}) — ${formatPriceMdl(
          product.priceMdl * item.quantity
        )}`
      );
    }
    lines.push(`${isRo ? "Total" : "Итого"}: ${formatPriceMdl(totalMdl)}`);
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
  payload: OrderPayload,
  totalMdl: number
): string {
  const text = buildOrderSummaryText(orderId, payload, totalMdl);
  return `${BRAND.telegramUrl}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppOrderUrl(
  orderId: string,
  payload: OrderPayload,
  totalMdl: number
): string {
  const text = buildOrderSummaryText(orderId, payload, totalMdl);
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
