"use client";

import React, { useState } from "react";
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

  return (
    <>
      {cartActivated && <CartDrawer />}
      {quickBookActivated && <QuickBookModal />}
    </>
  );
}
