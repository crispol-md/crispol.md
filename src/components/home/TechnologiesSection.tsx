"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Heading, More } from "@/components/ui/Signature";
import { TECHNOLOGIES } from "@/data/technologies";

import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface TechnologiesSectionProps {
  locale: Locale;
}

export function TechnologiesSection({ locale }: TechnologiesSectionProps) {
  const ro = locale === "ro";
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const stepPrev = () => {
    setActiveIdx((activeIdx - 1 + TECHNOLOGIES.length) % TECHNOLOGIES.length);
  };

  const stepNext = () => {
    setActiveIdx((activeIdx + 1) % TECHNOLOGIES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = touch
      ? { x: touch.clientX, y: touch.clientY }
      : null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      touchStartRef.current = null;
      return;
    }
    const dx = touchStartRef.current.x - touch.clientX;
    const dy = touchStartRef.current.y - touch.clientY;
    touchStartRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) stepNext();
      else stepPrev();
    }
  };

  const activeStep = TECHNOLOGIES[activeIdx] ?? TECHNOLOGIES[0];
  const techHref = localizePath("/technologies", locale);
  const prevLabel = locale === "ru" ? "Предыдущий шаг" : "Pasul anterior";
  const nextLabel = locale === "ru" ? "Следующий шаг" : "Pasul următor";

  const topics = ro
    ? ["Structura", "Mecanisme", "Tapițeria", "Dimensiuni", "Atelierul"]
    : ["Основа", "Механизмы", "Обивка", "Размеры", "Производство"];
  return (
    <section id="technologies" className="sig-wrap sig-section">
      <div className="sig-row">
        <Heading
          label={ro ? "Construcție" : "Конструкция"}
          title={ro ? "Din ce e făcută mobila" : "Как устроена мебель"}
        />
        <More href={techHref}>{ro ? "Tehnologii" : "Все технологии"}</More>
      </div>
      <div
        className="sig-split sig-tech"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div>
          <div className="sig-tabs">
            {topics.map((label, i) => (
              <button
                key={label}
                aria-pressed={activeIdx === i}
                onClick={() => setActiveIdx(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="sig-motion" key={activeIdx} aria-live="polite">
            <h3>{activeStep.spec[locale]}</h3>
            <p className="sig-body">{activeStep.detail[locale]}</p>
          </div>
          <div className="sig-arrows">
            <button aria-label={prevLabel} onClick={stepPrev}>
              <ChevronLeft />
            </button>
            <button aria-label={nextLabel} onClick={stepNext}>
              <ChevronRight />
            </button>{" "}
            {activeStep.index} / 05
          </div>
        </div>
        <div className="sig-frame">
          <Image
            className="sig-motion"
            key={activeIdx}
            src={activeStep.image}
            alt={activeStep.alt[locale]}
            fill
            sizes="(max-width:820px) 92vw,50vw"
          />
        </div>
      </div>
    </section>
  );
}
