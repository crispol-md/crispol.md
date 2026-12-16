"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, MessageCircle, Send, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import {
  calculateConfigurationPricing,
  formatBedSizeLabel,
  formatDeliveryCityLabel,
  formatFabricSummary,
  getMattressById,
  sanitizeProductConfiguration,
} from "@/data/configurator";
import { getColorById, getTextureById } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { formatPriceMdl, getCategoryLabel } from "@/lib/format";
import {
  buildTelegramOrderUrl,
  buildWhatsAppOrderUrl,
  type OrderLinkSummaryInput,
} from "@/lib/order-links";
import { useCheckoutDialog } from "@/lib/use-checkout-dialog";
import { useAnimatedPresence } from "@/lib/use-animated-presence";
import type { ContactMethod, OrderPayload, OrderResponse } from "@/types/catalog";

const CONTACT_METHODS: ContactMethod[] = ["whatsapp", "telegram", "viber", "phone"];

export function QuickBookModal() {
  const { locale, quickBook, closeQuickBook } = useApp();
  const t = UI_COPY[locale];
  const cfg = t.product.configurator;
  const { mounted, isClosing } = useAnimatedPresence(quickBook.isOpen, 220);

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
    quote: boolean;
    distance: boolean;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && quickBook.isOpen) {
        closeQuickBook();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickBook.isOpen, closeQuickBook]);

  const dialogRef = useCheckoutDialog(quickBook.isOpen);

  const handleClose = () => {
    closeQuickBook();
    if (confirmed) {
      setTimeout(() => setConfirmed(null), 200);
    }
    setErrorMsg("");
  };

  const product = quickBook.product;
  const productImage = product?.image ?? product?.renders?.[0] ?? product?.primaryRender ?? "";
  const chosenTexture = quickBook.textureId ?? product?.defaultTextureId ?? "velour";
  const chosenColor = quickBook.colorId ?? product?.defaultColorId ?? "sand";
  const texture = quickBook.textureId ? getTextureById(quickBook.textureId) : null;
  const color = quickBook.colorId ? getColorById(quickBook.colorId) : null;

  const normalizedConfig = product
    ? sanitizeProductConfiguration(product, quickBook.config, chosenTexture)
    : null;
  const pricing =
    product && normalizedConfig
      ? calculateConfigurationPricing(product, normalizedConfig)
      : null;
  const mattress = normalizedConfig ? getMattressById(normalizedConfig.mattressId) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 6) {
      const invalidName=name.trim().length<2;
      setErrorMsg(invalidName ? (locale==="ro"?"Scrie cel puțin două caractere pentru nume.":"Укажите имя, минимум два символа.") : (locale==="ro"?"Verifică numărul de telefon. Sunt necesare cel puțin 6 cifre.":"Проверьте телефон. Нужно не менее 6 цифр."));
      document.getElementById(invalidName?"quick-name":"quick-phone")?.focus();
      return;
    }

    const payload: OrderPayload = {
      type: quickBook.mode === "quick-book" ? "quick-book" : "consultation",
      locale,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        contactMethod,
        address: address.trim() || undefined,
        comment: comment.trim() || undefined,
      },
      items: product
        ? [
            {
              slug: product.slug,
              textureId: chosenTexture,
              colorId: chosenColor,
              quantity: 1,
              ...(normalizedConfig ? { config: normalizedConfig } : {}),
            },
          ]
        : [],
    };

    const summaryPayload: OrderLinkSummaryInput = {
      locale,
      customer: payload.customer,
      items: product
        ? [
            {
              slug: product.slug,
              name: product.name,
              category: product.category,
              subCategory: product.subCategory,
              hasStorage: product.hasStorage,
              sleepingArea: product.sleepingArea,
              basePriceMdl: product.priceMdl,
              priceMdl: pricing?.unitTotalMdl ?? product.priceMdl,
              textureId: chosenTexture,
              colorId: chosenColor,
              quantity: 1,
              config: normalizedConfig ?? undefined,
            },
          ]
        : [],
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
      setConfirmed({
        response: data,
        summaryPayload,
        quote: !!pricing?.hasQuoteOptions,
        distance: !!pricing?.hasDistanceDelivery,
      });
      setComment("");
    } catch {
      setErrorMsg(t.cart.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-title"
    >
      <div
        data-quickbook-backdrop
        onClick={handleClose}
        className={`fixed inset-0 bg-[#0F0F0F]/48 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isClosing ? "opacity-0" : "crispol-fade-in opacity-100"
        }`}
      />

      <div
        data-quickbook-modal
        className={`checkout-sheet sig-fields no-scrollbar relative z-10 max-h-[92svh] w-full max-w-[550px] overflow-y-auto rounded-[28px] p-5 transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 ${
          isClosing
            ? "translate-y-3 scale-[0.96] opacity-0"
            : "crispol-step-enter translate-y-0 scale-100 opacity-100"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="quick-title" className="font-display text-[22px] font-medium tracking-[-0.02em] text-stone-900">
              {quickBook.mode === "quick-book"
                ? t.quickBook.bookTitle
                : t.quickBook.consultTitle}
            </h2>
            <p className="mt-1 text-[14px] leading-snug text-stone-600">
              {quickBook.mode === "quick-book"
                ? t.quickBook.bookSubtitle
                : t.quickBook.consultSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.nav.close}
            className="glass-card-light flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-stone-900 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmed ? (
          <div className="glass-card-light mt-5 rounded-[22px] p-5 text-center text-stone-900">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-stone-300 bg-[#9A6344]/40 text-stone-900 shadow-inner">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="font-display mt-3 text-[21px] font-medium text-stone-900">
              {t.cart.successTitle}
            </h3>
            <p className="mt-1.5 text-[14px] text-stone-600">{t.cart.successSubtitle}</p>
            <p className="font-mono-tech mt-3 inline-block rounded-full border border-stone-300 bg-white px-3.5 py-1.5 text-[13px] font-medium text-stone-900">
              {confirmed.response.orderId}
              {confirmed.response.totalMdl > 0
                ? ` · ${formatPriceMdl(confirmed.response.totalMdl)}`
                : ""}
            </p>
            {confirmed.quote && <p className="mt-2 text-sm text-[#80472a]">{cfg.quoteNote}</p>}
            {confirmed.distance && <p className="mt-2 text-sm text-[#80472a]">{t.cart.distanceNote}</p>}

            <div className="mt-4 flex flex-col gap-2.5">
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
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-stone-900">
            {product && normalizedConfig && pricing && (
              <div className="glass-card-light rounded-[18px] p-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-[12px] bg-white ring-1 ring-stone-300">
                    <Image
                      src={productImage}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono-tech text-[11px] text-[#80472a] uppercase">
                      {getCategoryLabel(product.category, locale)}
                    </span>
                    <p className="font-display break-words text-[16px] font-medium text-stone-900">
                      {product.name} · {formatPriceMdl(pricing.unitTotalMdl)}
                    </p>
                    {pricing.hasQuoteOptions && <p className="mt-1 text-sm text-[#80472a]">{cfg.quoteNote}</p>}
                    {pricing.hasDistanceDelivery && <p className="text-sm text-[#80472a]">{t.cart.distanceNote}</p>}
                    {color && (
                      <div className="mt-0.5 flex items-center gap-1.5 text-[13px] text-stone-600">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-stone-300"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="break-words">
                          {formatFabricSummary(
                            chosenTexture,
                            chosenColor,
                            normalizedConfig.fabricTierId,
                            locale
                          )}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Compact Selected Build Summary */}
                <div className="mt-2.5 space-y-0.5 border-t border-stone-300 pt-2 text-[14px] text-stone-600">
                  {product.category === "beds" && (
                    <p>
                      {t.cart.detailSize}:{" "}
                      {formatBedSizeLabel(product, normalizedConfig, locale)}
                    </p>
                  )}
                  {product.category === "beds" && mattress && (
                    <p>
                      {t.cart.detailMattress}: {mattress.name[locale]}
                      {pricing.mattressPriceMdl > 0
                        ? ` (+${formatPriceMdl(pricing.mattressPriceMdl)})`
                        : ""}
                    </p>
                  )}
                  <p>
                    {t.cart.detailDelivery}:{" "}
                    {formatDeliveryCityLabel(normalizedConfig, locale)}
                    {normalizedConfig.carryUpEnabled
                      ? ` · ${t.cart.detailCarryUp}: ${normalizedConfig.carryUpFloor} ${t.cart.floorShort} (+${formatPriceMdl(
                          pricing.carryUpPriceMdl
                        )})`
                      : ""}
                    {normalizedConfig.assemblyEnabled
                      ? ` · ${t.cart.detailAssembly} (+${formatPriceMdl(
                          pricing.assemblyPriceMdl
                        )})`
                      : ""}
                  </p>
                </div>
              </div>
            )}

            {!product && color && (
              <div className="glass-card-light flex items-center gap-2.5 rounded-[16px] px-3.5 py-2.5 text-[13px] text-stone-900">
                <span
                  className="h-4 w-4 shrink-0 rounded-full border border-stone-300"
                  style={{ backgroundColor: color.hex }}
                />
                <span>
                  {t.quickBook.selectedFabric}:{" "}
                  <strong>
                    {texture ? `${texture.shortName[locale]}, ` : ""}
                    {color.name[locale]}
                  </strong>
                </span>
              </div>
            )}

            <div>
              <label htmlFor="quick-name" className="mb-1 block text-[13px] font-medium text-stone-600">
                {t.cart.nameLabel} *
              </label>
              <input autoComplete="name" id="quick-name" aria-describedby={errorMsg ? "quick-error" : undefined}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.cart.namePlaceholder}
                className="min-h-[44px] w-full rounded-[14px] border border-stone-300 bg-white px-3.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="quick-phone" className="mb-1 block text-[13px] font-medium text-stone-600">
                {t.cart.phoneLabel} *
              </label>
              <input autoComplete="tel" id="quick-phone" aria-describedby={errorMsg ? "quick-error" : undefined}
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.cart.phonePlaceholder}
                className="font-mono-tech min-h-[44px] w-full rounded-[14px] border border-stone-300 bg-white px-3.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
              />
            </div>

            {quickBook.mode === "quick-book" && (
              <div>
                <label htmlFor="quick-address" className="mb-1 block text-[13px] font-medium text-stone-600">
                  {t.cart.addressLabel}
                </label>
                <input id="quick-address" aria-describedby={errorMsg ? "quick-error" : undefined}
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.cart.addressPlaceholder}
                  className="min-h-[44px] w-full rounded-[14px] border border-stone-300 bg-white px-3.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
                />
              </div>
            )}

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
              <label htmlFor="quick-comment" className="mb-1 block text-[13px] font-medium text-stone-600">
                {t.cart.commentLabel}
              </label>
              <textarea id="quick-comment" aria-describedby={errorMsg ? "quick-error" : undefined}
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.cart.commentPlaceholder}
                className="w-full rounded-[14px] border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900 caret-stone-900 outline-none transition-colors placeholder:text-stone-600 focus:border-stone-800 focus:bg-white"
              />
            </div>

            {errorMsg && (
              <p role="alert" id="quick-error" className="text-[13px] font-medium text-[#80472a]">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="glass-btn-dark inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-[14px] font-medium transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
            >
              {submitting ? t.cart.submitting : t.quickBook.submitConsult}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
