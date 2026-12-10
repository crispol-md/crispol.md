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
const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "";
const TARGET_URL = process.env.BOT_TARGET_URL?.trim() || "http://localhost:3000/api/telegram/webhook";

if (!BOT_TOKEN) {
  console.error("[crispol-bot] Missing TELEGRAM_BOT_TOKEN in .env.local");
  process.exit(1);
}

const API_BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;

async function tgCall(method, body = {}) {
  const res = await fetch(`${API_BASE}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

async function setupCommands() {
  await tgCall("deleteWebhook", { drop_pending_updates: false });
  await tgCall("setMyCommands", {
    commands: [
      { command: "start", description: "Главное меню / Meniu principal" },
      { command: "catalog", description: "Каталог диванов и кроватей" },
      { command: "faq", description: "Частые вопросы и доставка" },
      { command: "contact", description: "Контакты фабрики Crispol" },
      { command: "lang", description: "Сменить язык RU / RO" },
    ],
  });
}

let stopping = false;
process.on("SIGINT", () => {
  stopping = true;
});
process.on("SIGTERM", () => {
  stopping = true;
});

async function pollLoop() {
  await setupCommands();
  console.log(`[crispol-bot] Long polling active -> forwarding updates to ${TARGET_URL}`);

  let offset = 0;
  while (!stopping) {
    try {
      const updatesRes = await tgCall("getUpdates", {
        offset,
        timeout: 25,
        allowed_updates: ["message", "callback_query"],
      });

      if (!updatesRes.ok) {
        console.error("[crispol-bot] getUpdates error:", updatesRes.description);
        await new Promise((r) => setTimeout(r, 3000));
        continue;
      }

      for (const update of updatesRes.result || []) {
        offset = update.update_id + 1;
        const headers = { "Content-Type": "application/json" };
        if (WEBHOOK_SECRET) {
          headers["x-telegram-bot-api-secret-token"] = WEBHOOK_SECRET;
        }
        try {
          const fw = await fetch(TARGET_URL, {
            method: "POST",
            headers,
            body: JSON.stringify(update),
          });
          if (!fw.ok) {
            console.error("[crispol-bot] local webhook status:", fw.status);
          }
        } catch (err) {
          console.error("[crispol-bot] forward error:", err.message);
        }
      }
    } catch (err) {
      if (!stopping) {
        console.error("[crispol-bot] poll exception:", err.message);
        await new Promise((r) => setTimeout(r, 3000));
      }
    }
  }
}

pollLoop().catch((err) => {
  console.error(err);
  process.exit(1);
});
