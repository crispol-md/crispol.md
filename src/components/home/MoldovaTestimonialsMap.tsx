"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Languages,
  MapPin,
  Star,
  Truck,
} from "lucide-react";
import { CrispolMark } from "@/components/brand/CrispolLogo";
import { LightboxModal } from "@/components/product/LightboxModal";
import { CRISPOL_EASE, REVEAL_VIEWPORT, Reveal } from "@/components/ui/MotionReveal";
import { getCategoryLabel, getProductBySlug } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import {
  MOLDOVA_TESTIMONIALS,
  type MoldovaTestimonial,
} from "@/data/testimonials";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

const MAP_WIDTH = 768;
const MAP_HEIGHT = 1024;
const FACTORY_PIN = { x: 37.5, y: 28.5 } as const;

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getReducedMotionSnapshot = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerReducedMotion = () => false;

function buildFactoryTrajectory(targetXPercent: number, targetYPercent: number): string {
  const x0 = (FACTORY_PIN.x / 100) * MAP_WIDTH;
  const y0 = (FACTORY_PIN.y / 100) * MAP_HEIGHT;
  const x1 = (targetXPercent / 100) * MAP_WIDTH;
  const y1 = (targetYPercent / 100) * MAP_HEIGHT;

  // Sweep gracefully northeast-to-target so trajectory curves cleanly around Central Moldova into Chisinau sector
  const midX = (x0 + x1) / 2;
  const midY = (y0 + y1) / 2;
  const cx = midX + 54;
  const cy = midY - 46;

  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

interface MoldovaTestimonialsMapProps {
  locale: Locale;
}

export function MoldovaTestimonialsMap({ locale }: MoldovaTestimonialsMapProps) {
  const t = UI_COPY[locale];
  const isRo = locale === "ro";
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotion
  );

  // Bilingual ordering: native language originals first, second language after with translate toggle
  const orderedItems = useMemo<MoldovaTestimonial[]>(() => {
    const primary = MOLDOVA_TESTIMONIALS.filter((item) => item.originalLang === locale);
    const secondary = MOLDOVA_TESTIMONIALS.filter((item) => item.originalLang !== locale);
    return [...primary, ...secondary];
  }, [locale]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [translatedIds, setTranslatedIds] = useState<Record<string, boolean>>({});
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const leaderPathRef = useRef<SVGPathElement>(null);
  const leaderGlowRef = useRef<SVGPathElement>(null);
  const leaderStartDotRef = useRef<SVGCircleElement>(null);
  const leaderEndDotRef = useRef<SVGCircleElement>(null);

  const manualHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardTouchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeIndex = useMemo(() => {
    if (!selectedId) return 0;
    const idx = orderedItems.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [orderedItems, selectedId]);

  const activeItem = orderedItems[activeIndex] ?? orderedItems[0];
  const activeProduct = getProductBySlug(activeItem.productSlug);
  const isCrossLanguage = activeItem.originalLang !== locale;
  const isTranslated = Boolean(translatedIds[activeItem.id]);
  const displayedQuote =
    isCrossLanguage && isTranslated ? activeItem.translatedText : activeItem.originalText;

  const holdAutoplay = useCallback(() => {
    setPaused(true);
    if (manualHoldTimerRef.current) clearTimeout(manualHoldTimerRef.current);
    manualHoldTimerRef.current = setTimeout(() => {
      setPaused(false);
    }, 9000);
  }, []);

  useEffect(() => {
    return () => {
      if (manualHoldTimerRef.current) clearTimeout(manualHoldTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || lightboxOpen) return;
    const id = window.setInterval(() => {
      setSelectedId((prevId) => {
        const curIdx = prevId
          ? orderedItems.findIndex((x) => x.id === prevId)
          : 0;
        const safeIdx = curIdx >= 0 ? curIdx : 0;
        const nextIdx = (safeIdx + 1) % orderedItems.length;
        return orderedItems[nextIdx].id;
      });
    }, 7000);
    return () => window.clearInterval(id);
  }, [orderedItems, paused, reducedMotion, lightboxOpen]);

  const goToIndex = useCallback(
    (index: number) => {
      const wrapped = (index + orderedItems.length) % orderedItems.length;
      setSelectedId(orderedItems[wrapped].id);
      holdAutoplay();
    },
    [orderedItems, holdAutoplay]
  );

  // Sync dynamic SVG leader line from active client pin rim to review card (mobile vertical + desktop horizontal)
  const syncLeaderLine = useCallback(() => {
    const stageEl = stageRef.current;
    const cardEl = cardRef.current;
    const pinEl = pinRefs.current[activeItem.id];
    const pathEl = leaderPathRef.current;
    const glowEl = leaderGlowRef.current;
    const startDot = leaderStartDotRef.current;
    const endDot = leaderEndDotRef.current;

    if (!stageEl || !cardEl || !pinEl || !pathEl || !glowEl || !startDot || !endDot) {
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const pinRect = pinEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();

    let x1: number;
    let y1: number;
    let x2: number;
    let y2: number;
    let d: string;

    if (window.innerWidth >= 1024) {
      // Desktop side-by-side: curve from right rim of active pin to left border of review card
      x1 = pinRect.right - stageRect.left + 3;
      y1 = pinRect.top + pinRect.height / 2 - stageRect.top;
      x2 = cardRect.left - stageRect.left;
      y2 = cardRect.top + Math.min(cardRect.height * 0.42, 180) - stageRect.top;

      const dx = Math.max(44, (x2 - x1) * 0.48);
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx * 0.72).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    } else {
      // Mobile/Tablet stacked: smooth vertical curve from bottom rim of active pin down to top edge of review card
      x1 = pinRect.left + pinRect.width / 2 - stageRect.left;
      y1 = pinRect.bottom - stageRect.top + 3;
      x2 = cardRect.left + cardRect.width * 0.5 - stageRect.left;
      y2 = cardRect.top - stageRect.top;

      const dy = Math.max(26, (y2 - y1) * 0.55);
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${(y1 + dy).toFixed(1)}, ${x2.toFixed(1)} ${(y2 - dy * 0.65).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    pathEl.setAttribute("d", d);
    pathEl.setAttribute("opacity", "1");
    glowEl.setAttribute("d", d);
    glowEl.setAttribute("opacity", "1");
    startDot.setAttribute("cx", x1.toFixed(1));
    startDot.setAttribute("cy", y1.toFixed(1));
    startDot.setAttribute("opacity", "1");
    endDot.setAttribute("cx", x2.toFixed(1));
    endDot.setAttribute("cy", y2.toFixed(1));
    endDot.setAttribute("opacity", "1");
  }, [activeItem.id]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(syncLeaderLine);
    const settleTimer = window.setTimeout(syncLeaderLine, 320);
    const ro = new ResizeObserver(() => {
      window.requestAnimationFrame(syncLeaderLine);
    });
    if (stageRef.current) ro.observe(stageRef.current);
    if (cardRef.current) ro.observe(cardRef.current);
    window.addEventListener("resize", syncLeaderLine);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener("resize", syncLeaderLine);
      ro.disconnect();
    };
  }, [syncLeaderLine, isTranslated, locale]);

  const toggleTranslation = () => {
    holdAutoplay();
    setTranslatedIds((prev) => ({
      ...prev,
      [activeItem.id]: !prev[activeItem.id],
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToIndex(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToIndex(activeIndex + 1);
    }
  };

  const handleCardTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    cardTouchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleCardTouchEnd = (e: React.TouchEvent) => {
    if (!cardTouchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      cardTouchStartRef.current = null;
      return;
    }
    const dx = cardTouchStartRef.current.x - touch.clientX;
    const dy = cardTouchStartRef.current.y - touch.clientY;
    cardTouchStartRef.current = null;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) goToIndex(activeIndex + 1);
      else goToIndex(activeIndex - 1);
    }
  };

  const factoryShortLabel = isRo ? "Fabrica Crispol · Bălți" : "Фабрика Crispol · Бельцы";
  const factoryLabel = isRo
    ? "Fabrica Crispol • Bălți, Pușkin 98A"
    : "Фабрика Crispol • Бельцы, Пушкина 98А";

  const activeTrajectoryPath = useMemo(
    () => buildFactoryTrajectory(activeItem.mapX, activeItem.mapY),
    [activeItem.mapX, activeItem.mapY]
  );

  const activeCategoryName = activeProduct
    ? getCategoryLabel(activeProduct.category, locale)
    : "";

  return (
    <section
      id="reviews"
      aria-labelledby="moldova-reviews-heading"
      onKeyDown={handleKeyDown}
      className="mx-auto max-w-[1260px] px-4 pt-14 sm:px-6 sm:pt-24 lg:pt-28"
    >
      {/* Section Header */}
      <Reveal y={20}>
        <div className="flex flex-col justify-between gap-3 border-b border-[#0F0F0F]/12 pb-4 sm:gap-4 lg:flex-row lg:items-end lg:pb-6">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[#9A6344] uppercase sm:text-[12px]">
              {isRo ? "Geografia livrărilor Crispol" : "География доставок Crispol"}
            </span>
            <h2
              id="moldova-reviews-heading"
              className="font-display mt-1.5 text-[28px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:mt-2 sm:text-[40px] lg:text-[44px]"
            >
              {isRo
                ? "Case reale din sectoarele Chișinăului"
                : "Живые отзывы по районам Кишинёва"}
            </h2>
            <p className="mt-1.5 text-[13px] leading-snug text-[#5A574F] sm:mt-2.5 sm:text-[15px] sm:leading-relaxed lg:text-[16px]">
              {isRo
                ? "Producem la Bălți din 1997 și livrăm gratuit spre Chișinău. Atinge un client de pe hartă pentru traseu și recenzie."
                : "Производим мебель в Бельцах с 1997 года и бесплатно доставляем в Кишинёв. Нажмите на клиента на карте, чтобы увидеть маршрут и отзыв."}
            </p>
          </div>

          <div className="glass-light inline-flex shrink-0 items-center gap-2 self-start rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#0F0F0F] sm:px-4 sm:py-2 sm:text-[12px] lg:self-auto">
            <Truck className="h-3.5 w-3.5 text-[#9A6344] sm:h-4 sm:w-4" />
            <span>
              {isRo
                ? "Chișinău · 8 sectoare · Livrare gratuită din Bălți"
                : "Кишинёв · 8 районов · Бесплатная доставка из Бельц"}
            </span>
          </div>
        </div>
      </Reveal>

      {/* Main 2-Column Unframed Stage */}
      <motion.div
        ref={stageRef}
        data-reviews-stage
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.72, ease: CRISPOL_EASE }}
        onAnimationComplete={syncLeaderLine}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative mt-3 grid items-center gap-4 sm:mt-6 sm:gap-5 lg:mt-8 lg:grid-cols-12 lg:gap-8"
      >
        {/* Dynamic SVG Leader Line Connecting Active Pin Rim to Review Card (Mobile + Desktop) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 block h-full w-full overflow-visible"
        >
          <path
            ref={leaderGlowRef}
            fill="none"
            stroke="#F7F5EE"
            strokeOpacity="0.95"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0"
          />
          <path
            ref={leaderPathRef}
            data-leader-path
            fill="none"
            stroke="#9A6344"
            strokeOpacity="0.92"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            strokeLinecap="round"
            opacity="0"
          />
          <circle
            ref={leaderStartDotRef}
            r="3.5"
            fill="#9A6344"
            stroke="#F7F5EE"
            strokeWidth="1.5"
            opacity="0"
          />
          <circle
            ref={leaderEndDotRef}
            r="4"
            fill="#0F0F0F"
            stroke="#F7F5EE"
            strokeWidth="1.5"
            opacity="0"
          />
        </svg>

        {/* Left Column: Clean Frameless Transparent PNG Map (Compact on Mobile so Map + Card Fit Together) */}
        <div className="min-w-0 lg:col-span-7">
          <div
            className="relative mx-auto -mt-2 -mb-5 w-full max-w-[244px] sm:my-0 sm:max-w-[340px] lg:max-w-[540px]"
            style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}
          >
            <Image
              src="/media/map/moldova-chisinau-map.png"
              alt={
                isRo
                  ? "Harta Moldovei cu lupa asupra sectoarelor din Chișinău și fabrica Crispol din Bălți"
                  : "Карта Молдовы с лупой районов Кишинёва и фабрикой Crispol в Бельцах"
              }
              fill
              sizes="(max-width: 640px) 244px, (max-width: 1024px) 340px, 540px"
              className="pointer-events-none object-contain select-none"
            />

            {/* Single Dynamic Delivery Trajectory: Bălți Factory -> Currently Hovered/Active Client */}
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            >
              <defs>
                <linearGradient id="activeRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F0F0F" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#9A6344" stopOpacity="1" />
                </linearGradient>
              </defs>

              <path
                data-active-trajectory={activeItem.id}
                d={activeTrajectoryPath}
                fill="none"
                stroke="#F7F5EE"
                strokeWidth="7"
                strokeLinecap="round"
                strokeOpacity="0.78"
              />
              <motion.path
                key={activeItem.id}
                d={activeTrajectoryPath}
                fill="none"
                stroke="url(#activeRouteGrad)"
                strokeWidth="3.2"
                strokeDasharray="7 6"
                strokeLinecap="round"
                initial={reducedMotion ? false : { pathLength: 0.15, opacity: 0.35 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              />
              {!reducedMotion && (
                <circle
                  key={`dot-${activeItem.id}`}
                  r="5.2"
                  fill="#9A6344"
                  stroke="#F7F5EE"
                  strokeWidth="1.6"
                >
                  <animateMotion dur="2.6s" repeatCount="indefinite" path={activeTrajectoryPath} />
                </circle>
              )}
            </svg>

            {/* Interactive Pins Layer */}
            <div className="absolute inset-0 z-20">
              {/* Factory Marker: Bălți */}
              <div
                data-factory-pin
                style={{
                  left: `${FACTORY_PIN.x}%`,
                  top: `${FACTORY_PIN.y}%`,
                }}
                className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
              >
                <span
                  className={`absolute -inset-1.5 rounded-full border border-[#9A6344]/65 sm:-inset-2 ${
                    reducedMotion ? "" : "animate-ping"
                  }`}
                  style={{ animationDuration: "2.8s" }}
                />
                <div className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#F7F5EE] bg-[#0F0F0F] text-[#F7F5EE] shadow-md sm:h-8 sm:w-8 lg:h-9 lg:w-9">
                  <CrispolMark className="h-2.5 w-auto sm:h-3 lg:h-3.5" />
                </div>
                <div className="glass-light absolute bottom-[calc(100%+5px)] left-1/2 -translate-x-[24%] whitespace-nowrap rounded-full px-2 py-0.5 text-[8.5px] font-medium tracking-[-0.01em] text-[#0F0F0F] shadow-sm sm:bottom-[calc(100%+7px)] sm:left-[calc(50%-6px)] sm:translate-x-0 sm:px-3 sm:py-1 sm:text-[10.5px]">
                  <span className="sm:hidden">{factoryShortLabel}</span>
                  <span className="hidden sm:inline">{factoryLabel}</span>
                </div>
              </div>

              {/* 8 Interactive Chișinău Client Pins with Real Human Portraits */}
              {orderedItems.map((item, idx) => {
                const isActive = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      pinRefs.current[item.id] = el;
                    }}
                    type="button"
                    data-client-pin={item.id}
                    onClick={() => goToIndex(idx)}
                    onMouseEnter={() => {
                      setSelectedId(item.id);
                      holdAutoplay();
                    }}
                    onFocus={() => {
                      setSelectedId(item.id);
                      holdAutoplay();
                    }}
                    style={{
                      left: `${item.mapX}%`,
                      top: `${item.mapY}%`,
                    }}
                    aria-pressed={isActive}
                    aria-label={`${isRo ? "Recenzie de la" : "Отзыв от"} ${item.authorName}, ${item.city[locale]}`}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[#9A6344] ${
                      isActive
                        ? "z-30 scale-115 lg:scale-125"
                        : "z-20 scale-100 hover:z-30 hover:scale-112"
                    }`}
                  >
                    {isActive && !reducedMotion && (
                      <span
                        aria-hidden="true"
                        className="absolute -inset-1 rounded-full border-2 border-[#9A6344]/85 animate-ping sm:-inset-1.5"
                        style={{ animationDuration: "2.1s" }}
                      />
                    )}
                    <span
                      style={{ backgroundColor: item.avatarBg }}
                      className={`relative block h-6 w-6 overflow-hidden rounded-full border-2 shadow-md transition-all sm:h-8 sm:w-8 lg:h-10 lg:w-10 ${
                        isActive
                          ? "border-[#F7F5EE] ring-2 ring-[#9A6344]"
                          : "border-[#F7F5EE]/95 opacity-95 group-hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={item.avatarUrl}
                        alt={item.authorName}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Review Card Connected by Leader Line */}
        <div className="min-w-0 lg:col-span-5">
          <div
            ref={cardRef}
            onTouchStart={handleCardTouchStart}
            onTouchEnd={handleCardTouchEnd}
            className="glass-light relative overflow-hidden rounded-[20px] p-3.5 sm:rounded-[24px] sm:p-6 lg:p-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeItem.id}-${locale}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="min-w-0"
              >
                {/* Fixed-Height Card Top Meta: Real Portrait, Author, Sector & In-Header Translate Pill */}
                <div className="flex h-[44px] items-start justify-between gap-2 sm:h-[50px] sm:gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                    <div
                      style={{ backgroundColor: activeItem.avatarBg }}
                      className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#0F0F0F]/15 sm:h-12 sm:w-12"
                    >
                      <Image
                        src={activeItem.avatarUrl}
                        alt={activeItem.authorName}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display truncate text-[14.5px] leading-tight font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[18px]">
                        {activeItem.authorName}
                      </p>
                      <p className="mt-0.5 flex min-w-0 items-center gap-1 text-[11.5px] text-[#5A574F] sm:text-[13px]">
                        <MapPin className="h-3 w-3 shrink-0 text-[#9A6344] sm:h-3.5 sm:w-3.5" />
                        <span className="truncate">
                          {activeItem.city[locale]} · {activeItem.dateLabel[locale]}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Star Rating + Interactive Translate Control (Inside Fixed Header Slot so Arrows Never Shift) */}
                  <div className="flex shrink-0 flex-col items-end justify-center gap-1">
                    <div
                      className="flex items-center gap-0.5 text-[#9A6344]"
                      aria-label="5/5"
                    >
                      {Array.from({ length: activeItem.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
                      ))}
                    </div>
                    {isCrossLanguage && (
                      <button
                        type="button"
                        data-review-translate
                        onClick={toggleTranslation}
                        className="inline-flex items-center gap-1 rounded-full border border-[#9A6344]/35 bg-[#9A6344]/10 px-2 py-0.5 text-[10px] font-medium text-[#7D4B30] transition-colors hover:border-[#9A6344] hover:bg-[#9A6344]/18 sm:px-2.5 sm:text-[11px]"
                      >
                        <Languages className="h-3 w-3 shrink-0" />
                        <span>
                          {isRo
                            ? isTranslated
                              ? "Original (RU)"
                              : "Tradu RO"
                            : isTranslated
                            ? "Оригинал (RO)"
                            : "Перевести"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Uniform Fixed-Height Review Quote */}
                <blockquote className="mt-3 h-[106px] overflow-hidden text-[13.5px] leading-[1.42] text-[#0F0F0F] sm:mt-4 sm:h-[124px] sm:text-[15.5px] sm:leading-[1.52] lg:h-[138px] lg:text-[16px] lg:leading-[1.55]">
                  “{displayedQuote}”
                </blockquote>

                {/* Social Proof Strip: Programmatic Lookup from catalog.ts + Real Photo */}
                {activeProduct && (
                  <div className="mt-3 flex h-[62px] items-center gap-2.5 rounded-[16px] border border-[#0F0F0F]/10 bg-[#F7F5EE] p-2 sm:mt-4 sm:h-[78px] sm:gap-3.5 sm:rounded-[18px] sm:p-3">
                    <button
                      type="button"
                      data-review-photo-btn
                      onClick={() => setLightboxOpen(true)}
                      aria-label={
                        isRo
                          ? `Mărește fotografia reală ${activeProduct.name}`
                          : `Открыть реальное фото модели ${activeProduct.name}`
                      }
                      className="group relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#0F0F0F]/15 bg-[#EFECE4] sm:h-14 sm:w-14"
                    >
                      <Image
                        src={activeItem.reviewPhoto}
                        alt={`${activeCategoryName} ${activeProduct.name} ${activeItem.city[locale]}`}
                        width={112}
                        height={112}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-0.5 bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0F0F0F]/75 text-white backdrop-blur-xs transition-transform group-hover:scale-110 sm:right-1 sm:bottom-1 sm:h-5 sm:w-5">
                        <Expand className="h-2.5 w-2.5" />
                      </span>
                    </button>

                    <div className="min-w-0 flex-1">
                      <span className="block text-[10.5px] font-medium text-[#5A574F] sm:text-[11px]">
                        {isRo
                          ? "Fotografie reală · Model comandat"
                          : "Реальное фото · Заказанная модель"}
                      </span>
                      <Link
                        href={localizePath(`/catalog/${activeProduct.slug}`, locale)}
                        className="group/link mt-0.5 flex items-center justify-between gap-2 text-[#0F0F0F] hover:text-[#9A6344]"
                      >
                        <span className="font-display truncate text-[14px] font-medium sm:text-[16px]">
                          {activeCategoryName} {activeProduct.name}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono-tech text-[11.5px] font-semibold text-[#0F0F0F] group-hover/link:text-[#9A6344] sm:text-[12px]">
                          {formatPriceMdl(activeProduct.priceMdl)}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Prev/Next Navigation & Pin Selector */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#0F0F0F]/10 pt-2.5 sm:mt-5 sm:gap-3 sm:pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-review-prev
                  onClick={() => goToIndex(activeIndex - 1)}
                  aria-label={isRo ? "Recenzia anterioară" : "Предыдущий отзыв"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white sm:h-10 sm:w-10"
                >
                  <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <button
                  type="button"
                  data-review-next
                  onClick={() => goToIndex(activeIndex + 1)}
                  aria-label={isRo ? "Recenzia următoare" : "Следующий отзыв"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white sm:h-10 sm:w-10"
                >
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <span className="font-mono-tech ml-1.5 text-[12px] font-medium text-[#0F0F0F] sm:ml-2 sm:text-[13px]">
                  {activeIndex + 1} / {orderedItems.length}
                </span>
              </div>

              {/* Quick Progress Dots */}
              <div className="flex items-center gap-1.5">
                {orderedItems.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToIndex(idx)}
                      aria-label={`${idx + 1}. ${item.city[locale]}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? "w-6 bg-[#9A6344]"
                          : "w-2 bg-[#0F0F0F]/20 hover:bg-[#0F0F0F]/45"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Full-Size Real Photo Lightbox */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={[activeItem.reviewPhoto]}
        activeIndex={0}
        title={
          activeProduct
            ? `${activeCategoryName} ${activeProduct.name} — ${activeItem.city[locale]}`
            : activeItem.city[locale]
        }
        closeLabel={t.product.closeLightbox}
        prevLabel={t.product.prevPhoto}
        nextLabel={t.product.nextPhoto}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={() => {}}
      />
    </section>
  );
}
