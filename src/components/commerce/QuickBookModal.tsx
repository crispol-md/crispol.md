"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Send, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { getCategoryLabel } from "@/data/catalog";
import { getColorById, getTextureById } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { buildWhatsAppOrderUrl, formatPriceMdl } from "@/lib/format";
import type { ContactMethod, OrderPayload, OrderResponse } from "@/types/catalog";

const CONTACT_METHODS: ContactMethod[] = ["phone", "whatsapp", "telegram", "viber"];

export function QuickBookModal() {
  const { locale, quickBook, closeQuickBook } = useApp();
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
      if (e.key === "Escape" && quickBook.isOpen) {
        closeQuickBook();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickBook.isOpen, closeQuickBook]);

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

    if (name.trim().length < 2 || phone.trim().length < 6) {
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0F0F0F]/50 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="glass-modal relative z-10 w-full max-w-[460px] rounded-[24px] p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                  {quickBook.mode === "quick-book"
                    ? t.quickBook.bookTitle
                    : t.quickBook.consultTitle}
                </h2>
                <p className="mt-1 text-[14px] leading-snug text-[#5A574F]">
                  {quickBook.mode === "quick-book"
                    ? t.quickBook.bookSubtitle
                    : t.quickBook.consultSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t.nav.close}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-white text-[#0F0F0F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="mt-5 rounded-[20px] border border-[#0F0F0F]/12 bg-white p-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE3DA] text-[#9A6344]">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-3 text-[20px] font-medium text-[#0F0F0F]">
                  {t.cart.successTitle}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#5A574F]">{t.cart.successSubtitle}</p>
                <p className="font-mono-tech mt-3 rounded-full bg-[#EFECE4] px-3 py-1.5 text-[13px] font-medium text-[#0F0F0F]">
                  {confirmed.response.orderId}
                  {confirmed.response.totalMdl > 0
                    ? ` · ${formatPriceMdl(confirmed.response.totalMdl)}`
                    : ""}
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={buildWhatsAppOrderUrl(
                      confirmed.response.orderId,
                      confirmed.payload,
                      confirmed.response.totalMdl
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0F0F0F] px-5 text-[14px] font-medium text-white"
                  >
                    <Send className="h-4 w-4" />
                    {t.cart.sendWhatsApp}
                  </a>
                  <a
                    href={BRAND.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#0F0F0F]/20 bg-white px-5 text-[14px] font-medium text-[#0F0F0F]"
                  >
                    {t.cart.sendTelegram}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                {product && (
                  <div className="flex items-center gap-3 rounded-[18px] border border-[#0F0F0F]/12 bg-white p-2.5">
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-[12px] bg-[#EFECE4]">
                      <Image
                        src={product.renders[0]}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono-tech text-[11px] text-[#9A6344] uppercase">
                        {getCategoryLabel(product.category, locale)}
                      </span>
                      <p className="font-display truncate text-[16px] font-medium text-[#0F0F0F]">
                        {product.name} · {formatPriceMdl(product.priceMdl)}
                      </p>
                      {texture && color && (
                        <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[#5A574F]">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-[#0F0F0F]/20"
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
                  <div className="flex items-center gap-2.5 rounded-[16px] border border-[#0F0F0F]/12 bg-white px-3.5 py-2.5 text-[13px] text-[#0F0F0F]">
                    <span
                      className="h-4 w-4 rounded-full border border-[#0F0F0F]/20"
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
                  <label className="mb-1 block text-[12px] font-medium text-[#5A574F]">
                    {t.cart.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.cart.namePlaceholder}
                    className="min-h-[44px] w-full rounded-[14px] border border-[#0F0F0F]/15 bg-white px-3.5 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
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
                    className="font-mono-tech min-h-[44px] w-full rounded-[14px] border border-[#0F0F0F]/15 bg-white px-3.5 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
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
                            : "border-[#0F0F0F]/15 bg-white text-[#0F0F0F]"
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
                    className="w-full rounded-[14px] border border-[#0F0F0F]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-[13px] font-medium text-[#9A6344]">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#0F0F0F] px-6 text-[14px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {submitting
                    ? t.cart.submitting
                    : quickBook.mode === "quick-book"
                    ? t.quickBook.submitBook
                    : t.quickBook.submitConsult}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
