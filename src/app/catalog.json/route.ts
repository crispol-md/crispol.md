import { BRAND } from "@/data/brand";
import { getAllProducts } from "@/data/catalog";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { FAQ_ITEMS } from "@/data/faq";
import { MECHANISMS_DETAIL } from "@/data/technologies";
import { CLIENT_REVIEWS } from "@/data/reviews";
import { MOLDOVA_SERVICE_AREAS } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const products = getAllProducts();

  const payload = {
    schemaVersion: "1.1",
    generatedFor: "Search & AI Discovery Feed",
    currency: "MDL",
    company: {
      name: BRAND.name,
      legalName: BRAND.legalName,
      idno: BRAND.idno,
      foundedYear: BRAND.foundedYear,
      registeredYear: BRAND.registeredYear,
      siteUrl: BRAND.siteUrl,
      phone: BRAND.phoneRaw,
      phoneDisplay: BRAND.phoneDisplay,
      factoryAddress: BRAND.factoryAddress,
      chisinauPickup: BRAND.chisinauPickup,
      workingHours: BRAND.workingHours,
      freeDeliveryCities: ["Bălți", "Chișinău"],
      chisinauSchedule: "Thursday or Friday weekly",
      moldovaDeliveryRatePerKmMdl: 9,
      carryUpPerFloorMdl: 50,
      assemblyRatesMdl: {
        sofa: 200,
        bedWithoutLift: 200,
        bedWithLift: 300,
      },
      areaServed: [...MOLDOVA_SERVICE_AREAS, "Moldova"],
      paymentPolicy: {
        inStock: "Pay on delivery after inspection",
        madeToOrderPrepaymentPercent: 20,
      },
      warrantyMonths: 18,
      leadTimeWeeks: "1-2",
    },
    counts: {
      totalModels: products.length,
      sofas: products.filter((p) => p.category === "sofas").length,
      beds: products.filter((p) => p.category === "beds").length,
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
    products: products.map((p) => ({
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
    reviews: CLIENT_REVIEWS.map((r) => ({
      id: r.id,
      authorName: r.authorName,
      city: r.city,
      rating: r.rating,
      productSlug: r.productSlug,
      originalLang: r.originalLang,
      text: r.originalText,
      realPhotos: r.realPhotos,
      dateLabel: r.dateLabel,
      datePublished: r.datePublished,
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
