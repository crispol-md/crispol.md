"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Minus, Plus, Send, ShoppingBag, Trash2, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import {
  calculateConfigurationPricing,
  requiresQuote,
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
import { useCheckoutDialog } from "@/lib/use-checkout-dialog";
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
    addItem,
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
  const [removed,setRemoved]=useState<(typeof items)[number] | null>(null);
  function remove(item:(typeof items)[number]){
    setRemoved(item);
    removeItem(item.id);
  }
  function restore(){
    if(!removed) return;
    const {textureId,colorId,quantity,config}=removed;
    addItem({...removed,priceMdl:removed.basePriceMdl??removed.priceMdl,defaultTextureId:textureId,defaultColorId:colorId},
      {textureId,colorId,quantity,config,openDrawer:false});
    setRemoved(null);
  }
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmed, setConfirmed] = useState<{
    response: OrderResponse;
    summaryPayload: OrderLinkSummaryInput;
    quote: boolean;
    distance: boolean;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        setRemoved(null);
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, setCartOpen]);

  const dialogRef = useCheckoutDialog(isCartOpen);

  const handleClose = () => {
    setRemoved(null);
    setCartOpen(false);
    if (confirmed) {
      setTimeout(() => setConfirmed(null), 250);
    }
  };

  const hasQuote = items.some(item => item.config && requiresQuote(item.category, item.config));
  const cities = new Set(items.map(({ config }) =>
    config?.deliveryCity === "other" ? "other-" + config.deliveryCityName?.trim().toLowerCase() : config?.deliveryCity
  ));
  const hasAnyDistanceDelivery = items.some(
    (item) => item.config?.deliveryCity === "other"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 6) {
      const invalidName=name.trim().length<2;
      setErrorMsg(invalidName ? (locale==="ro"?"Scrie cel puțin două caractere pentru nume.":"Укажите имя, минимум два символа.") : (locale==="ro"?"Verifică numărul de telefon. Sunt necesare cel puțin 6 cifre.":"Проверьте телефон. Нужно не менее 6 цифр."));
      document.getElementById(invalidName?"cart-name":"cart-phone")?.focus();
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
      setRemoved(null);
      setConfirmed({
        response: data,
        summaryPayload,
        quote: hasQuote,
        distance: hasAnyDistanceDelivery,
      });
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
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
    >
      <div
        data-cart-backdrop
        onClick={handleClose}
        className={`fixed inset-0 bg-[#0F0F0F]/48 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isClosing ? "opacity-0" : "crispol-fade-in opacity-100"
        }`}
      />

      <aside
        data-closing={isClosing}
        data-cart-drawer
        className="checkout-sheet sig-fields relative z-10 m-2 flex h-[calc(100%-16px)] w-[calc(100%-16px)] max-w-[560px] flex-col overflow-hidden rounded-[26px] sm:m-0 sm:h-full sm:w-full sm:rounded-[28px]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-300 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#80472a]" />
            <h2 id="cart-title" className="font-display text-[20px] font-medium tracking-[-0.02em] text-stone-900">
              {t.cart.title}
            </h2>
            {totalCount > 0 && (
              <span className="font-mono-tech rounded-full border border-stone-300 bg-white px-2.5 py-0.5 text-[13px] text-stone-900">
                {totalCount}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t.nav.close}
            className="glass-card-light inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-900 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {removed && !confirmed && (
          <div className="undo-item sig-motion" role="status">
            <span>{removed.name} · {locale==="ro"?"Eliminat din coș":"Удалено из корзины"}</span>
            <button type="button" onClick={restore}>{locale==="ro"?"Restabilește":"Вернуть"}</button>
          </div>
        )}
        {/* Body */}
        <div className="no-scrollbar min-h-0 overscroll-contain flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          {confirmed ? (
            <div className="glass-card-light rounded-[22px] p-6 text-center text-stone-900">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-stone-300 bg-[#9A6344]/40 text-stone-900 shadow-inner">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-[24px] font-medium tracking-[-0.02em] text-stone-900">
                {t.cart.successTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-stone-600">
                {t.cart.successSubtitle}
              </p>
              <div className="mt-4 rounded-[16px] border border-stone-300 bg-white px-4 py-3">
                <span className="font-mono-tech block text-[11px] tracking-wider text-stone-600 uppercase">
                  {t.cart.orderNumber}
                </span>
                <span className="font-mono-tech mt-1 block text-[16px] font-medium text-stone-900">
                  {confirmed.response.orderId} · {formatPriceMdl(confirmed.response.totalMdl)}
                </span>
              </div>
              {confirmed.quote && <p className="mt-2 text-sm text-[#80472a]">{cfg.quoteNote}</p>}
              {confirmed.distance && <p className="mt-2 text-sm text-[#80472a]">{t.cart.distanceNote}</p>}

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppOrderUrl(
                    confirmed.response.orderId,
                    confirmed.summaryPayload,
                    confirmed.response.totalMdl
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn-dark inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium active:scale-[0.98]"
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
                  className="glass-card-light inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium text-stone-900 active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  {t.cart.sendTelegramOrder}
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-1 inline-flex min-h-[40px] items-center justify-center text-[13px] font-medium text-stone-600 hover:text-stone-900"
                >
                  {t.cart.closeAndContinue}
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="glass-card-light flex h-16 w-16 items-center justify-center rounded-full text-[#80472a]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-[22px] font-medium text-stone-900">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-stone-600">
                {t.cart.emptySubtitle}
              </p>
              <Link
                href={catalogHref}
                onClick={handleClose}
                className="glass-btn-dark mt-6 inline-flex min-h-[46px] items-center rounded-full px-6 text-[14px] font-medium active:scale-[0.98]"
              >
                {t.cart.goToCatalog}
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <section className="sig-basket">
                <div>
                  <span>{hasQuote || hasAnyDistanceDelivery ? cfg.knownAmount : t.cart.totalLabel}</span>
                  <strong key={totalMdl} className="price-change">{formatPriceMdl(totalMdl)}</strong>
                </div>
                <button type="button" className="sig-button" onClick={()=>{
                  const input=document.getElementById("cart-name");
                  input?.focus({preventScroll:true});
                  const form=input?.closest("form");
                  const body=form?.closest(".no-scrollbar");
                  if(body && form) body.scrollBy({top:form.getBoundingClientRect().top-body.getBoundingClientRect().top-12,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
                }}>{locale==="ro"?"Date de contact":"К оформлению"} ↓</button>
                {hasQuote && <p>{cfg.quoteNote}</p>}
                {hasAnyDistanceDelivery && <p>{t.cart.distanceNote}</p>}
              </section>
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
                      className="glass-card-light rounded-[20px] p-3.5 text-stone-900"
                    >
                      <div className="flex gap-3.5">
                        <Link
                          href={localizePath(`/catalog/${item.slug}`, locale)}
                          onClick={handleClose}
                          className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[14px] bg-white ring-1 ring-stone-300"
                        >
                          <Image
                            src={"/media/catalog/cutouts/"+item.slug+".webp"}
                            alt={item.name}
                            fill
                            sizes="(max-width:639px) 90vw, 165px"
                            className="object-contain p-2"
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={localizePath(`/catalog/${item.slug}`, locale)}
                              onClick={handleClose}
                              className="font-display break-words text-[16px] font-medium text-stone-900 hover:text-[#80472a]"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => remove(item)}
                              aria-label={t.cart.remove+" "+item.name}
                              className="rounded-full p-2 text-stone-600 transition-colors hover:bg-white hover:text-stone-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-1 flex items-center gap-1.5 text-[13px] text-stone-600">
                            <span
                              className="h-3 w-3 shrink-0 rounded-full border border-stone-300"
                              style={{ backgroundColor: color.hex }}
                            />
                            <span className="break-words">{fabricLabel}</span>
                          </div>

                          <div className="mt-2 space-y-0.5 text-[14px] leading-snug text-stone-600">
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

                          {pricing.hasQuoteOptions && <p className="mt-2 text-sm text-[#80472a]">{cfg.quoteShort}</p>}
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-full border border-stone-300 bg-white p-0.5">
                              <button
                                type="button"
                                onClick={() => item.quantity===1 ? remove(item) : updateQuantity(item.id, item.quantity - 1)}
                                aria-label={locale==="ro"?"Scade cantitatea":"Уменьшить количество"}
                                className="flex h-10 w-10 items-center justify-center rounded-full text-stone-900 transition-colors hover:bg-white active:scale-90"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span key={item.quantity} className="price-change font-mono-tech min-w-7 text-center text-[13px] font-medium text-stone-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label={locale==="ro"?"Crește cantitatea":"Увеличить количество"}
                                className="flex h-10 w-10 items-center justify-center rounded-full text-stone-900 transition-colors hover:bg-white active:scale-90"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="font-mono-tech text-[14.5px] font-semibold text-[#80472a]">
                              {formatPriceMdl(item.priceMdl * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <form
                onSubmit={handleSubmit}
                className="rounded-[22px] border border-stone-300 bg-white p-4 text-stone-900 shadow-[inset_0_1px_1px_rgba(255,255,255,0.34)] sm:p-5"
              >
                <h3 className="font-display text-[17px] font-medium text-stone-900">
                  {t.cart.formTitle}
                </h3>

                {cities.size > 1 && (
                  <p className="mt-2 text-sm text-[#80472a]">
                    {locale === "ro" ? "Ai ales localități diferite. Precizează adresa pentru fiecare model în comentariu."
                      : "В корзине разные города. Уточните адрес для каждой модели в комментарии."}
                  </p>
                )}
                <div className="mt-3.5 space-y-3">
                  <div>
                    <label htmlFor="cart-name" className="mb-1 block text-[13px] font-medium text-stone-600">
                      {t.cart.nameLabel} *
                    </label>
                    <input id="cart-name" autoComplete="name" aria-describedby={errorMsg ? "cart-error" : undefined}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.cart.namePlaceholder}
                      className="min-h-[44px] w-full rounded-[14px] border border-stone-300 bg-white px-3.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="cart-phone" className="mb-1 block text-[13px] font-medium text-stone-600">
                      {t.cart.phoneLabel} *
                    </label>
                    <input id="cart-phone" autoComplete="tel" aria-describedby={errorMsg ? "cart-error" : undefined}
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.cart.phonePlaceholder}
                      className="font-mono-tech min-h-[44px] w-full rounded-[14px] border border-stone-300 bg-white px-3.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="cart-address" className="mb-1 block text-[13px] font-medium text-stone-600">
                      {t.cart.addressLabel}
                    </label>
                    <input id="cart-address" autoComplete="street-address" aria-describedby={errorMsg ? "cart-error" : undefined}
                      type="text"
                      data-cart-address-input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.cart.addressPlaceholder}
                      className="min-h-[44px] w-full rounded-[14px] border border-stone-300 bg-white px-3.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block text-[13px] font-medium text-stone-600">
                      {t.cart.contactLabel}
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {CONTACT_METHODS.map((method) => (
                        <button
                          key={method} aria-pressed={contactMethod === method}
                          type="button"
                          onClick={() => setContactMethod(method)}
                          className={`min-h-[44px] rounded-full px-2 text-[13px] font-medium transition-all active:scale-95 ${
                            contactMethod === method
                              ? "glass-btn-dark"
                              : "glass-card-light text-stone-600"
                          }`}
                        >
                          {t.contactMethods[method]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cart-comment" className="mb-1 block text-[13px] font-medium text-stone-600">
                      {t.cart.commentLabel}
                    </label>
                    <textarea id="cart-comment" aria-describedby={errorMsg ? "cart-error" : undefined}
                      rows={2}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={t.cart.commentPlaceholder}
                      className="w-full rounded-[14px] border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" id="cart-error" className="mt-3 text-[13px] font-medium text-[#80472a]">
                    {errorMsg}
                  </p>
                )}

                <div className="mt-4 border-t border-stone-300 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] text-stone-600">{hasQuote || hasAnyDistanceDelivery ? cfg.knownAmount : t.cart.totalLabel}</span>
                    <div className="text-right">
                      <span
                        data-cart-total aria-live="polite"
                        className="font-mono-tech text-[22px] font-semibold text-stone-900"
                      >
                        <span key={totalMdl} className="price-change">{formatPriceMdl(totalMdl)}</span>
                      </span>
                      {hasAnyDistanceDelivery && (
                        <span className="block text-[14px] text-[#80472a]">
                          {t.cart.distanceNote}
                        </span>
                      )}
                    </div>
                  </div>
                  {hasQuote && <p className="mt-2 text-sm text-[#80472a]">{cfg.quoteNote}</p>}
                  <p className="mt-1.5 text-[13px] leading-snug text-stone-600">
                    {t.cart.paymentNote}
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="glass-btn-dark mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-[14px] font-medium transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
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
