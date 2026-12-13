import type { ContactMethod, OrderPayload, Product } from "@/types/catalog";
import { getAllProducts, getProductBySlug } from "@/data/catalog";
import {
  formatBedSizeLabel,
  formatDeliveryCityLabel,
  formatFabricSummary,
  getMattressById,
  sanitizeProductConfiguration,
} from "@/data/configurator";

/**
 * Notion CRM Adapter (Server-Only).
 * Strictly exposes only whitelisted public catalog fields and excludes
 * all private internal CRM columns.
 */

const NOTION_API_BASE = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";
const CATALOG_CACHE_TTL_MS = 5 * 60 * 1000;

let catalogOverlayCache: { updatedAt: number; products: Product[] } | null = null;

export const PUBLIC_NOTION_FIELDS = [
  "Модель",
  "Категория",
  "Цена продажи MDL",
  "Размеры",
  "Механизм",
  "Ящик для белья",
  "Ссылка на видео",
  "AI Рендеры",
] as const;

export interface NotionPublicCatalogRow {
  slug: string;
  model: string;
  category: "sofas" | "beds";
  priceMdl: number;
  dimensions: string;
  mechanism: string;
  hasStorage: boolean;
  youtubeUrl: string;
  renderFileNames: string[];
}

export interface NotionOrderResult {
  ok: boolean;
  pageId?: string;
  pageUrl?: string;
}

function slugifyModel(modelName: string): string {
  const match = modelName.match(/«([^»]+)»/);
  const base = (match ? match[1] : modelName).trim().toLowerCase();
  return base.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function readPlainText(prop: Record<string, unknown> | undefined): string {
  if (!prop || typeof prop !== "object") return "";
  const type = prop.type;
  if (type === "title" && Array.isArray(prop.title)) {
    return prop.title.map((t: { plain_text?: string }) => t.plain_text ?? "").join("");
  }
  if (type === "rich_text" && Array.isArray(prop.rich_text)) {
    return prop.rich_text.map((t: { plain_text?: string }) => t.plain_text ?? "").join("");
  }
  if (type === "select" && prop.select && typeof prop.select === "object") {
    return String((prop.select as { name?: string }).name ?? "");
  }
  if (type === "url" && typeof prop.url === "string") {
    return prop.url;
  }
  return "";
}

function inferMoldovaRegion(
  comment: string | undefined,
  address: string | undefined,
  deliveryCity: string | undefined
): "Кишинёв" | "Бельцы" | "Другое" {
  if (deliveryCity === "balti") return "Бельцы";
  if (deliveryCity === "chisinau") return "Кишинёв";
  if (deliveryCity === "other") return "Другое";

  const text = `${address ?? ""} ${comment ?? ""}`.toLowerCase();
  if (
    text.includes("бельц") ||
    text.includes("bălți") ||
    text.includes("balti")
  ) {
    return "Бельцы";
  }
  if (
    text.includes("кишин") ||
    text.includes("chișin") ||
    text.includes("chisin") ||
    text.includes("ботаник") ||
    text.includes("рышканов") ||
    text.includes("буюкан") ||
    text.includes("чекан") ||
    text.includes("телецентр")
  ) {
    return "Кишинёв";
  }
  return "Другое";
}

export function invalidateNotionCatalogCache(): void {
  catalogOverlayCache = null;
}

export async function fetchPublicCatalogFromNotion(): Promise<NotionPublicCatalogRow[] | null> {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!token || !databaseId) return null;

  try {
    const res = await fetch(`${NOTION_API_BASE}/databases/${databaseId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ page_size: 100 }),
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      results?: Array<{ properties?: Record<string, Record<string, unknown>> }>;
    };

    const rows: NotionPublicCatalogRow[] = [];
    for (const page of data.results ?? []) {
      const props = page.properties ?? {};
      const model = readPlainText(props["Модель"]);
      const rawCat = readPlainText(props["Категория"]).toLowerCase();
      const category: "sofas" | "beds" = rawCat.includes("кровать") ? "beds" : "sofas";
      const priceProp = props["Цена продажи MDL"];
      const priceMdl =
        priceProp && priceProp.type === "number" && typeof priceProp.number === "number"
          ? priceProp.number
          : 0;
      const filesProp = props["AI Рендеры"];
      const renderFileNames =
        filesProp && filesProp.type === "files" && Array.isArray(filesProp.files)
          ? filesProp.files.map((f: { name?: string }) => f.name ?? "").filter(Boolean)
          : [];

      const storageText = readPlainText(props["Ящик для белья"]).toLowerCase();
      const hasStorage = Boolean(storageText && !storageText.includes("нет"));

      if (model && priceMdl > 0) {
        rows.push({
          slug: slugifyModel(model),
          model,
          category,
          priceMdl,
          dimensions: readPlainText(props["Размеры"]),
          mechanism: readPlainText(props["Механизм"]),
          hasStorage,
          youtubeUrl: readPlainText(props["Ссылка на видео"]),
          renderFileNames,
        });
      }
    }

    return rows;
  } catch {
    return null;
  }
}

export async function getLiveCatalogWithNotionOverlay(
  forceRefresh = false
): Promise<{ products: Product[]; syncedFromNotion: boolean; notionRowsCount: number }> {
  const now = Date.now();
  if (
    !forceRefresh &&
    catalogOverlayCache &&
    now - catalogOverlayCache.updatedAt < CATALOG_CACHE_TTL_MS
  ) {
    return {
      products: catalogOverlayCache.products,
      syncedFromNotion: true,
      notionRowsCount: catalogOverlayCache.products.length,
    };
  }

  const baseProducts = getAllProducts();
  const notionRows = await fetchPublicCatalogFromNotion();
  if (!notionRows || notionRows.length === 0) {
    return {
      products: baseProducts,
      syncedFromNotion: false,
      notionRowsCount: 0,
    };
  }

  const bySlug = new Map(notionRows.map((row) => [row.slug, row]));
  const merged = baseProducts.map((product) => {
    const liveRow = bySlug.get(product.slug);
    if (!liveRow) return product;
    return {
      ...product,
      priceMdl: liveRow.priceMdl > 0 ? liveRow.priceMdl : product.priceMdl,
      dimensions: liveRow.dimensions || product.dimensions,
      hasStorage: liveRow.hasStorage,
    };
  });

  catalogOverlayCache = { updatedAt: now, products: merged };
  return {
    products: merged,
    syncedFromNotion: true,
    notionRowsCount: notionRows.length,
  };
}

export async function submitOrderToNotion(
  orderId: string,
  payload: OrderPayload,
  totalMdl: number,
  options: { sourceLabel?: string } = {}
): Promise<NotionOrderResult> {
  const token = process.env.NOTION_TOKEN;
  const ordersDbId = process.env.NOTION_ORDERS_DATABASE_ID;
  if (!token || !ordersDbId) return { ok: false };

  const itemsText = payload.items
    .map((item) => {
      const product = getProductBySlug(item.slug);
      const category = product?.category ?? "sofas";
      const cfg = sanitizeProductConfiguration(
        {
          category,
          defaultTextureId: product?.defaultTextureId ?? item.textureId,
        },
        item.config,
        item.textureId
      );
      const fabric = formatFabricSummary(
        item.textureId,
        item.colorId,
        cfg.fabricTierId,
        "ru"
      );
      const parts = [fabric];
      if (category === "beds") {
        parts.push(
          `размер: ${formatBedSizeLabel(
            { sleepingArea: product?.sleepingArea, subCategory: product?.subCategory },
            cfg,
            "ru"
          )}`
        );
        parts.push(`матрас: ${getMattressById(cfg.mattressId).name.ru}`);
      }
      parts.push(`доставка: ${formatDeliveryCityLabel(cfg, "ru")}`);
      if (cfg.carryUpEnabled) parts.push(`подъём: ${cfg.carryUpFloor} эт.`);
      if (cfg.assemblyEnabled) parts.push("сборка");
      return `${product?.name ?? item.slug} × ${item.quantity} (${parts.join(", ")})`;
    })
    .join("; ");

  const contactLabelMap: Record<ContactMethod, string> = {
    telegram: "Telegram",
    phone: "Звонок",
    whatsapp: "WhatsApp",
    viber: "Viber",
  };

  const todayIso = new Date().toISOString().slice(0, 10);
  const region = inferMoldovaRegion(
    payload.customer.comment,
    payload.customer.address,
    payload.items[0]?.config?.deliveryCity
  );
  const probability =
    payload.type === "cart" || payload.type === "quick-book" || payload.type === "bot"
      ? 75
      : 45;

  const notesParts = [
    `Заявка: ${orderId}`,
    `Источник: ${options.sourceLabel ?? payload.type}`,
    `Связь: ${contactLabelMap[payload.customer.contactMethod] ?? payload.customer.contactMethod}`,
    payload.customer.address?.trim() ? `Адрес: ${payload.customer.address.trim()}` : "",
    payload.customer.telegramUsername
      ? `Telegram: @${payload.customer.telegramUsername.replace(/^@/, "")}`
      : "",
    itemsText ? `Модели: ${itemsText}` : "Тип: Консультация / подбор",
    totalMdl > 0 ? `Сумма: ${totalMdl} MDL` : "",
    payload.customer.comment?.trim() ? `Комментарий: ${payload.customer.comment.trim()}` : "",
  ].filter(Boolean);

  const properties: Record<string, unknown> = {
    Клиент: {
      title: [{ text: { content: `${payload.customer.name} · ${orderId}`.slice(0, 180) } }],
    },
    Телефон: {
      phone_number: payload.customer.phone,
    },
    Этап: {
      select: { name: "Новый" },
    },
    Язык: {
      select: { name: payload.locale === "ro" ? "RO" : "RU" },
    },
    Регион: {
      select: { name: region },
    },
    "Последний контакт": {
      date: { start: todayIso },
    },
    "Вероятность, %": {
      number: probability,
    },
    "Следующий шаг": {
      rich_text: [
        {
          text: {
            content: `Написать в ${contactLabelMap[payload.customer.contactMethod] ?? "Telegram"}, уточнить ткань и доставку`,
          },
        },
      ],
    },
    Заметки: {
      rich_text: [
        {
          text: {
            content: notesParts.join("\n").slice(0, 1900),
          },
        },
      ],
    },
  };

  if (totalMdl > 0) {
    properties["Цена сделки, MDL"] = { number: Math.round(totalMdl) };
  }

  try {
    const res = await fetch(`${NOTION_API_BASE}/pages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        parent: { database_id: ordersDbId },
        properties,
      }),
    });

    if (!res.ok) {
      return { ok: false };
    }
    const created = (await res.json()) as { id?: string; url?: string };
    return {
      ok: true,
      pageId: created.id,
      pageUrl: created.url,
    };
  } catch {
    return { ok: false };
  }
}

export async function archiveNotionPage(pageId: string): Promise<boolean> {
  const token = process.env.NOTION_TOKEN;
  if (!token || !pageId) return false;
  try {
    const res = await fetch(`${NOTION_API_BASE}/pages/${pageId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ archived: true }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
