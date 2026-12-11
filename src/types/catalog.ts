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
  | "ivory"
  | "sand"
  | "oat"
  | "terracotta"
  | "caramel"
  | "chocolate"
  | "olive"
  | "sage"
  | "graphite"
  | "deep-blue";

export interface FabricColor {
  id: FabricColorId;
  hex: string;
  name: LocalizedText;
  family: LocalizedText;
}

export interface CartItem {
  id: string; // slug + textureId + colorId
  slug: string;
  name: string;
  priceMdl: number;
  image: string;
  category: ProductCategory;
  textureId: FabricTextureId;
  colorId: FabricColorId;
  quantity: number;
}

export type ContactMethod = "telegram" | "phone" | "whatsapp" | "viber";

export interface OrderItemInput {
  slug: string;
  textureId: FabricTextureId;
  colorId: FabricColorId;
  quantity: number;
}

export interface OrderPayload {
  type: "cart" | "quick-book" | "consultation" | "callback" | "bot";
  locale: Locale;
  customer: {
    name: string;
    phone: string;
    contactMethod: ContactMethod;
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
