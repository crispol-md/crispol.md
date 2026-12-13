export type Locale = "ru" | "ro";

export type ProductCategory = "sofas" | "beds";

export type ProductSubCategory = "straight" | "corner" | "double" | "single";

export type LocalizedText = {
  ru: string;
  ro: string;
};

export interface Product {
  slug: string;
  name: string;
  hidden?: boolean;
  category: ProductCategory;
  subCategory: ProductSubCategory;
  priceMdl: number;
  featured: boolean;
  dimensions: string;
  sleepingArea: string;
  headboardHeight?: string;
  mechanism: LocalizedText;
  hasStorage: boolean;
  storageDescription: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: {
    ru: string[];
    ro: string[];
  };
  renders: string[];
  youtubeUrl: string;
  youtubeId: string;
  defaultTextureId: FabricTextureId;
  defaultColorId: FabricColorId;
}

export type CatalogProduct = Product;

export type FabricTextureId = "velour" | "boucle" | "rogozhka" | "anticlaw";

export interface FabricTexture {
  id: FabricTextureId;
  name: LocalizedText;
  shortName: LocalizedText;
  specBadge: string;
  description: LocalizedText;
  careNote: LocalizedText;
  image: string;
}

export type FabricColorId =
  | "white"
  | "ivory"
  | "sand"
  | "oat"
  | "cappuccino"
  | "caramel"
  | "terracotta"
  | "coffee"
  | "chocolate"
  | "powder-pink"
  | "turquoise"
  | "deep-blue"
  | "sage"
  | "olive"
  | "light-gray"
  | "graphite";

export interface FabricColor {
  id: FabricColorId;
  hex: string;
  name: LocalizedText;
  family: LocalizedText;
}

export type BedSizeOptionId = "base" | "180x200" | "custom";

export type FabricTierId = "base" | "anticlaw" | "waterproof";

export type MattressId = "none" | "classic" | "comfort" | "prime";

export type DeliveryCityId = "chisinau" | "balti" | "other";

export interface ProductConfiguration {
  bedSizeId?: BedSizeOptionId;
  customSizeNote?: string;
  fabricTierId: FabricTierId;
  mattressId: MattressId;
  deliveryCity: DeliveryCityId;
  deliveryCityName?: string;
  carryUpEnabled: boolean;
  carryUpFloor: number;
  assemblyEnabled: boolean;
}

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  priceMdl: number;
  basePriceMdl?: number;
  image: string;
  category: ProductCategory;
  subCategory?: ProductSubCategory;
  hasStorage?: boolean;
  dimensions?: string;
  sleepingArea?: string;
  textureId: FabricTextureId;
  colorId: FabricColorId;
  quantity: number;
  config?: ProductConfiguration;
}

export type ContactMethod = "telegram" | "phone" | "whatsapp" | "viber";

export interface OrderItemInput {
  slug: string;
  textureId: FabricTextureId;
  colorId: FabricColorId;
  quantity: number;
  config?: Partial<ProductConfiguration>;
}

export interface OrderPayload {
  type: "cart" | "quick-book" | "consultation" | "callback" | "bot";
  locale: Locale;
  customer: {
    name: string;
    phone: string;
    contactMethod: ContactMethod;
    address?: string;
    comment?: string;
    telegramUsername?: string;
    telegramChatId?: number;
  };
  items: OrderItemInput[];
}

export interface OrderResponse {
  ok: boolean;
  orderId: string;
  totalMdl: number;
  receivedAt: string;
  error?: string;
}

export interface CatalogCardItem {
  slug: string;
  name: string;
  category: ProductCategory;
  priceMdl: number;
  featured: boolean;
  dimensions: string;
  sleepingArea: string;
  hasStorage: boolean;
  defaultTextureId: FabricTextureId;
  defaultColorId: FabricColorId;
  primaryRender: string;
  secondaryRender?: string;
  searchText: string;
}

export interface VideoFeaturedItem {
  slug: string;
  name: string;
  category: ProductCategory;
  priceMdl: number;
  youtubeId: string;
  posterImage: string;
}

export interface TestimonialProductMeta {
  slug: string;
  name: string;
  category: ProductCategory;
  priceMdl: number;
}
