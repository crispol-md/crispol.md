"use client";

import React, { useEffect, useState, useRef } from "react";
import { useCheckoutDialog } from "@/lib/use-checkout-dialog";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useAnimatedPresence } from "@/lib/use-animated-presence";

interface LightboxModalProps {
  isOpen: boolean;
  images: string[];
  activeIndex: number;
  title: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  isOpen,
  images,
  activeIndex,
  title,
  closeLabel,
  prevLabel,
  nextLabel,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const touch = useRef<{ x: number; y: number } | null>(null);
  const dialog = useCheckoutDialog(isOpen);
  const [direction, setDirection] = useState(1);
  const { mounted, isClosing } = useAnimatedPresence(isOpen, 260);

  const stepTo = (nextIdx: number, dir: number) => {
    setDirection(dir);
    onChangeIndex(nextIdx);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        setDirection(-1);
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
      if (e.key === "ArrowRight") {
        setDirection(1);
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#23221e]/98 p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 ${
        isClosing ? "opacity-0" : "crispol-fade-in opacity-100"
      }`}
      role="dialog"
      ref={dialog}
      aria-label={title}
      aria-modal="true"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mb-4 flex w-full max-w-[min(90vw,135vh)] items-center justify-between rounded-full px-4 py-2 text-white"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[13px] text-[#EFE3DA]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
          <span className="font-display text-[17px] font-medium">{title}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="glass-menu-tile flex h-10 w-10 items-center justify-center rounded-full text-white active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full h-[min(79dvh,90vw)] max-w-[min(96vw,150vh)] overflow-hidden rounded-lg bg-[#1A1A1A] max-sm:h-[73dvh]"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touch.current =
            e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start || images.length < 2) return;
          const dx = start.x - e.changedTouches[0].clientX;
          if (
            Math.abs(dx) >
            Math.max(44, 1.4 * Math.abs(start.y - e.changedTouches[0].clientY))
          ) {
            const dir = dx > 0 ? 1 : -1;
            stepTo((activeIndex + dir + images.length) % images.length, dir);
          }
        }}
      >
        <div
          key={activeIndex}
          className={`absolute inset-0 ${
            direction >= 0 ? "crispol-slide-next" : "crispol-slide-prev"
          }`}
        >
          <Image
            loading="eager"
            src={images[activeIndex]}
            alt={`${title} · ${activeIndex + 1}`}
            fill
            sizes="100vw"
            quality={90}
            className="object-contain"
            onLoad={(e) => {
              e.currentTarget.dataset.ready = "true";
            }}
            data-gallery-image=""
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                stepTo((activeIndex - 1 + images.length) % images.length, -1)
              }
              aria-label={prevLabel}
              className="glass-menu-tile absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => stepTo((activeIndex + 1) % images.length, 1)}
              aria-label={nextLabel}
              className="glass-menu-tile absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
