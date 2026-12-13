"use client";

import React, { useState } from "react";
import { ArrowUpRight, MessageCircle, MessageSquareText, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { FAQ_ITEMS } from "@/data/faq";
import type { Locale } from "@/types/catalog";

interface FaqSectionProps {
  locale: Locale;
}

export function FaqSection({ locale }: FaqSectionProps) {
  const { openConsultation } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isRo = locale === "ro";

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="cv-section mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Sticky Left Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Reveal y={20}>
            <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
              {isRo ? "Întrebări frecvente · FAQ" : "Частые вопросы · FAQ"}
            </span>
            <h2
              id="faq-heading"
              className="font-display mt-2 text-[32px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[42px]"
            >
              {isRo
                ? "Întrebări pe care le primim cel mai des"
                : "Частые вопросы перед заказом"}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F] sm:text-[16px]">
              {isRo
                ? "Stoc și termen de 1-2 săptămâni, fotografii cu stofa la lumină naturală, tarife exacte pentru livrare, urcare și montaj, garanție oficială 1,5 ani CRISPOL SRL."
                : "Наличие и сроки 1-2 недели, фото тканей при дневном свете, честные тарифы на доставку, подъём и сборку, гарантия 1,5 года от CRISPOL SRL."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openConsultation()}
                className="glass-btn-dark group inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 text-[14px] font-medium hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquareText className="h-4 w-4 text-[#EFE3DA]" />
                <span>{isRo ? "Adresează o întrebare" : "Задать свой вопрос"}</span>
              </button>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn-light inline-flex min-h-[46px] items-center gap-1.5 rounded-full px-5 text-[14px] font-medium"
              >
                <MessageCircle className="h-4 w-4 text-[#9A6344]" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 text-[#9A6344]" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Interactive Accordion Stack */}
        <div className="space-y-3 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <Reveal
                key={item.id}
                y={16}
                delay={idx * 0.045}
                duration={0.55}
                className={`glass-card-light overflow-hidden rounded-[20px] ${
                  isOpen ? "!border-[#9A6344]/45" : ""
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  data-faq-item={item.id}
                  onClick={() => toggleItem(idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono-tech mt-1 text-[12px] font-medium text-[#9A6344]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-[17px] leading-snug font-medium tracking-[-0.01em] text-[#0F0F0F] sm:text-[19px]">
                      {item.question[locale]}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen ? "glass-btn-dark rotate-45" : "glass-btn-light"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="border-t border-[#0F0F0F]/8 px-5 pt-3.5 pb-5 pl-[50px] text-[14px] leading-relaxed text-[#5A574F] sm:px-6 sm:pb-6 sm:pl-[56px] sm:text-[15px]">
                      {item.answer[locale]}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
