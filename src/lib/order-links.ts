import type {
  ContactMethod,
  FabricColorId,
  FabricTextureId,
  Locale,
  ProductCategory,
  ProductConfiguration,
  ProductSubCategory,
} from "@/types/catalog";
import { BRAND } from "@/data/brand";
import {
  calculateConfigurationPricing,
  formatBedSizeLabel,
  formatDeliveryCityLabel,
  formatFabricSummary,
  getMattressById,
  sanitizeProductConfiguration,
} from "@/data/configurator";
import { formatPriceMdl } from "@/lib/format";

export interface OrderSummaryItem {
  slug: string;
  name?: string;
  category?: ProductCategory;
  subCategory?: ProductSubCategory;
  hasStorage?: boolean;
  sleepingArea?: string;
  basePriceMdl?: number;
  priceMdl?: number;
  textureId: FabricTextureId;
  colorId: FabricColorId;
  quantity: number;
  config?: Partial<ProductConfiguration>;
}

export interface OrderLinkSummaryInput {
  locale: Locale;
  customer: {
    name: string;
    phone: string;
    contactMethod: ContactMethod;
    address?: string;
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

  if (payload.customer.address?.trim()) {
    lines.push(
      `${isRo ? "Sector / Adresă" : "Район / Адрес"}: ${payload.customer.address.trim()}`
    );
  }

  const methodMap: Record<ContactMethod, string> = {
    telegram: "Telegram",
    phone: isRo ? "Apel" : "Звонок",
    whatsapp: "WhatsApp",
    viber: "Viber",
  };
  lines.push(
    `${isRo ? "Contact preferat" : "Способ связи"}: ${methodMap[payload.customer.contactMethod]}`
  );

  let hasDistanceDelivery = false;
  let requiresConfirmation = false;
  const quoteNote = isRo ? "Supliment de confirmat pentru stofă sau dimensiune" : "Доплату за ткань или размер уточним";

  if (payload.items.length > 0) {
    lines.push("");
    for (const item of payload.items) {
      const category = item.category ?? "sofas";
      const modelLabel = item.name || item.slug;
      const basePrice = item.basePriceMdl ?? item.priceMdl ?? 0;
      const normalizedConfig = sanitizeProductConfiguration(
        { category, defaultTextureId: item.textureId },
        item.config,
        item.textureId
      );
      const pricing = calculateConfigurationPricing(
        { priceMdl: basePrice, category, hasStorage: item.hasStorage },
        normalizedConfig
      );
      if (pricing.hasDistanceDelivery) hasDistanceDelivery = true;

      const unitPrice = item.priceMdl ?? pricing.unitTotalMdl;
      const priceSuffix =
        unitPrice > 0 ? ` (${formatPriceMdl(unitPrice * item.quantity)})` : "";
      lines.push(`• ${modelLabel} × ${item.quantity}${priceSuffix}`);

      if (pricing.hasQuoteOptions) {
        lines.push("  " + quoteNote);
        requiresConfirmation = true;
      }
      const fabricLabel = formatFabricSummary(
        item.textureId,
        item.colorId,
        normalizedConfig.fabricTierId,
        payload.locale
      );

      if (category === "beds") {
        const sizeLabel = formatBedSizeLabel(
          {
            sleepingArea: item.sleepingArea,
            subCategory: item.subCategory,
          },
          normalizedConfig,
          payload.locale
        );
        lines.push(`  ${isRo ? "Dimensiune" : "Размер"}: ${sizeLabel}`);
      }

      lines.push(`  ${isRo ? "Stofă" : "Ткань"}: ${fabricLabel}`);

      if (category === "beds") {
        const mattress = getMattressById(normalizedConfig.mattressId);
        const mattressPrice =
          pricing.mattressPriceMdl > 0
            ? ` (+${formatPriceMdl(pricing.mattressPriceMdl)})`
            : "";
        lines.push(
          `  ${isRo ? "Saltea" : "Матрас"}: ${mattress.name[payload.locale]}${mattressPrice}`
        );
      }

      const cityLabel = formatDeliveryCityLabel(normalizedConfig, payload.locale);
      const deliveryNote = pricing.hasDistanceDelivery
        ? isRo
          ? "9 MDL/km din Bălți"
          : "9 MDL/км от Бельц"
        : isRo
        ? "Gratuit"
        : "Бесплатно";
      lines.push(
        `  ${isRo ? "Livrare" : "Доставка"}: ${cityLabel} (${deliveryNote})`
      );

      const carryText = normalizedConfig.carryUpEnabled
        ? isRo
          ? `etaj ${normalizedConfig.carryUpFloor} (+${formatPriceMdl(
              pricing.carryUpPriceMdl
            )})`
          : `${normalizedConfig.carryUpFloor} эт. (+${formatPriceMdl(
              pricing.carryUpPriceMdl
            )})`
        : isRo
        ? "până la scară (0 MDL)"
        : "до подъезда (0 MDL)";
      lines.push(`  ${isRo ? "Urcare" : "Подъём"}: ${carryText}`);

      const assemblyText = normalizedConfig.assemblyEnabled
        ? `+${formatPriceMdl(pricing.assemblyPriceMdl)}`
        : isRo
        ? "asamblare proprie (0 MDL)"
        : "соберу сам (0 MDL)";
      lines.push(`  ${isRo ? "Montaj" : "Сборка"}: ${assemblyText}`);
    }

    if (totalMdl > 0) {
      const distanceNote = hasDistanceDelivery
        ? isRo
          ? " + livrare pe km"
          : " + доставка по км"
        : "";
      if (requiresConfirmation) {
        lines.push(isRo ? "Suplimentele de confirmat nu sunt incluse." : "Несогласованные доплаты в сумму не входят.");
      }
      lines.push(`${isRo ? "Total estimat" : "Предварительная сумма"}: ${formatPriceMdl(totalMdl)}${distanceNote}`);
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

export interface ProductInquiryInput {
  locale: Locale;
  modelTitle: string;
  sizeSummary: string;
  fabricSummary: string;
  mattressSummary?: string;
  deliverySummary: string;
  totalMdl: number;
  hasDistanceDelivery?: boolean;
  hasQuoteOptions?: boolean;
  services?: string[];
}

export function buildProductInquiryText(input: ProductInquiryInput): string {
  const isRo = input.locale === "ro";
  const parts = [
    `${input.modelTitle}`,
    input.sizeSummary,
    input.fabricSummary,
    ...(input.mattressSummary ? [input.mattressSummary] : []),
    input.deliverySummary,
    ...(input.services ?? []),
  ];
  const quote = input.hasQuoteOptions
    ? (isRo ? " + supliment de confirmat pentru stofă sau dimensiune" : " + доплата за ткань или размер по расчёту")
    : "";
  const distanceNote = input.hasDistanceDelivery
    ? isRo
      ? " (+ livrare pe km)"
      : " (+ доставка по км)"
    : "";
  return isRo
    ? `Bună ziua! Mă interesează ${parts.join(" · ")}. Total estimat: ${formatPriceMdl(input.totalMdl)}${distanceNote}${quote}.`
    : `Здравствуйте! Интересует ${parts.join(" · ")}. Предварительная сумма: ${formatPriceMdl(input.totalMdl)}${distanceNote}${quote}.`;
}

export function buildProductWhatsAppUrl(input: ProductInquiryInput): string {
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(buildProductInquiryText(input))}`;
}

export function buildProductTelegramUrl(input: ProductInquiryInput): string {
  return `${BRAND.telegramUrl}?text=${encodeURIComponent(buildProductInquiryText(input))}`;
}
