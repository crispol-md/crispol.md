"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Send, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { getCategoryLabel } from "@/data/catalog";
import { getColorById, getTextureById } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import {
  buildTelegramOrderUrl,
  buildWhatsAppOrderUrl,
  formatPriceMdl,
} from "@/lib/format";
import type { ContactMethod, OrderPayload, OrderResponse } from "@/types/catalog";

const CONTACT_METHODS: ContactMethod[] = ["telegram", "phone", "whatsapp", "viber"];
const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

export function QuickBookModal() {
  const { locale, quickBook, closeQuickBook } = useApp();
  const t = UI_COPY[locale];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("telegram");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmed, setConfirmed] = useState<{
    response: OrderResponse;
    payload: OrderPayload;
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

  useEffect(() => {
    if (quickBook.isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [quickBook.isOpen]);

  const handleClose = () => {
    closeQuickBook();
    if (confirmed) {
      setTimeout(() => setConfirmed(null), 200);
    }
    setErrorMsg("");
  };

  const product = quickBook.product;
  const texture = quickBook.textureId ? getTextureById(quickBook.textureId) : null;
  const color = quickBook.colorId ? getColorById(quickBook.colorId) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 6) {
      setErrorMsg(t.cart.validationError);
      return;
    }

    const payload: OrderPayload = {
      type: quickBook.mode === "quick-book" ? "quick-book" : "consultation",
      locale,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        contactMethod,
        comment: comment.trim() || undefined,
      },
      items: product
        ? [
            {
              slug: product.slug,
              textureId: quickBook.textureId ?? product.defaultTextureId,
              colorId: quickBook.colorId ?? product.defaultColorId,
              quantity: 1,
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
      setConfirmed({ response: data, payload });
      setComment("");
    } catch {
      setErrorMsg(t.cart.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {quickBook.isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          {/* Dimmed Blurred Backdrop Matching Cart & Mobile Burger Menu */}
          <motion.div
            data-quickbook-backdrop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: MODAL_EASE }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0F0F0F]/48 backdrop-blur-[8px]"
          />

          {/* Smoked Liquid Glass Modal Sheet */}
          <motion.div
            data-quickbook-modal
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.34, ease: MODAL_EASE }}
            className="glass-menu-sheet no-scrollbar relative z-10 max-h-[92svh] w-full max-w-[460px] overflow-y-auto rounded-[28px] p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-white">
                  {quickBook.mode === "quick-book"
                    ? t.quickBook.bookTitle
                    : t.quickBook.consultTitle}
                </h2>
                <p className="mt-1 text-[14px] leading-snug text-white/78">
                  {quickBook.mode === "quick-book"
                    ? t.quickBook.bookSubtitle
                    : t.quickBook.consultSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t.nav.close}
                className="glass-menu-tile flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="glass-menu-tile mt-5 rounded-[22px] p-5 text-center text-white">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#9A6344]/40 text-white shadow-inner">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-3 text-[21px] font-medium text-white">
                  {t.cart.successTitle}
                </h3>
                <p className="mt-1.5 text-[14px] text-white/80">{t.cart.successSubtitle}</p>
                <p className="font-mono-tech mt-3 inline-block rounded-full border border-white/22 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white">
                  {confirmed.response.orderId}
                  {confirmed.response.totalMdl > 0
                    ? ` · ${formatPriceMdl(confirmed.response.totalMdl)}`
                    : ""}
                </p>

                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={buildTelegramOrderUrl(
                      confirmed.response.orderId,
                      confirmed.payload,
                      confirmed.response.totalMdl
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn-white inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium active:scale-[0.98]"
                  >
                    <Send className="h-4 w-4" />
                    {t.cart.sendTelegramOrder}
                  </a>
                  <a
                    href={buildWhatsAppOrderUrl(
                      confirmed.response.orderId,
                      confirmed.payload,
                      confirmed.response.totalMdl
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-menu-tile inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-[14px] font-medium text-white active:scale-[0.98]"
                  >
                    {t.cart.sendWhatsApp}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-white">
                {product && (
                  <div className="glass-menu-tile flex items-center gap-3 rounded-[18px] p-2.5">
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-[12px] bg-white/10 ring-1 ring-white/25">
                      <Image
                        src={product.renders[0]}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono-tech text-[11px] text-[#EFE3DA] uppercase">
                        {getCategoryLabel(product.category, locale)}
                      </span>
                      <p className="font-display truncate text-[16px] font-medium text-white">
                        {product.name} · {formatPriceMdl(product.priceMdl)}
                      </p>
                      {texture && color && (
                        <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-white/80">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-white/45"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>
                            {texture.shortName[locale]} · {color.name[locale]}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {!product && color && (
                  <div className="glass-menu-tile flex items-center gap-2.5 rounded-[16px] px-3.5 py-2.5 text-[13px] text-white">
                    <span
                      className="h-4 w-4 shrink-0 rounded-full border border-white/50"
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
                  <label className="mb-1 block text-[12px] font-medium text-white/80">
                    {t.cart.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.cart.namePlaceholder}
                    className="min-h-[44px] w-full rounded-[14px] border-[0.75px] border-white/24 bg-white/12 px-3.5 text-[14px] text-white caret-[#EFE3DA] outline-none backdrop-blur-[32px] transition-colors placeholder:text-white/45 focus:border-white/50 focus:bg-white/18"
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
                    className="font-mono-tech min-h-[44px] w-full rounded-[14px] border-[0.75px] border-white/24 bg-white/12 px-3.5 text-[14px] text-white caret-[#EFE3DA] outline-none backdrop-blur-[32px] transition-colors placeholder:text-white/45 focus:border-white/50 focus:bg-white/18"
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
                    className="w-full rounded-[14px] border-[0.75px] border-white/24 bg-white/12 px-3.5 py-2.5 text-[14px] text-white caret-[#EFE3DA] outline-none backdrop-blur-[32px] transition-colors placeholder:text-white/45 focus:border-white/50 focus:bg-white/18"
                  />
                </div>

                {errorMsg && (
                  <p className="text-[13px] font-medium text-[#EFE3DA]">{errorMsg}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-btn-white inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-[14px] font-medium disabled:opacity-60"
                >
                  {submitting
                    ? t.cart.submitting
                    : quickBook.mode === "quick-book"
                    ? t.quickBook.submitBook
                    : t.quickBook.submitConsult}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
