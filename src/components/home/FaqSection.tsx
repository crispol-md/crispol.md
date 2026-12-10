"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageSquareText, Plus } from "lucide-react";
import { CRISPOL_EASE, REVEAL_VIEWPORT, Reveal } from "@/components/ui/MotionReveal";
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
      className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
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
              className="font-display mt-2 text-[32px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[42px]"
            >
              {isRo
                ? "Tot ce merită să știi înainte de comandă"
                : "Ответы на главные вопросы перед заказом"}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F] sm:text-[16px]">
              {isRo
                ? "Livrare gratuită din Bălți spre Chișinău, achitare la primire după verificare, garanție oficială F.P.C. CRISPOL S.R.L. și adaptarea dimensiunilor."
                : "Бесплатная доставка из Бельц в Кишинёв, оплата после осмотра мебели, официальная гарантия F.P.C. CRISPOL S.R.L. и точный подбор размеров."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openConsultation()}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0F0F0F] px-5 text-[14px] font-medium text-[#F7F5EE] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquareText className="h-4 w-4 text-[#9A6344]" />
                <span>{isRo ? "Adresează o întrebare" : "Задать свой вопрос"}</span>
              </button>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-light inline-flex min-h-[46px] items-center gap-1.5 rounded-full px-5 text-[14px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]/40"
              >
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
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.045,
                  ease: CRISPOL_EASE,
                }}
                className={`overflow-hidden rounded-[20px] border transition-colors duration-200 ${
                  isOpen
                    ? "glass-light border-[#9A6344]/35"
                    : "border-[#0F0F0F]/10 bg-[#EFECE4]/65 hover:border-[#0F0F0F]/22"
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
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#0F0F0F] bg-[#0F0F0F] text-[#F7F5EE]"
                        : "border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F]"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#0F0F0F]/8 px-5 pt-3.5 pb-5 pl-[50px] text-[14px] leading-relaxed text-[#5A574F] sm:px-6 sm:pb-6 sm:pl-[56px] sm:text-[15px]">
                        {item.answer[locale]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
