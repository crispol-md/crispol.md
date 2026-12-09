"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const LIGHTBOX_EASE = [0.22, 1, 0.36, 1] as const;

const lightboxSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? "4%" : "-4%",
    scale: 1.02,
  }),
  center: {
    opacity: 1,
    x: "0%",
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? "-4%" : "4%",
    scale: 0.985,
  }),
};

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
  const [direction, setDirection] = useState(1);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F0F0F]/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-dark mb-4 flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2 text-white"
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white transition-colors hover:bg-white hover:text-[#0F0F0F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main 16:9 Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-[20px] bg-[#1A1A1A]"
          >
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={lightboxSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: LIGHTBOX_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={images[activeIndex]}
                  alt={`${title} — ${activeIndex + 1}`}
                  fill
                  sizes="100vw"
                  quality={90}
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    stepTo((activeIndex - 1 + images.length) % images.length, -1)
                  }
                  aria-label={prevLabel}
                  className="glass-dark absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white hover:text-[#0F0F0F]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepTo((activeIndex + 1) % images.length, 1)}
                  aria-label={nextLabel}
                  className="glass-dark absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white hover:text-[#0F0F0F]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
