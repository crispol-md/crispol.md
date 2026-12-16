import { getColorById, getTextureById } from "@/data/fabrics";
import { formatDimension } from "@/lib/format";
import type {
  BedSizeOptionId,
  DeliveryCityId,
  FabricColorId,
  FabricTextureId,
  FabricTierId,
  Locale,
  LocalizedText,
  MattressId,
  ProductCategory,
  ProductConfiguration,
  ProductSubCategory,
} from "@/types/catalog";

export const CARRY_UP_PRICE_PER_FLOOR_MDL = 50;
export const MIN_CARRY_FLOOR = 1;
export const MAX_CARRY_FLOOR = 16;

export const SOFA_ASSEMBLY_PRICE_MDL = 200;
export const BED_NO_LIFT_ASSEMBLY_PRICE_MDL = 200;
export const BED_WITH_LIFT_ASSEMBLY_PRICE_MDL = 300;

export const BASE_FABRIC_TEXTURE_IDS: FabricTextureId[] = [
  "velour",
  "rogozhka",
  "boucle",
];

export interface MattressOption {
  id: MattressId;
  name: LocalizedText;
  subtitle: LocalizedText;
  bundlePriceMdl: number;
  standalonePriceMdl: number;
  savingsMdl: number;
  savingsBadge?: LocalizedText;
}

export const MATTRESS_OPTIONS: MattressOption[] = [
  {
    id: "none",
    name: {
      ru: "Без матраса",
      ro: "Fără saltea",
    },
    subtitle: {
      ru: "Только каркас кровати",
      ro: "Doar cadrul patului",
    },
    bundlePriceMdl: 0,
    standalonePriceMdl: 0,
    savingsMdl: 0,
  },
  {
    id: "classic",
    name: {
      ru: "Crispol Classic",
      ro: "Crispol Classic",
    },
    subtitle: {
      ru: "Пружинный блок, оптимальная жёсткость",
      ro: "Bloc cu arcuri, fermitate optimă",
    },
    bundlePriceMdl: 2000,
    standalonePriceMdl: 2300,
    savingsMdl: 300,
    savingsBadge: {
      ru: "Выгода 300 MDL в комплекте",
      ro: "Economie 300 MDL în set",
    },
  },
  {
    id: "comfort",
    name: {
      ru: "Crispol Comfort",
      ro: "Crispol Comfort",
    },
    subtitle: {
      ru: "Усиленный блок, повышенный комфорт",
      ro: "Bloc consolidat, confort sporit",
    },
    bundlePriceMdl: 2400,
    standalonePriceMdl: 2700,
    savingsMdl: 300,
    savingsBadge: {
      ru: "Выгода 300 MDL",
      ro: "Economie 300 MDL",
    },
  },
  {
    id: "prime",
    name: {
      ru: "Crispol Prime",
      ro: "Crispol Prime",
    },
    subtitle: {
      ru: "Максимальная ортопедическая поддержка",
      ro: "Susținere ortopedică maximă",
    },
    bundlePriceMdl: 2700,
    standalonePriceMdl: 3100,
    savingsMdl: 400,
    savingsBadge: {
      ru: "Выгода 400 MDL",
      ro: "Economie 400 MDL",
    },
  },
];

export interface ConfigurationPricing {
  basePriceMdl: number;
  mattressPriceMdl: number;
  mattressSavingsMdl: number;
  carryUpPriceMdl: number;
  assemblyUnitPriceMdl: number;
  assemblyPriceMdl: number;
  unitTotalMdl: number;
  hasDistanceDelivery: boolean;
  hasQuoteOptions: boolean;
}

const VALID_BED_SIZES: ReadonlySet<BedSizeOptionId> = new Set([
  "base",
  "180x200",
  "custom",
]);

const VALID_FABRIC_TIERS: ReadonlySet<FabricTierId> = new Set([
  "base",
  "anticlaw",
  "waterproof",
]);

const VALID_MATTRESS_IDS: ReadonlySet<MattressId> = new Set([
  "none",
  "classic",
  "comfort",
  "prime",
]);

const VALID_DELIVERY_CITIES: ReadonlySet<DeliveryCityId> = new Set([
  "chisinau",
  "balti",
  "other",
]);

export function getMattressById(id?: MattressId): MattressOption {
  return MATTRESS_OPTIONS.find((opt) => opt.id === id) ?? MATTRESS_OPTIONS[0];
}

export function clampCarryFloor(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return MIN_CARRY_FLOOR;
  return Math.min(MAX_CARRY_FLOOR, Math.max(MIN_CARRY_FLOOR, Math.round(num)));
}

export function getAssemblyPriceMdl(product: {
  category: ProductCategory;
  hasStorage?: boolean;
}): number {
  if (product.category === "beds" && product.hasStorage) {
    return BED_WITH_LIFT_ASSEMBLY_PRICE_MDL;
  }
  return product.category === "beds"
    ? BED_NO_LIFT_ASSEMBLY_PRICE_MDL
    : SOFA_ASSEMBLY_PRICE_MDL;
}

export function createDefaultConfiguration(product: {
  category: ProductCategory;
  defaultTextureId: FabricTextureId;
}): ProductConfiguration {
  return {
    ...(product.category === "beds" ? { bedSizeId: "base" as const } : {}),
    fabricTierId: product.defaultTextureId === "anticlaw" ? "anticlaw" : "base",
    mattressId: "none",
    deliveryCity: "chisinau",
    carryUpEnabled: false,
    carryUpFloor: 1,
    assemblyEnabled: false,
  };
}

export function sanitizeProductConfiguration(
  product: {
    category: ProductCategory;
    defaultTextureId: FabricTextureId;
  },
  raw?: Partial<ProductConfiguration>,
  textureId?: FabricTextureId
): ProductConfiguration {
  const defaults = createDefaultConfiguration(product);
  const isBed = product.category === "beds";

  const bedSizeId: BedSizeOptionId | undefined = isBed
    ? raw?.bedSizeId && VALID_BED_SIZES.has(raw.bedSizeId)
      ? raw.bedSizeId
      : defaults.bedSizeId
    : undefined;

  const customSizeNote =
    isBed && bedSizeId === "custom" && typeof raw?.customSizeNote === "string"
      ? raw.customSizeNote.trim().slice(0, 80) || undefined
      : undefined;

  const inferredTier: FabricTierId =
    raw?.fabricTierId && VALID_FABRIC_TIERS.has(raw.fabricTierId)
      ? raw.fabricTierId
      : textureId === "anticlaw"
      ? "anticlaw"
      : defaults.fabricTierId;

  const mattressId: MattressId =
    isBed && raw?.mattressId && VALID_MATTRESS_IDS.has(raw.mattressId)
      ? raw.mattressId
      : "none";

  const deliveryCity: DeliveryCityId =
    raw?.deliveryCity && VALID_DELIVERY_CITIES.has(raw.deliveryCity)
      ? raw.deliveryCity
      : "chisinau";

  const deliveryCityName =
    deliveryCity === "other" && typeof raw?.deliveryCityName === "string"
      ? raw.deliveryCityName.trim().slice(0, 80) || undefined
      : undefined;

  const carryUpEnabled = Boolean(raw?.carryUpEnabled);
  const carryUpFloor = carryUpEnabled ? clampCarryFloor(raw?.carryUpFloor) : 1;
  const assemblyEnabled = Boolean(raw?.assemblyEnabled);

  return {
    ...(bedSizeId ? { bedSizeId } : {}),
    ...(customSizeNote ? { customSizeNote } : {}),
    fabricTierId: inferredTier,
    mattressId,
    deliveryCity,
    ...(deliveryCityName ? { deliveryCityName } : {}),
    carryUpEnabled,
    carryUpFloor,
    assemblyEnabled,
  };
}

export function requiresQuote(category: ProductCategory, config: ProductConfiguration) {
  return config.fabricTierId !== "base" ||
    (category === "beds" &&
      (config.bedSizeId === "180x200" || config.bedSizeId === "custom"));
}

export function calculateConfigurationPricing(
  product: {
    priceMdl: number;
    category: ProductCategory;
    hasStorage?: boolean;
  },
  config: ProductConfiguration
): ConfigurationPricing {
  const basePriceMdl = Math.max(0, Math.round(product.priceMdl));
  const mattress =
    product.category === "beds"
      ? getMattressById(config.mattressId)
      : getMattressById("none");
  const mattressPriceMdl = mattress.bundlePriceMdl;
  const mattressSavingsMdl = mattress.savingsMdl;
  const carryUpPriceMdl = config.carryUpEnabled
    ? clampCarryFloor(config.carryUpFloor) * CARRY_UP_PRICE_PER_FLOOR_MDL
    : 0;
  const assemblyUnitPriceMdl = getAssemblyPriceMdl(product);
  const assemblyPriceMdl = config.assemblyEnabled ? assemblyUnitPriceMdl : 0;

  const unitTotalMdl =
    basePriceMdl + mattressPriceMdl + carryUpPriceMdl + assemblyPriceMdl;

  const hasDistanceDelivery = config.deliveryCity === "other";
  const hasQuoteOptions = requiresQuote(product.category, config);

  return {
    basePriceMdl,
    mattressPriceMdl,
    mattressSavingsMdl,
    carryUpPriceMdl,
    assemblyUnitPriceMdl,
    assemblyPriceMdl,
    unitTotalMdl,
    hasDistanceDelivery,
    hasQuoteOptions,
  };
}

function normalizeKeyToken(value?: string): string {
  return (value ?? "").trim().toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "-");
}

export function buildCartItemId(
  slug: string,
  textureId: FabricTextureId,
  colorId: FabricColorId,
  config: ProductConfiguration
): string {
  return [
    slug,
    config.fabricTierId,
    textureId,
    colorId,
    config.bedSizeId ?? "std",
    normalizeKeyToken(config.customSizeNote) || "0",
    config.mattressId,
    config.deliveryCity,
    normalizeKeyToken(config.deliveryCityName) || "0",
    config.carryUpEnabled ? `f${clampCarryFloor(config.carryUpFloor)}` : "f0",
    config.assemblyEnabled ? "a1" : "a0",
  ].join("__");
}

export function formatBedSizeLabel(
  product: { sleepingArea?: string; subCategory?: ProductSubCategory },
  config: ProductConfiguration,
  locale: Locale
): string {
  const isRo = locale === "ro";
  const sizeId = config.bedSizeId ?? "base";
  const isSingle = product.subCategory === "single";

  if (sizeId === "180x200") {
    return isRo ? "180 × 200 cm" : "180 × 200 см";
  }

  if (sizeId === "custom") {
    if (config.customSizeNote?.trim()) {
      return config.customSizeNote.trim();
    }
    return isSingle
      ? isRo
        ? "Altă dimensiune"
        : "Другой размер"
      : isRo
      ? "Single / Altă dimensiune"
      : "Односпальная / Другой размер";
  }

  if (isSingle && product.sleepingArea) {
    return formatDimension(product.sleepingArea, locale);
  }

  return isRo ? "160 × 200 cm" : "160 × 200 см";
}

export function formatFabricSummary(
  textureId: FabricTextureId,
  colorId: FabricColorId,
  fabricTierId: FabricTierId,
  locale: Locale
): string {
  const isRo = locale === "ro";
  const texture = getTextureById(textureId);
  const color = getColorById(colorId);

  if (fabricTierId === "waterproof") {
    return `Waterproof (+200 MDL/${isRo ? "m²" : "м²"}) · ${color.name[locale]}`;
  }

  if (fabricTierId === "anticlaw") {
    return `${isRo ? "Anti-gheare" : "Антикоготь"} · ${color.name[locale]}`;
  }

  return `${texture.shortName[locale]} · ${color.name[locale]}`;
}

export function formatDeliveryCityLabel(
  config: ProductConfiguration,
  locale: Locale
): string {
  const isRo = locale === "ro";
  if (config.deliveryCity === "chisinau") {
    return isRo ? "Chișinău" : "Кишинёв";
  }
  if (config.deliveryCity === "balti") {
    return isRo ? "Bălți" : "Бельцы";
  }
  return (
    config.deliveryCityName?.trim() ||
    (isRo ? "Alt oraș din Moldova" : "Другой город Молдовы")
  );
}
