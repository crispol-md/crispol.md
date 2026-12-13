"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Minus, Plus, Send, ShoppingBag, Trash2, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import {
  calculateConfigurationPricing,
  formatBedSizeLabel,
  formatDeliveryCityLabel,
  formatFabricSummary,
  getMattressById,
  sanitizeProductConfiguration,
} from "@/data/configurator";
import { getColorById } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, localizePath } from "@/lib/format";
import {
  buildTelegramOrderUrl,
  buildWhatsAppOrderUrl,
  type OrderLinkSummaryInput,
} from "@/lib/order-links";
import { useAnimatedPresence } from "@/lib/use-animated-presence";
import type { ContactMethod, OrderPayload, OrderResponse } from "@/types/catalog";

const CONTACT_METHODS: ContactMethod[] = ["whatsapp", "telegram", "viber", "phone"];

export function CartDrawer() {
  const {
    locale,
    items,
    totalCount,
    totalMdl,
    updateQuantity,
    removeItem,
    clearCart,
    isCartOpen,
    setCartOpen,
  } = useApp();
  const t = UI_COPY[locale];
  const cfg = t.product.configurator;
  const { mounted, isClosing } = useAnimatedPresence(isCartOpen, 320);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("whatsapp");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmed, setConfirmed] = useState<{
    response: OrderResponse;
    summaryPayload: OrderLinkSummaryInput;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, setCartOpen]);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  const handleClose = () => {
    setCartOpen(false);
    if (confirmed) {
      setTimeout(() => setConfirmed(null), 250);
    }
  };

  const hasAnyDistanceDelivery = items.some(
    (item) => item.config?.deliveryCity === "other"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 6) {
      setErrorMsg(t.cart.validationError);
      return;
    }

    const payload: OrderPayload = {
      type: "cart",
      locale,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        contactMethod,
        address: address.trim() || undefined,
        comment: comment.trim() || undefined,
      },
      items: items.map((item) => ({
        slug: item.slug,
        textureId: item.textureId,
        colorId: item.colorId,
        quantity: item.quantity,
        ...(item.config ? { config: item.config } : {}),
      })),
    };

    const summaryPayload: OrderLinkSummaryInput = {
      locale,
      customer: payload.customer,
      items: items.map((item) => ({
        slug: item.slug,
        name: item.name,
        category: item.category,
        subCategory: item.subCategory,
        hasStorage: item.hasStorage,
        sleepingArea: item.sleepingArea,
        basePriceMdl: item.basePriceMdl ?? item.priceMdl,
        priceMdl: item.priceMdl,
        textureId: item.textureId,
        colorId: item.colorId,
        quantity: item.quantity,
        config: item.config,
      })),
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as OrderResponse;
      if (!res.ok || !data.ok) {
        setErrorMsg(t.cart.submitError);
        return;
      }
      setConfirmed({ response: data, summaryPayload });
      clearCart();
      setComment("");
    } catch {
      setErrorMsg(t.cart.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) return null;

  const catalogHref = localizePath("/catalog", locale);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end sm:p-3"
      role="dialog"
      aria-modal="true"
    >
      {/* Dimmed Blurred Backdrop Matching Liquid Glass Mobile Menu */}
      <div
        data-cart-backdrop
        onClick={handleClose}
        className={`fixed inset-0 bg-[#0F0F0F]/48 backdrop-blur-[8px] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isClosing ? "opacity-0" : "crispol-fade-in opacity-100"
        }`}
      />

      {/* Smoked Translucent Liquid Glass Drawer Sheet */}
      <aside
        data-cart-drawer
        className={`glass-menu-sheet relative z-10 m-2 flex h-[calc(100%-16px)] w-[calc(100%-16px)] max-w-[480px] flex-col overflow-hidden rounded-[26px] transition-[transform,opacity] duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:m-0 sm:h-full sm:w-full sm:rounded-[28px] ${
          isClosing
            ? "translate-x-10 scale-[0.98] opacity-0"
            : "crispol-slide-next translate-x-0 scale-100 opacity-100"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#EFE3DA]" />
            <h2 className="font-display text-[20px] font-medium tracking-[-0.02em] text-white">
              {t.cart.title}
            </h2>
            {totalCount > 0 && (
              <span className="font-mono-tech rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[12px] text-white">
                {totalCount}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t.nav.close}
            className="glass-menu-tile inline-flex h-10 w-10 items-center justify-center rounded-full text-white active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          {confirmed ? (
            <div className="glass-menu-tile rounded-[22px] p-6 text-center text-white">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-[#9A6344]/40 text-white shadow-inner">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-[24px] font-medium tracking-[-0.02em] text-white">
                {t.cart.successTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                {t.cart.successSubtitle}
              </p>
              <div className="mt-4 rounded-[16px] border border-white/20 bg-white/10 px-4 py-3">
                <span className="font-mono-tech block text-[11px] tracking-wider text-white/70 uppercase">
                  {t.cart.orderNumber}
                </span>
                <span className="font-mono-tech mt-1 block text-[16px] font-medium text-white">
                  {confirmed.response.orderId} · {formatPriceMdl(confirmed.response.totalMdl)}
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppOrderUrl(
                    confirmed.response.orderId,
                    confirmed.summaryPayload,
                    confirmed.response.totalMdl
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-white inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.cart.sendWhatsApp}
                </a>
                <a
                  href={buildTelegramOrderUrl(
                    confirmed.response.orderId,
                    confirmed.summaryPayload,
                    confirmed.response.totalMdl
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-menu-tile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium text-white active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  {t.cart.sendTelegramOrder}
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-1 inline-flex min-h-[40px] items-center justify-center text-[13px] font-medium text-white/75 hover:text-white"
                >
                  {t.cart.closeAndContinue}
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="glass-menu-tile flex h-16 w-16 items-center justify-center rounded-full text-[#EFE3DA]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-[22px] font-medium text-white">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-white/78">
                {t.cart.emptySubtitle}
              </p>
              <Link
                href={catalogHref}
                onClick={handleClose}
                className="glass-btn-white mt-6 inline-flex min-h-[46px] items-center rounded-full px-6 text-[14px] font-medium active:scale-[0.98]"
              >
                {t.cart.goToCatalog}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Frosted Glass Items List with Full Configuration Breakdown */}
              <ul className="space-y-3">
                {items.map((item) => {
                  const color = getColorById(item.colorId);
                  const normalizedConfig = sanitizeProductConfiguration(
                    {
                      category: item.category,
                      defaultTextureId: item.textureId,
                    },
                    item.config,
                    item.textureId
                  );
                  const basePrice = item.basePriceMdl ?? item.priceMdl;
                  const pricing = calculateConfigurationPricing(
                    {
                      priceMdl: basePrice,
                      category: item.category,
                      hasStorage: item.hasStorage,
                    },
                    normalizedConfig
                  );
                  const mattress = getMattressById(normalizedConfig.mattressId);
                  const isBed = item.category === "beds";
                  const bedSizeLabel = isBed
                    ? formatBedSizeLabel(
                        {
                          sleepingArea: item.sleepingArea,
                          subCategory: item.subCategory,
                        },
                        normalizedConfig,
                        locale
                      )
                    : undefined;
                  const fabricLabel = formatFabricSummary(
                    item.textureId,
                    item.colorId,
                    normalizedConfig.fabricTierId,
                    locale
                  );
                  const cityLabel = formatDeliveryCityLabel(
                    normalizedConfig,
                    locale
                  );

                  return (
                    <li
                      key={item.id}
                      data-cart-item={item.slug}
                      className="glass-menu-tile rounded-[20px] p-3.5 text-white"
                    >
                      <div className="flex gap-3.5">
                        <Link
                          href={localizePath(`/catalog/${item.slug}`, locale)}
                          onClick={handleClose}
                          className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[14px] bg-white/10 ring-1 ring-white/25"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={localizePath(`/catalog/${item.slug}`, locale)}
                              onClick={handleClose}
                              className="font-display truncate text-[16px] font-medium text-white hover:text-[#EFE3DA]"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={t.cart.remove}
                              className="rounded-full p-1 text-white/60 transition-colors hover:bg-white/12 hover:text-white"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-1 flex items-center gap-1.5 text-[12px] text-white/85">
                            <span
                              className="h-3 w-3 shrink-0 rounded-full border border-white/45"
                              style={{ backgroundColor: color.hex }}
                            />
                            <span className="truncate">{fabricLabel}</span>
                          </div>

                          <div className="mt-2 space-y-0.5 text-[11.5px] leading-snug text-white/75">
                            <p>
                              {t.cart.detailBase}: {formatPriceMdl(basePrice)}
                            </p>
                            {bedSizeLabel && (
                              <p>
                                {t.cart.detailSize}: {bedSizeLabel}
                              </p>
                            )}
                            {isBed && (
                              <p>
                                {t.cart.detailMattress}: {mattress.name[locale]}
                                {pricing.mattressPriceMdl > 0
                                  ? ` (+${formatPriceMdl(pricing.mattressPriceMdl)})`
                                  : ""}
                              </p>
                            )}
                            <p>
                              {t.cart.detailDelivery}: {cityLabel}{" "}
                              {pricing.hasDistanceDelivery
                                ? `(${cfg.cityOtherBadge})`
                                : `(${cfg.cityChisinauBadge})`}
                            </p>
                            <p>
                              {t.cart.detailCarryUp}:{" "}
                              {normalizedConfig.carryUpEnabled
                                ? `${normalizedConfig.carryUpFloor} ${t.cart.floorShort} (+${formatPriceMdl(
                                    pricing.carryUpPriceMdl
                                  )})`
                                : `${cfg.carryUpOffTitle} (0 MDL)`}
                            </p>
                            <p>
                              {t.cart.detailAssembly}:{" "}
                              {normalizedConfig.assemblyEnabled
                                ? `${cfg.assemblyOnTitle} (+${formatPriceMdl(
                                    pricing.assemblyPriceMdl
                                  )})`
                                : `${cfg.assemblyOffTitle} (0 MDL)`}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-full border border-white/22 bg-white/10 p-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="-"
                                className="flex h-7 w-7 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20 active:scale-90"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="font-mono-tech min-w-7 text-center text-[13px] font-medium text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="+"
                                className="flex h-7 w-7 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20 active:scale-90"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="font-mono-tech text-[14.5px] font-semibold text-[#EFE3DA]">
                              {formatPriceMdl(item.priceMdl * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Frosted Glass Checkout Form (No Online Card Payment) */}
              <form
                onSubmit={handleSubmit}
                className="rounded-[22px] border border-white/24 bg-white/10 p-4 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.34)] sm:p-5"
              >
                <h3 className="font-display text-[17px] font-medium text-white">
                  {t.cart.formTitle}
                </h3>

                <div className="mt-3.5 space-y-3">
                  <div>
                    <label className="mb-1 block text-[12px] font-medium text-white/80">
                      {t.cart.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.cart.namePlaceholder}
                      className="min-h-[44px] w-full rounded-[14px] border border-white/22 bg-white/12 px-3.5 text-[14px] text-white caret-[#EFE3DA] outline-none transition-colors placeholder:text-white/45 focus:border-white/65 focus:bg-white/18"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-medium text-white/80">
                      {t.cart.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.cart.phonePlaceholder}
                      className="font-mono-tech min-h-[44px] w-full rounded-[14px] border border-white/22 bg-white/12 px-3.5 text-[14px] text-white caret-[#EFE3DA] outline-none transition-colors placeholder:text-white/45 focus:border-white/65 focus:bg-white/18"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-medium text-white/80">
                      {t.cart.addressLabel}
                    </label>
                    <input
                      type="text"
                      data-cart-address-input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.cart.addressPlaceholder}
                      className="min-h-[44px] w-full rounded-[14px] border border-white/22 bg-white/12 px-3.5 text-[14px] text-white caret-[#EFE3DA] outline-none transition-colors placeholder:text-white/45 focus:border-white/65 focus:bg-white/18"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block text-[12px] font-medium text-white/80">
                      {t.cart.contactLabel}
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {CONTACT_METHODS.map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setContactMethod(method)}
                          className={`min-h-[38px] rounded-full px-2 text-[12px] font-medium transition-all active:scale-95 ${
                            contactMethod === method
                              ? "glass-btn-white"
                              : "glass-menu-tile text-white/85"
                          }`}
                        >
                          {t.contactMethods[method]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-medium text-white/80">
                      {t.cart.commentLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={t.cart.commentPlaceholder}
                      className="w-full rounded-[14px] border border-white/22 bg-white/12 px-3.5 py-2.5 text-[14px] text-white caret-[#EFE3DA] outline-none transition-colors placeholder:text-white/45 focus:border-white/65 focus:bg-white/18"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="mt-3 text-[13px] font-medium text-[#EFE3DA]">
                    {errorMsg}
                  </p>
                )}

                <div className="mt-4 border-t border-white/15 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] text-white/80">{t.cart.totalLabel}</span>
                    <div className="text-right">
                      <span
                        data-cart-total
                        className="font-mono-tech text-[22px] font-semibold text-white"
                      >
                        {formatPriceMdl(totalMdl)}
                      </span>
                      {hasAnyDistanceDelivery && (
                        <span className="block text-[11.5px] text-[#EFE3DA]">
                          {t.cart.distanceNote}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-snug text-white/75">
                    {t.cart.paymentNote}
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="glass-btn-white mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-[14px] font-medium transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
                  >
                    {submitting ? t.cart.submitting : t.cart.submitOrder}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
