import { NextResponse } from "next/server";
import type { OrderPayload } from "@/types/catalog";
import { getProductBySlug } from "@/data/catalog";
import { buildOrderSummaryText } from "@/lib/format";
import { submitOrderToNotion } from "@/lib/notion";

function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `CR-${y}${m}${d}-${suffix}`;
}

async function dispatchTelegramLead(message: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    });
  } catch {
    // Non-blocking in V1: never break user checkout if Telegram is unreachable
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<OrderPayload>;

    const type = body.type ?? "cart";
    const locale = body.locale === "ro" ? "ro" : "ru";
    const rawName = body.customer?.name?.trim() ?? "";
    const phone = body.customer?.phone?.trim() ?? "";
    const contactMethod = body.customer?.contactMethod ?? "phone";

    const name =
      type === "callback" && rawName.length < 2
        ? locale === "ro"
          ? "Apel din subsol"
          : "Обратный звонок (футер)"
        : rawName;

    const digitCount = phone.replace(/\D/g, "").length;
    if (name.length < 2 || digitCount < 6) {
      return NextResponse.json(
        {
          ok: false,
          orderId: "",
          totalMdl: 0,
          receivedAt: new Date().toISOString(),
          error: "Invalid customer name or phone",
        },
        { status: 400 }
      );
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const verifiedItems = rawItems
      .map((item) => {
        const product = getProductBySlug(item.slug);
        if (!product) return null;
        return {
          slug: product.slug,
          textureId: item.textureId || product.defaultTextureId,
          colorId: item.colorId || product.defaultColorId,
          quantity: Math.min(20, Math.max(1, Number(item.quantity) || 1)),
          unitPriceMdl: product.priceMdl,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const totalMdl = verifiedItems.reduce(
      (sum, item) => sum + item.unitPriceMdl * item.quantity,
      0
    );

    const orderId = generateOrderId();
    const sanitizedPayload: OrderPayload = {
      type,
      locale,
      customer: {
        name,
        phone,
        contactMethod,
        comment: body.customer?.comment?.trim() ?? "",
      },
      items: verifiedItems.map(({ slug, textureId, colorId, quantity }) => ({
        slug,
        textureId,
        colorId,
        quantity,
      })),
    };

    const summaryText = buildOrderSummaryText(orderId, sanitizedPayload, totalMdl);

    // Parallel V2-ready non-blocking notifications
    await Promise.allSettled([
      dispatchTelegramLead(summaryText),
      submitOrderToNotion(orderId, sanitizedPayload, totalMdl),
    ]);

    return NextResponse.json({
      ok: true,
      orderId,
      totalMdl,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        orderId: "",
        totalMdl: 0,
        receivedAt: new Date().toISOString(),
        error: "Malformed order payload",
      },
      { status: 400 }
    );
  }
}
