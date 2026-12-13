"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type {
  CartItem,
  FabricColorId,
  FabricTextureId,
  Locale,
  ProductCategory,
  ProductConfiguration,
  ProductSubCategory,
} from "@/types/catalog";
import {
  buildCartItemId,
  calculateConfigurationPricing,
  sanitizeProductConfiguration,
} from "@/data/configurator";
import { localizePath } from "@/lib/format";

const CART_STORAGE_KEY = "crispol_cart_v1";
const EMPTY_CART: CartItem[] = [];

let cachedRawCart: string | null = null;
let cachedParsedCart: CartItem[] = EMPTY_CART;
const cartListeners = new Set<() => void>();

function notifyCartListeners() {
  for (const listener of cartListeners) {
    listener();
  }
}

function subscribeCart(callback: () => void) {
  cartListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CART_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    cartListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRawCart) {
      return cachedParsedCart;
    }
    cachedRawCart = raw;
    if (!raw) {
      cachedParsedCart = EMPTY_CART;
      return cachedParsedCart;
    }
    const parsed = JSON.parse(raw);
    cachedParsedCart = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedParsedCart;
  } catch {
    return EMPTY_CART;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function writeCartStorage(nextItems: CartItem[]) {
  const serialized = JSON.stringify(nextItems);
  cachedRawCart = serialized;
  cachedParsedCart = nextItems;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors in restricted modes
  }
  notifyCartListeners();
}

export interface CartProductInput {
  slug: string;
  name: string;
  priceMdl: number;
  category: ProductCategory;
  subCategory?: ProductSubCategory;
  hasStorage?: boolean;
  dimensions?: string;
  sleepingArea?: string;
  defaultTextureId: FabricTextureId;
  defaultColorId: FabricColorId;
  renders?: string[];
  primaryRender?: string;
  image?: string;
}

interface QuickBookState {
  isOpen: boolean;
  mode: "quick-book" | "consult";
  product?: CartProductInput;
  textureId?: FabricTextureId;
  colorId?: FabricColorId;
  config?: ProductConfiguration;
}

interface AppContextValue {
  locale: Locale;
  switchLocale: (target: Locale) => void;
  items: CartItem[];
  totalCount: number;
  totalMdl: number;
  addItem: (
    product: CartProductInput,
    options?: {
      textureId?: FabricTextureId;
      colorId?: FabricColorId;
      config?: Partial<ProductConfiguration>;
      quantity?: number;
      openDrawer?: boolean;
    }
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickBook: QuickBookState;
  openQuickBook: (
    product: CartProductInput,
    textureId?: FabricTextureId,
    colorId?: FabricColorId,
    config?: Partial<ProductConfiguration>
  ) => void;
  openConsultation: (
    textureId?: FabricTextureId,
    colorId?: FabricColorId
  ) => void;
  closeQuickBook: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();

  const pathnameLocale: Locale =
    pathname === "/ro" || pathname.startsWith("/ro/") ? "ro" : "ru";

  const [pendingNav, setPendingNav] = useState<{
    target: Locale;
    fromPath: string;
  } | null>(null);

  const locale: Locale =
    pendingNav && pathname === pendingNav.fromPath
      ? pendingNav.target
      : pathnameLocale;

  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  const [isCartOpen, setCartOpen] = useState(false);
  const [quickBook, setQuickBook] = useState<QuickBookState>({
    isOpen: false,
    mode: "consult",
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const switchLocale = useCallback(
    (target: Locale) => {
      if (target === locale) return;
      setPendingNav({ target, fromPath: pathname });
      const targetPath = localizePath(pathname, target);
      const search = typeof window !== "undefined" ? window.location.search : "";
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      router.push(`${targetPath}${search}${hash}`);
    },
    [locale, pathname, router]
  );

  const addItem = useCallback(
    (
      product: CartProductInput,
      options?: {
        textureId?: FabricTextureId;
        colorId?: FabricColorId;
        config?: Partial<ProductConfiguration>;
        quantity?: number;
        openDrawer?: boolean;
      }
    ) => {
      const textureId = options?.textureId ?? product.defaultTextureId;
      const colorId = options?.colorId ?? product.defaultColorId;
      const normalizedConfig = sanitizeProductConfiguration(
        product,
        options?.config,
        textureId
      );
      const pricing = calculateConfigurationPricing(product, normalizedConfig);
      const quantity = Math.max(1, options?.quantity ?? 1);
      const id = buildCartItemId(
        product.slug,
        textureId,
        colorId,
        normalizedConfig
      );
      const image = product.image ?? product.renders?.[0] ?? product.primaryRender ?? "";

      const current = getCartSnapshot();
      const existing = current.find((item) => item.id === id);
      const next = existing
        ? current.map((item) =>
            item.id === id
              ? {
                  ...item,
                  priceMdl: pricing.unitTotalMdl,
                  basePriceMdl: pricing.basePriceMdl,
                  config: normalizedConfig,
                  quantity: item.quantity + quantity,
                }
              : item
          )
        : [
            ...current,
            {
              id,
              slug: product.slug,
              name: product.name,
              priceMdl: pricing.unitTotalMdl,
              basePriceMdl: pricing.basePriceMdl,
              image,
              category: product.category,
              subCategory: product.subCategory,
              hasStorage: product.hasStorage,
              dimensions: product.dimensions,
              sleepingArea: product.sleepingArea,
              textureId,
              colorId,
              quantity,
              config: normalizedConfig,
            },
          ];

      writeCartStorage(next);

      if (options?.openDrawer !== false) {
        setCartOpen(true);
      }
    },
    []
  );

  const removeItem = useCallback((itemId: string) => {
    const current = getCartSnapshot();
    writeCartStorage(current.filter((item) => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    const current = getCartSnapshot();
    if (quantity <= 0) {
      writeCartStorage(current.filter((item) => item.id !== itemId));
      return;
    }
    writeCartStorage(
      current.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    writeCartStorage(EMPTY_CART);
  }, []);

  const openQuickBook = useCallback(
    (
      product: CartProductInput,
      textureId?: FabricTextureId,
      colorId?: FabricColorId,
      config?: Partial<ProductConfiguration>
    ) => {
      const resolvedTexture = textureId ?? product.defaultTextureId;
      const resolvedColor = colorId ?? product.defaultColorId;
      const normalizedConfig = sanitizeProductConfiguration(
        product,
        config,
        resolvedTexture
      );
      setQuickBook({
        isOpen: true,
        mode: "quick-book",
        product,
        textureId: resolvedTexture,
        colorId: resolvedColor,
        config: normalizedConfig,
      });
    },
    []
  );

  const openConsultation = useCallback(
    (textureId?: FabricTextureId, colorId?: FabricColorId) => {
      setQuickBook({
        isOpen: true,
        mode: "consult",
        textureId,
        colorId,
      });
    },
    []
  );

  const closeQuickBook = useCallback(() => {
    setQuickBook((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalMdl = useMemo(
    () => items.reduce((sum, item) => sum + item.priceMdl * item.quantity, 0),
    [items]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      switchLocale,
      items,
      totalCount,
      totalMdl,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isCartOpen,
      setCartOpen,
      quickBook,
      openQuickBook,
      openConsultation,
      closeQuickBook,
    }),
    [
      locale,
      switchLocale,
      items,
      totalCount,
      totalMdl,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isCartOpen,
      quickBook,
      openQuickBook,
      openConsultation,
      closeQuickBook,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}
