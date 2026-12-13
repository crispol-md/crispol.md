import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { FAQ_ITEMS } from "@/data/faq";
import { DELIVERY_PAGE_CONTENT } from "@/data/seo-content";
import { MECHANISMS_DETAIL, TECHNOLOGIES } from "@/data/technologies";
import { CLIENT_REVIEWS } from "@/data/reviews";
import { MOLDOVA_SERVICE_AREAS } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const products = getAllProducts();
  const sofas = products.filter((p) => p.category === "sofas");
  const beds = products.filter((p) => p.category === "beds");

  const productLines = products
    .map((p) => {
      const ruUrl = `${BRAND.siteUrl}/catalog/${p.slug}`;
      const roUrl = `${BRAND.siteUrl}/ro/catalog/${p.slug}`;
      const dimLabel = p.category === "beds" ? "Outer Frame Dimensions" : "Dimensions";
      return `### ${p.name} (${p.category === "sofas" ? "Диван / Canapea" : "Кровать / Pat"})
- Price: ${p.priceMdl} MDL
- Category: ${p.category} (${p.subCategory})
- ${dimLabel}: ${p.dimensions}
- Sleeping Area: ${p.sleepingArea}
- Mechanism: RU "${p.mechanism.ru}" | RO "${p.mechanism.ro}"
- Storage Box: ${p.hasStorage ? "Yes" : "No"} · RU "${p.storageDescription.ru}" | RO "${p.storageDescription.ro}"${
        p.headboardHeight ? `\n- Headboard Height: ${p.headboardHeight}` : ""
      }
- Lead Time: In-stock on nearest trip, or 1-2 weeks made to order
- URLs: RU ${ruUrl} | RO ${roUrl}
- Video Overview: ${p.youtubeUrl}
- RU Summary: ${p.summary.ru}
- RO Summary: ${p.summary.ro}`;
    })
    .join("\n\n");

  const textureLines = FABRIC_TEXTURES.map(
    (tex) =>
      `- **${tex.name.ru} / ${tex.name.ro}** (${tex.specBadge}): ${tex.description.ru} / ${tex.description.ro}`
  ).join("\n");

  const colorLines = FABRIC_COLORS.map(
    (c) => `- ${c.name.ru} / ${c.name.ro} (${c.hex})`
  ).join("\n");

  const mechanismLines = MECHANISMS_DETAIL.map(
    (m) => `- **${m.name.ru} / ${m.name.ro}** (${m.spec.ru}): ${m.summary.ru}`
  ).join("\n");

  const techLines = TECHNOLOGIES.map(
    (t) => `- **${t.index}. ${t.title.ru} / ${t.title.ro}** (${t.spec.ru}): ${t.detail.ru}`
  ).join("\n");

  const faqLines = FAQ_ITEMS.map(
    (f) => `#### ${f.question.ru} / ${f.question.ro}\n- RU: ${f.answer.ru}\n- RO: ${f.answer.ro}`
  ).join("\n\n");

  const reviewLines = CLIENT_REVIEWS.map(
    (r) =>
      `- **${r.authorName}** (${r.city.ru} / ${r.city.ro}, ${r.dateLabel.ro}, model \`${r.productSlug}\`, 5/5): ${r.originalText}`
  ).join("\n");

  const markdown = `# Crispol Moldova: Full Catalog, Materials & Service Knowledge Base

## 1. Company & Official Registry Data
- Brand: ${BRAND.name}
- Legal Name: ${BRAND.legalName}
- Registration IDNO: ${BRAND.idno}
- Experience: Making upholstered furniture since ${BRAND.foundedYear} (company registered ${BRAND.registeredYear}), 42,000+ finished pieces
- Production & Showroom Address: ${BRAND.factoryAddress.ro} / ${BRAND.factoryAddress.ru}
- Chișinău Pickup & Storage Point: ${BRAND.chisinauPickup.ro}
- WhatsApp (Primary) / Phone / Viber: ${BRAND.whatsappUrl} | ${BRAND.phoneDisplay} (${BRAND.phoneRaw})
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

## 2. Delivery, Assembly, Payment & Warranty in Moldova
- Free Delivery Zones (0 MDL to building entrance): Bălți and Chișinău (${DELIVERY_PAGE_CONTENT.zones[0].areas.ro}). Weekly Chișinău trip every Thursday or Friday with driver contact provided in advance.
- Nationwide Delivery Across Moldova (${MOLDOVA_SERVICE_AREAS.join(", ")}): 9 MDL/km one way (18 MDL/km round trip from Bălți).
- Carry-up Service: 50 MDL per floor (with or without elevator).
- On-site Assembly: Sofa 200 MDL, Bed without lift mechanism 200 MDL, Bed with lift mechanism 300 MDL.
- Manufacturing Lead Time: In-stock models ship on the nearest trip; made-to-order takes 1-2 weeks (rare complex orders up to 3 weeks, always communicated upfront).
- Payment Policy: In-stock models paid in MDL upon delivery after inspection. Made-to-order requires 20% prepayment, balance on delivery after inspection.
- Warranty: 1.5 years (18 months) on frame construction and mechanisms under careful use, provided by ${BRAND.legalName}.

## 3. Upholstery Fabrics & Palette
### 4 Main Fabric Types
${textureLines}

### 16 Base Shades (daylight photos & videos sent on request; Waterproof option +200 MDL/m²)
${colorLines}

## 4. Construction Standards & Mechanisms
### 5 Production Pillars
${techLines}

### 5 Transformation & Lift Systems
${mechanismLines}

## 5. Complete Catalog (${products.length} Models: ${sofas.length} Sofas, ${beds.length} Beds)

${productLines}

## 6. Customer Reviews in Chișinău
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
