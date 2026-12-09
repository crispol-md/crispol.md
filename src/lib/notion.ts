import type { OrderPayload } from "@/types/catalog";
import { getProductBySlug } from "@/data/catalog";
import { getColorById, getTextureById } from "@/data/fabrics";

/**
 * V2 Notion CRM Adapter (Server-Only).
 * Strictly exposes only whitelisted public catalog fields and excludes
 * all private internal CRM columns.
 */

const NOTION_API_BASE = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";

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

export async function fetchPublicCatalogFromNotion(): Promise<NotionPublicCatalogRow[] | null> {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!token || !databaseId) return null;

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
  const data = (await res.json()) as { results?: Array<{ properties?: Record<string, Record<string, unknown>> }> };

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
}

export async function submitOrderToNotion(
  orderId: string,
  payload: OrderPayload,
  totalMdl: number
): Promise<boolean> {
  const token = process.env.NOTION_TOKEN;
  const ordersDbId = process.env.NOTION_ORDERS_DATABASE_ID;
  if (!token || !ordersDbId) return false;

  const itemsText = payload.items
    .map((item) => {
      const product = getProductBySlug(item.slug);
      const texture = getTextureById(item.textureId);
      const color = getColorById(item.colorId);
      return `${product?.name ?? item.slug} × ${item.quantity} (${texture.shortName.ru}, ${color.name.ru})`;
    })
    .join("; ");

  const res = await fetch(`${NOTION_API_BASE}/pages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { database_id: ordersDbId },
      properties: {
        Name: {
          title: [{ text: { content: `${orderId} — ${payload.customer.name}` } }],
        },
        Phone: {
          phone_number: payload.customer.phone,
        },
        Details: {
          rich_text: [
            {
              text: {
                content: `${itemsText || "Консультация"} | ${totalMdl} MDL | ${payload.customer.contactMethod} | ${payload.customer.comment ?? ""}`.slice(
                  0,
                  1900
                ),
              },
            },
          ],
        },
      },
    }),
  });

  return res.ok;
}
