"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Clock, MapPin, Phone, Send } from "lucide-react";
import { FaqSection } from "@/components/home/FaqSection";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { Reveal } from "@/components/ui/MotionReveal";
import { BRAND } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { buildWhatsAppOrderUrl } from "@/lib/format";
import type { ContactMethod, Locale, OrderPayload, OrderResponse } from "@/types/catalog";

const CONTACT_METHODS: ContactMethod[] = ["phone", "whatsapp", "telegram", "viber"];

interface ContactsPageViewProps {
  locale: Locale;
}

export function ContactsPageView({ locale }: ContactsPageViewProps) {
  const t = UI_COPY[locale];
  const copy = t.pages.contacts;
  const catalog999 = locale === "ro" ? BRAND.catalog999Ro : BRAND.catalog999Ru;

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2 || phone.trim().length < 6) {
      setErrorMsg(t.cart.validationError);
      return;
    }

    const payload: OrderPayload = {
      type: "consultation",
      locale,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        contactMethod,
        comment: comment.trim() || undefined,
      },
      items: [],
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

  const isRo = locale === "ro";

  return (
    <div className="pb-16">
      {/* Cropped Full-Bleed Family Video Hero */}
      <FullBleedBanner
        id="page-hero-banner"
        videoSrc="/media/clips/mom-reading.mp4"
        posterSrc="/media/clips/mom-reading-poster.jpg"
        imageAlt={copy.title}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        headingAs="h1"
        heightClassName="min-h-[300px] sm:min-h-[360px]"
      />

      <div className="mx-auto max-w-[1200px] px-4 pt-10 sm:px-6 sm:pt-12">

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Direct Contacts Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          <Reveal y={18} className="sm:col-span-2">
            <div className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-5">
              <span className="font-mono-tech text-[11px] tracking-wider text-[#9A6344] uppercase">
                {copy.phoneTitle}
              </span>
              <a
                href={BRAND.telHref}
                className="font-display mt-2 flex items-center gap-3 text-[28px] font-medium tracking-[-0.02em] text-[#0F0F0F] transition-colors hover:text-[#9A6344] sm:text-[34px]"
              >
                <Phone className="h-6 w-6 text-[#9A6344]" />
                {BRAND.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} y={18}>
            <div className="h-full rounded-[20px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-5">
              <span className="font-mono-tech text-[11px] tracking-wider text-[#5A574F] uppercase">
                {copy.messengersTitle}
              </span>
              <div className="mt-3 flex flex-col gap-2">
                {[
                  { label: "WhatsApp", href: BRAND.whatsappUrl },
                  { label: "Telegram", href: BRAND.telegramUrl },
                  { label: "Viber", href: BRAND.viberUrl },
                ].map((m) => (
                  <a
                    key={m.label}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-between rounded-full border border-[#0F0F0F]/12 bg-white px-4 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
                  >
                    <span>{m.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#9A6344]" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} y={18}>
            <div className="h-full rounded-[20px] border border-[#0F0F0F]/12 bg-[#EFECE4] p-5">
              <span className="font-mono-tech text-[11px] tracking-wider text-[#5A574F] uppercase">
                {copy.socialsTitle}
              </span>
              <div className="mt-3 flex flex-col gap-2">
                {[
                  { label: "999.md", href: catalog999 },
                  { label: "Instagram", href: BRAND.instagramUrl },
                  { label: "Facebook", href: BRAND.facebookUrl },
                  { label: "TikTok", href: BRAND.tiktokUrl },
                  { label: "YouTube", href: BRAND.youtubeUrl },
                  { label: "X (Twitter)", href: BRAND.xUrl },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-between rounded-full border border-[#0F0F0F]/12 bg-white px-4 text-[13px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#5A574F]" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16} y={18} className="sm:col-span-2">
            <div className="rounded-[20px] border border-[#0F0F0F]/12 bg-white p-5">
              <span className="font-mono-tech text-[11px] tracking-wider text-[#5A574F] uppercase">
                {copy.scheduleTitle}
              </span>
              <div className="mt-3 space-y-2.5 text-[15px] text-[#0F0F0F]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6344]" />
                  <div>
                    <p className="font-medium">
                      {isRo ? "Fabrică și showroom:" : "Фабрика и салон:"} {BRAND.factoryAddress[locale]}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#5A574F]">
                      {BRAND.legalName} · IDNO {BRAND.idno} ·{" "}
                      {isRo ? `Din ${BRAND.foundedYear}` : `С ${BRAND.foundedYear} года`}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#5A574F]">
                      {isRo ? "Adresă juridică:" : "Юр. адрес:"} {BRAND.legalAddress[locale]}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 border-t border-[#0F0F0F]/10 pt-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A6344]" />
                  <div>
                    <p className="font-medium">
                      {BRAND.workingHours[locale]}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#5A574F]">
                      {BRAND.freeDeliveryNote[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Samples & Consultation Form */}
        <Reveal delay={0.1} y={22} className="lg:col-span-6">
          <div className="rounded-[24px] border border-[#0F0F0F]/12 bg-white p-6 sm:p-8">
          <h2 className="font-display text-[26px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
            {copy.formTitle}
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#5A574F]">
            {copy.formSubtitle}
          </p>

          {confirmed ? (
            <div className="mt-6 rounded-[20px] bg-[#EFECE4] p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#9A6344]">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-3 text-[22px] font-medium text-[#0F0F0F]">
                {t.cart.successTitle}
              </h3>
              <p className="mt-1.5 text-[14px] text-[#5A574F]">{t.cart.successSubtitle}</p>
              <p className="font-mono-tech mt-3 inline-block rounded-full bg-white px-4 py-1 text-[13px] font-medium text-[#0F0F0F]">
                {confirmed.response.orderId}
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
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
                <button
                  type="button"
                  onClick={() => setConfirmed(null)}
                  className="text-[13px] font-medium text-[#5A574F] hover:text-[#0F0F0F]"
                >
                  {t.cart.closeAndContinue}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                  className="min-h-[46px] w-full rounded-[14px] border border-[#0F0F0F]/15 bg-[#F7F5EE] px-4 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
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
                  className="font-mono-tech min-h-[46px] w-full rounded-[14px] border border-[#0F0F0F]/15 bg-[#F7F5EE] px-4 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-[12px] font-medium text-[#5A574F]">
                  {t.cart.contactLabel}
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {CONTACT_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setContactMethod(method)}
                      className={`min-h-[40px] rounded-full border px-2 text-[12px] font-medium transition-colors ${
                        contactMethod === method
                          ? "border-[#0F0F0F] bg-[#0F0F0F] text-white"
                          : "border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F]"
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
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.cart.commentPlaceholder}
                  className="w-full rounded-[14px] border border-[#0F0F0F]/15 bg-[#F7F5EE] px-4 py-3 text-[14px] text-[#0F0F0F] outline-none focus:border-[#0F0F0F]"
                />
              </div>

              {errorMsg && (
                <p className="text-[13px] font-medium text-[#9A6344]">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#0F0F0F] px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {submitting ? t.cart.submitting : copy.formSubmit}
              </button>
            </form>
          )}
          </div>
        </Reveal>
      </div>
      </div>

      {/* Frequently Asked Questions */}
      <FaqSection locale={locale} />
    </div>
  );
}
