"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, Send, ShoppingBag, Trash2, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { getColorById, getTextureById } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { buildWhatsAppOrderUrl, formatPriceMdl, localizePath } from "@/lib/format";
import type { ContactMethod, OrderPayload, OrderResponse } from "@/types/catalog";

const CONTACT_METHODS: ContactMethod[] = ["phone", "whatsapp", "telegram", "viber"];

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

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("whatsapp");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmed, setConfirmed] = useState<{
    response: OrderResponse;
    payload: OrderPayload;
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

  const handleClose = () => {
    setCartOpen(false);
    if (confirmed) {
      setTimeout(() => setConfirmed(null), 250);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2 || phone.trim().length < 6) {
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
        comment: comment.trim() || undefined,
      },
      items: items.map((item) => ({
        slug: item.slug,
        textureId: item.textureId,
        colorId: item.colorId,
        quantity: item.quantity,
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
      setConfirmed({ response: data, payload });
      clearCart();
      setComment("");
    } catch {
      setErrorMsg(t.cart.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const catalogHref = localizePath("/catalog", locale);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0F0F0F]/45 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-[480px] flex-col border-l border-white/50 bg-[#F7F5EE]/94 backdrop-blur-2xl shadow-2xl"
          >
            {/* Sticky Frosted Glass Header */}
            <div className="glass-light flex items-center justify-between border-x-0 border-t-0 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#9A6344]" />
                <h2 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                  {t.cart.title}
                </h2>
                {totalCount > 0 && (
                  <span className="font-mono-tech rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-[12px] text-[#0F0F0F]">
                    {totalCount}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label={t.nav.close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {confirmed ? (
                <div className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE3DA] text-[#9A6344]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-[24px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                    {t.cart.successTitle}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5A574F]">
                    {t.cart.successSubtitle}
                  </p>
                  <div className="mt-4 rounded-[14px] bg-[#EFECE4] px-4 py-3">
                    <span className="font-mono-tech block text-[11px] tracking-wider text-[#5A574F] uppercase">
                      {t.cart.orderNumber}
                    </span>
                    <span className="font-mono-tech mt-1 block text-[16px] font-medium text-[#0F0F0F]">
                      {confirmed.response.orderId} · {formatPriceMdl(confirmed.response.totalMdl)}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <a
                      href={buildWhatsAppOrderUrl(
                        confirmed.response.orderId,
                        confirmed.payload,
                        confirmed.response.totalMdl
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0F0F0F] px-5 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
                    >
                      <Send className="h-4 w-4" />
                      {t.cart.sendWhatsApp}
                    </a>
                    <a
                      href={BRAND.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#0F0F0F]/20 bg-white px-5 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
                    >
                      {t.cart.sendTelegram}
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-1 inline-flex min-h-[40px] items-center justify-center text-[13px] font-medium text-[#5A574F] hover:text-[#0F0F0F]"
                    >
                      {t.cart.closeAndContinue}
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#0F0F0F]/12 bg-white text-[#9A6344]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-[22px] font-medium text-[#0F0F0F]">
                    {t.cart.emptyTitle}
                  </h3>
                  <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-[#5A574F]">
                    {t.cart.emptySubtitle}
                  </p>
                  <Link
                    href={catalogHref}
                    onClick={handleClose}
                    className="mt-6 inline-flex min-h-[46px] items-center rounded-full border border-[#0F0F0F] bg-[#0F0F0F] px-6 text-[14px] font-medium text-white"
                  >
                    {t.cart.goToCatalog}
                  </Link>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Items list */}
                  <ul className="space-y-3">
                    {items.map((item) => {
                      const texture = getTextureById(item.textureId);
                      const color = getColorById(item.colorId);
                      return (
                        <li
                          key={item.id}
                          className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-3"
                        >
                          <div className="flex gap-3.5">
                            <Link
                              href={localizePath(`/catalog/${item.slug}`, locale)}
                              onClick={handleClose}
                              className="relative h-20 w-28 shrink-0 overflow-hidden rounded-[14px] bg-[#EFECE4]"
                            >
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="112px"
                                className="object-cover"
                              />
                            </Link>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  href={localizePath(`/catalog/${item.slug}`, locale)}
                                  onClick={handleClose}
                                  className="font-display truncate text-[16px] font-medium text-[#0F0F0F]"
                                >
                                  {item.name}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.id)}
                                  aria-label={t.cart.remove}
                                  className="p-1 text-[#5A574F] transition-colors hover:text-[#0F0F0F]"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>

                              <div className="mt-1 flex items-center gap-1.5 text-[12px] text-[#5A574F]">
                                <span
                                  className="h-3 w-3 shrink-0 rounded-full border border-[#0F0F0F]/20"
                                  style={{ backgroundColor: color.hex }}
                                />
                                <span className="truncate">
                                  {texture.shortName[locale]} · {color.name[locale]}
                                </span>
                              </div>

                              <div className="mt-3 flex items-center justify-between gap-2">
                                <div className="inline-flex items-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    aria-label="-"
                                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#0F0F0F] hover:bg-white"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="font-mono-tech min-w-7 text-center text-[13px] font-medium text-[#0F0F0F]">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    aria-label="+"
                                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#0F0F0F] hover:bg-white"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>

                                <span className="font-mono-tech text-[14px] font-medium text-[#0F0F0F]">
                                  {formatPriceMdl(item.priceMdl * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Order Form */}
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-4 sm:p-5"
                  >
                    <h3 className="font-display text-[17px] font-medium text-[#0F0F0F]">
                      {t.cart.formTitle}
                    </h3>

                    <div className="mt-3.5 space-y-3">
                      <div>
                        <label className="mb-1 block text-[12px] font-medium text-[#5A574F]">
                          {t.cart.nameLabel} *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t.cart.namePlaceholder}
                          className="min-h-[44px] w-full rounded-[12px] border border-[#0F0F0F]/15 bg-[#F7F5EE] px-3.5 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[12px] font-medium text-[#5A574F]">
                          {t.cart.phoneLabel} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.cart.phonePlaceholder}
                          className="font-mono-tech min-h-[44px] w-full rounded-[12px] border border-[#0F0F0F]/15 bg-[#F7F5EE] px-3.5 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
                        />
                      </div>

                      <div>
                        <span className="mb-1.5 block text-[12px] font-medium text-[#5A574F]">
                          {t.cart.contactLabel}
                        </span>
                        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                          {CONTACT_METHODS.map((method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setContactMethod(method)}
                              className={`min-h-[38px] rounded-full border px-2 text-[12px] font-medium transition-colors ${
                                contactMethod === method
                                  ? "border-[#0F0F0F] bg-[#0F0F0F] text-white"
                                  : "border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F] hover:border-[#0F0F0F]/40"
                              }`}
                            >
                              {t.contactMethods[method]}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[12px] font-medium text-[#5A574F]">
                          {t.cart.commentLabel}
                        </label>
                        <textarea
                          rows={2}
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          placeholder={t.cart.commentPlaceholder}
                          className="w-full rounded-[12px] border border-[#0F0F0F]/15 bg-[#F7F5EE] px-3.5 py-2.5 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <p className="mt-3 text-[13px] font-medium text-[#9A6344]">
                        {errorMsg}
                      </p>
                    )}

                    <div className="mt-4 border-t border-[#0F0F0F]/10 pt-4">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[14px] text-[#5A574F]">{t.cart.totalLabel}</span>
                        <span className="font-mono-tech text-[20px] font-semibold text-[#0F0F0F]">
                          {formatPriceMdl(totalMdl)}
                        </span>
                      </div>
                      <p className="mt-1 text-[12px] text-[#5A574F]">{t.cart.paymentNote}</p>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#0F0F0F] px-6 text-[14px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                      >
                        {submitting ? t.cart.submitting : t.cart.submitOrder}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
