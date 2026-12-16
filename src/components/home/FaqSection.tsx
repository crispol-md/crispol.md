"use client";

import { Heading } from "@/components/ui/Signature";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { FAQ_ITEMS } from "@/data/faq";
import type { Locale } from "@/types/catalog";

interface FaqSectionProps {
  locale: Locale;
}

export function FaqSection({ locale }: FaqSectionProps) {
  const { openConsultation } = useApp();
  const ro = locale === "ro";
  return (
    <section className="sig-wrap sig-section sig-split sig-faq" id="faq">
      <div>
        <Heading title={ro ? "Întrebări frecvente" : "Частые вопросы"} />
        <div className="mt-6 flex flex-wrap gap-6">
          <button className="sig-button" onClick={() => openConsultation()}>
            {ro ? "Pune o întrebare" : "Задать вопрос"}
          </button>
          <a
            className="sig-more"
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
      <div className="sig-list">
        {FAQ_ITEMS.map((item, i) => (
          <details key={item.id} open={i === 0}>
            <summary data-faq-item={item.id}>{item.question[locale]}</summary>
            <p>{item.answer[locale]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
