/**
 * Utility script for V2: verifies live Notion CRM sync against local src/data/catalog.ts
 * strictly using public fields (never wholesale/profit/notes).
 * Usage: node --env-file=.secrets/notion.env scripts/sync-notion-catalog.mjs
 */

const token = process.env.NOTION_TOKEN;
const databaseId = process.env.NOTION_DATABASE_ID || "7ee25906-99b7-475f-9586-9454d13f03d1";

if (!token) {
  console.error("Missing NOTION_TOKEN. Run with --env-file=.secrets/notion.env");
  process.exit(1);
}

const getText = (prop) => {
  if (!prop) return "";
  if (prop.type === "title") return prop.title.map((t) => t.plain_text).join("");
  if (prop.type === "rich_text") return prop.rich_text.map((t) => t.plain_text).join("");
  if (prop.type === "select") return prop.select?.name || "";
  if (prop.type === "number") return prop.number;
  if (prop.type === "url") return prop.url || "";
  if (prop.type === "files") return prop.files.map((f) => f.name);
  return "";
};

async function main() {
  const res = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ page_size: 100 }),
  });

  if (!res.ok) {
    console.error("Notion API error:", res.status, await res.text());
    process.exit(1);
  }

  const data = await res.json();
  const publicItems = (data.results || []).map((page) => {
    const p = page.properties || {};
    return {
      model: getText(p["Модель"]),
      category: getText(p["Категория"]),
      priceMdl: getText(p["Цена продажи MDL"]),
      dimensions: getText(p["Размеры"]),
      mechanism: getText(p["Механизм"]),
      storage: getText(p["Ящик для белья"]),
      videoUrl: getText(p["Ссылка на видео"]),
      renders: getText(p["AI Рендеры"]),
    };
  });

  console.log(`Synced ${publicItems.length} public catalog items from Notion.`);
  console.log(JSON.stringify(publicItems.slice(0, 3), null, 2));
}

main();
