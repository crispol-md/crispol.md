import fs from "node:fs";
import path from "node:path";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? "";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://crispol.md").replace(/\/+$/, "");
const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "";

if (!BOT_TOKEN) {
  console.error("Missing TELEGRAM_BOT_TOKEN in .env.local");
  process.exit(1);
}

const webhookUrl = `${SITE_URL}/api/telegram/webhook`;

async function run() {
  const api = `https://api.telegram.org/bot${BOT_TOKEN}`;

  const cmds = await fetch(`${api}/setMyCommands`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      commands: [
        { command: "start", description: "Главное меню / Meniu principal" },
        { command: "catalog", description: "Каталог диванов и кроватей" },
        { command: "faq", description: "Частые вопросы и доставка" },
        { command: "contact", description: "Контакты фабрики Crispol" },
        { command: "lang", description: "Сменить язык RU / RO" },
      ],
    }),
  }).then((r) => r.json());

  const res = await fetch(`${api}/setWebhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: webhookUrl,
      ...(WEBHOOK_SECRET ? { secret_token: WEBHOOK_SECRET } : {}),
      allowed_updates: ["message", "callback_query"],
    }),
  }).then((r) => r.json());

  console.log("setMyCommands:", cmds);
  console.log("setWebhook:", res, "-> url:", webhookUrl);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
