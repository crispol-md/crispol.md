import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getTelegramConfig } from "@/lib/telegram";
import { handleTelegramUpdate, type TelegramUpdate } from "@/lib/telegram-bot";

function safeTokenMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const { botToken, webhookSecret } = getTelegramConfig();
  if (!botToken) {
    return NextResponse.json({ ok: false, error: "Bot token not configured" }, { status: 500 });
  }

  if (webhookSecret) {
    const headerSecret = request.headers.get("x-telegram-bot-api-secret-token") ?? "";
    if (!headerSecret || !safeTokenMatch(headerSecret, webhookSecret)) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    const update = (await request.json()) as TelegramUpdate;
    await handleTelegramUpdate(update);
  } catch (err) {
    console.error("[telegram-webhook] error:", err);
  }

  // Always return 200 to prevent Telegram from infinitely retrying updates
  return NextResponse.json({ ok: true });
}
