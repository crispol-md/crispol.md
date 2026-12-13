import { NextResponse } from "next/server";
import type { OrderPayload } from "@/types/catalog";
import { getProductBySlug } from "@/data/catalog";
import {
  calculateConfigurationPricing,
  sanitizeProductConfiguration,
} from "@/data/configurator";
import { generateOrderId } from "@/lib/format";
import { submitOrderToNotion } from "@/lib/notion";
import { sendStructuredAdminLead } from "@/lib/telegram";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<OrderPayload>;

    const type = body.type ?? "cart";
    const locale = body.locale === "ro" ? "ro" : "ru";
    const rawName = body.customer?.name?.trim() ?? "";
    const phone = body.customer?.phone?.trim() ?? "";
    const contactMethod = body.customer?.contactMethod ?? "telegram";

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
        const textureId = item.textureId || product.defaultTextureId;
        const colorId = item.colorId || product.defaultColorId;
        const config = sanitizeProductConfiguration(
          product,
          item.config,
          textureId
        );
        const pricing = calculateConfigurationPricing(product, config);
        return {
          slug: product.slug,
          textureId,
          colorId,
          quantity: Math.min(20, Math.max(1, Number(item.quantity) || 1)),
          unitPriceMdl: pricing.unitTotalMdl,
          config,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const totalMdl = verifiedItems.reduce(
      (sum, item) => sum + item.unitPriceMdl * item.quantity,
      0
    );

    const orderId = generateOrderId();
    const cleanAddress = body.customer?.address?.trim().slice(0, 180) || undefined;
    const sanitizedPayload: OrderPayload = {
      type,
      locale,
      customer: {
        name,
        phone,
        contactMethod,
        ...(cleanAddress ? { address: cleanAddress } : {}),
        comment: body.customer?.comment?.trim() ?? "",
        telegramUsername: body.customer?.telegramUsername?.trim() || undefined,
        telegramChatId: body.customer?.telegramChatId,
      },
      items: verifiedItems.map(({ slug, textureId, colorId, quantity, config }) => ({
        slug,
        textureId,
        colorId,
        quantity,
        config,
      })),
    };

    const notionResult = await Promise.race([
      submitOrderToNotion(orderId, sanitizedPayload, totalMdl, {
        sourceLabel: "Сайт crispol.md",
      }),
      new Promise<{ ok: false }>((resolve) =>
        setTimeout(() => resolve({ ok: false }), 2800)
      ),
    ]);

    await sendStructuredAdminLead(orderId, sanitizedPayload, totalMdl, {
      notionSaved: notionResult.ok,
      notionUrl: "pageUrl" in notionResult ? notionResult.pageUrl : undefined,
      sourceLabel: "crispol.md",
    });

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
