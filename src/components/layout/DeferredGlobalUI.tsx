"use client";

import React, { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useApp } from "@/context/AppProviders";

const CartDrawer = dynamic(
  () => import("@/components/commerce/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false }
);

const QuickBookModal = dynamic(
  () => import("@/components/commerce/QuickBookModal").then((m) => m.QuickBookModal),
  { ssr: false }
);

const GlobalGlassCursor = dynamic(
  () => import("@/components/ui/GlobalGlassCursor").then((m) => m.GlobalGlassCursor),
  { ssr: false }
);

function subscribePointerCapable(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const fineMq = window.matchMedia("(pointer: fine)");
  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  fineMq.addEventListener("change", cb);
  reducedMq.addEventListener("change", cb);
  return () => {
    fineMq.removeEventListener("change", cb);
    reducedMq.removeEventListener("change", cb);
  };
}

function getPointerCapableSnapshot() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerPointerCapableSnapshot() {
  return false;
}

/**
 * Loads CartDrawer, QuickBookModal, and Desktop Glass Cursor lazily only when
 * opened or on fine-pointer desktop devices, with zero initial JS cost on mobile.
 */
export function DeferredGlobalUI() {
  const { isCartOpen, quickBook } = useApp();
  const [cartActivated, setCartActivated] = useState(false);
  const [quickBookActivated, setQuickBookActivated] = useState(false);

  if (isCartOpen && !cartActivated) {
    setCartActivated(true);
  }
  if (quickBook.isOpen && !quickBookActivated) {
    setQuickBookActivated(true);
  }

  const pointerCapable = useSyncExternalStore(
    subscribePointerCapable,
    getPointerCapableSnapshot,
    getServerPointerCapableSnapshot
  );

  return (
    <>
      {cartActivated && <CartDrawer />}
      {quickBookActivated && <QuickBookModal />}
      {pointerCapable && <GlobalGlassCursor />}
    </>
  );
}
