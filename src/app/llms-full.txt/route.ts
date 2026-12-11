import { BRAND } from "@/data/brand";
import { CATALOG } from "@/data/catalog";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { FAQ_ITEMS } from "@/data/faq";
import { DELIVERY_PAGE_CONTENT } from "@/data/seo-content";
import { MECHANISMS_DETAIL, TECHNOLOGIES } from "@/data/technologies";
import { MOLDOVA_TESTIMONIALS } from "@/data/testimonials";
import { MOLDOVA_SERVICE_AREAS } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const sofas = CATALOG.filter((p) => p.category === "sofas");
  const beds = CATALOG.filter((p) => p.category === "beds");

  const productLines = CATALOG.map((p) => {
    const ruUrl = `${BRAND.siteUrl}/catalog/${p.slug}`;
    const roUrl = `${BRAND.siteUrl}/ro/catalog/${p.slug}`;
    return `### ${p.name} (${p.category === "sofas" ? "Диван / Canapea" : "Кровать / Pat"})
- Price: ${p.priceMdl} MDL
- Category: ${p.category} (${p.subCategory})
- Dimensions: ${p.dimensions}
- Sleeping Area: ${p.sleepingArea}
- Mechanism: RU "${p.mechanism.ru}" | RO "${p.mechanism.ro}"
- Storage Box: ${p.hasStorage ? "Yes" : "No"} — RU "${p.storageDescription.ru}" | RO "${p.storageDescription.ro}"${p.headboardHeight ? `\n- Headboard Height: ${p.headboardHeight}` : ""}
- Custom Sizing: Adjustable with ±5 cm step on order
- URLs: RU ${ruUrl} | RO ${roUrl}
- Video Overview: ${p.youtubeUrl}
- RU Summary: ${p.summary.ru}
- RO Summary: ${p.summary.ro}`;
  }).join("\n\n");

  const textureLines = FABRIC_TEXTURES.map(
    (tex) =>
      `- **${tex.name.ru} / ${tex.name.ro}** (${tex.specBadge}): ${tex.description.ru} / ${tex.description.ro}`
  ).join("\n");

  const colorLines = FABRIC_COLORS.map(
    (c) => `- ${c.name.ru} / ${c.name.ro} (${c.hex})`
  ).join("\n");

  const mechanismLines = MECHANISMS_DETAIL.map(
    (m) => `- **${m.name.ru} / ${m.name.ro}** (${m.spec}): ${m.summary.ru}`
  ).join("\n");

  const techLines = TECHNOLOGIES.map(
    (t) => `- **${t.index}. ${t.title.ru} / ${t.title.ro}** (${t.spec}): ${t.detail.ru}`
  ).join("\n");

  const faqLines = FAQ_ITEMS.map(
    (f) => `#### ${f.question.ru} / ${f.question.ro}\n- RU: ${f.answer.ru}\n- RO: ${f.answer.ro}`
  ).join("\n\n");

  const reviewLines = MOLDOVA_TESTIMONIALS.map(
    (r) =>
      `- **${r.authorName}** (${r.city.ru} / ${r.city.ro}, ${r.dateLabel.ro}, model \`${r.productSlug}\`, 5/5): ${r.originalText}`
  ).join("\n");

  const markdown = `# Crispol Moldova — Full Catalog, Engineering & Service Knowledge Base

## 1. Company & Official Registry Data
- Brand: ${BRAND.name}
- Legal Name: ${BRAND.legalName}
- Registration IDNO: ${BRAND.idno}
- Founded: ${BRAND.foundedYear} (Bălți, Republic of Moldova)
- Factory & Showroom Address: ${BRAND.factoryAddress.ro} / ${BRAND.factoryAddress.ru} (MD-3100, Moldova)
- Legal Address: ${BRAND.legalAddress.ro} / ${BRAND.legalAddress.ru}
- Phone / WhatsApp / Viber: ${BRAND.phoneDisplay} (${BRAND.phoneRaw})
- Telegram: ${BRAND.telegramUrl} | Telegram Bot: ${BRAND.telegramBotUrl}
- Working Hours: ${BRAND.workingHours.ro}
- Website: ${BRAND.siteUrl} (Russian default \`/\`, Romanian \`/ro\`)
- Social & Listings:
  - 999.md (RU): ${BRAND.catalog999Ru}
  - 999.md (RO): ${BRAND.catalog999Ro}
  - Instagram: ${BRAND.instagramUrl}
  - Facebook: ${BRAND.facebookUrl}
  - TikTok: ${BRAND.tiktokUrl}
  - YouTube: ${BRAND.youtubeUrl}
  - X: ${BRAND.xUrl}

## 2. Delivery, Payment & Guarantee in Moldova
- Free Delivery Zones (0 MDL): Bălți (all districts) and Chișinău (${DELIVERY_PAGE_CONTENT.zones[0].areas.ro}).
- Nationwide Delivery Across Moldova: ${MOLDOVA_SERVICE_AREAS.join(", ")}.
- Manufacturing Lead Time: 7 to 14 working days depending on model and selected fabric.
- Payment Policy: Standard models require no advance prepayment — cash payment in MDL upon delivery after customer inspection at home.
- Warranty: Official manufacturer warranty provided by ${BRAND.legalName}.

## 3. Upholstery Fabrics & Palette
### 4 Signature Textures
${textureLines}

### 10 Base Shades (50+ total options available via samples)
${colorLines}

## 4. Engineering Pillars & Transformation Mechanisms
### 5 Engineering Standards
${techLines}

### 5 Transformation & Lift Systems
${mechanismLines}

## 5. Complete Catalog (${CATALOG.length} Models: ${sofas.length} Sofas, ${beds.length} Beds)

${productLines}

## 6. Verified Customer Reviews in Chișinău
${reviewLines}

## 7. Frequently Asked Questions (RU & RO)
${faqLines}
`;

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
