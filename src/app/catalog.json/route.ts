import { BRAND } from "@/data/brand";
import { CATALOG } from "@/data/catalog";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { FAQ_ITEMS } from "@/data/faq";
import { MECHANISMS_DETAIL } from "@/data/technologies";
import { MOLDOVA_TESTIMONIALS } from "@/data/testimonials";
import { MOLDOVA_SERVICE_AREAS } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const payload = {
    schemaVersion: "1.0",
    generatedFor: "Search & AI Discovery Feed",
    currency: "MDL",
    company: {
      name: BRAND.name,
      legalName: BRAND.legalName,
      idno: BRAND.idno,
      foundedYear: BRAND.foundedYear,
      siteUrl: BRAND.siteUrl,
      phone: BRAND.phoneRaw,
      phoneDisplay: BRAND.phoneDisplay,
      factoryAddress: BRAND.factoryAddress,
      workingHours: BRAND.workingHours,
      freeDeliveryCities: ["Bălți", "Chișinău"],
      areaServed: [...MOLDOVA_SERVICE_AREAS, "Moldova"],
      paymentOnDelivery: true,
      leadTimeWorkingDays: "7-14",
    },
    counts: {
      totalModels: CATALOG.length,
      sofas: CATALOG.filter((p) => p.category === "sofas").length,
      beds: CATALOG.filter((p) => p.category === "beds").length,
    },
    fabrics: FABRIC_TEXTURES.map((tex) => ({
      id: tex.id,
      name: tex.name,
      specBadge: tex.specBadge,
      description: tex.description,
      careNote: tex.careNote,
    })),
    colors: FABRIC_COLORS,
    mechanisms: MECHANISMS_DETAIL,
    products: CATALOG.map((p) => ({
      slug: p.slug,
      sku: `CRISPOL-${p.slug.toUpperCase()}`,
      name: p.name,
      category: p.category,
      subCategory: p.subCategory,
      priceMdl: p.priceMdl,
      featured: p.featured,
      dimensions: p.dimensions,
      sleepingArea: p.sleepingArea,
      mechanism: p.mechanism,
      hasStorage: p.hasStorage,
      storageDescription: p.storageDescription,
      headboardHeight: p.headboardHeight ?? null,
      customizableStepCm: 5,
      summary: p.summary,
      description: p.description,
      highlights: p.highlights,
      defaultTextureId: p.defaultTextureId,
      defaultColorId: p.defaultColorId,
      urls: {
        ru: `${BRAND.siteUrl}/catalog/${p.slug}`,
        ro: `${BRAND.siteUrl}/ro/catalog/${p.slug}`,
      },
      images: p.renders.map((r) => `${BRAND.siteUrl}${r}`),
      youtubeUrl: p.youtubeUrl,
      youtubeId: p.youtubeId,
    })),
    reviews: MOLDOVA_TESTIMONIALS.map((r) => ({
      id: r.id,
      authorName: r.authorName,
      city: r.city,
      rating: r.rating,
      productSlug: r.productSlug,
      originalLang: r.originalLang,
      text: r.originalText,
      dateLabel: r.dateLabel,
    })),
    faqs: FAQ_ITEMS,
  };

  return Response.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
