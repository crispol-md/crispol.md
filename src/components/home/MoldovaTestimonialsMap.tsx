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

  // Sync dynamic SVG leader line from outer right rim of active client pin to left border of review card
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

    if (window.innerWidth < 1024) {
      pathEl.setAttribute("opacity", "0");
      glowEl.setAttribute("opacity", "0");
      startDot.setAttribute("opacity", "0");
      endDot.setAttribute("opacity", "0");
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const pinRect = pinEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();

    const x1 = pinRect.right - stageRect.left + 3;
    const y1 = pinRect.top + pinRect.height / 2 - stageRect.top;
    const x2 = cardRect.left - stageRect.left;
    const y2 = cardRect.top + Math.min(cardRect.height * 0.42, 180) - stageRect.top;

    const dx = Math.max(44, (x2 - x1) * 0.48);
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx * 0.72).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;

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
    const ro = new ResizeObserver(() => {
      window.requestAnimationFrame(syncLeaderLine);
    });
    if (stageRef.current) ro.observe(stageRef.current);
    if (cardRef.current) ro.observe(cardRef.current);
    window.addEventListener("resize", syncLeaderLine);
    return () => {
      window.cancelAnimationFrame(rafId);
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
      className="mx-auto max-w-[1260px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      {/* Section Header */}
      <Reveal y={20}>
        <div className="flex flex-col justify-between gap-4 border-b border-[#0F0F0F]/12 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
              {isRo ? "Geografia livrărilor Crispol" : "География доставок Crispol"}
            </span>
            <h2
              id="moldova-reviews-heading"
              className="font-display mt-2 text-[32px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[44px]"
            >
              {isRo
                ? "Case reale din sectoarele Chișinăului"
                : "Живые отзывы по районам Кишинёва"}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A574F] sm:text-[16px]">
              {isRo
                ? "Producem la Bălți din 1997 și livrăm gratuit spre Chișinău. Atinge un client de pe hartă pentru a vedea traseul livrării, fotografia reală și recenzia."
                : "Производим мебель в Бельцах с 1997 года и бесплатно доставляем в Кишинёв. Наведите на любого клиента на карте — траектория доставки протянется прямо к нему."}
            </p>
          </div>

          <div className="glass-light inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2 text-[12px] font-medium text-[#0F0F0F] md:self-auto">
            <Truck className="h-4 w-4 text-[#9A6344]" />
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
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.72, ease: CRISPOL_EASE }}
        onAnimationComplete={syncLeaderLine}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative mt-6 grid items-center gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8"
      >
        {/* Dynamic Desktop SVG Leader Line Connecting Active Pin Outer Rim to Review Card */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible lg:block"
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

        {/* Left Column: Clean Frameless Transparent PNG Map (Scaled Larger Without Card Box) */}
        <div className="lg:col-span-7">
          <div
            className="relative mx-auto w-full max-w-[540px]"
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
              sizes="(max-width: 1024px) 96vw, 540px"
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
                  <stop offset="0%" stopColor="#0F0F0F" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#9A6344" stopOpacity="1" />
                </linearGradient>
              </defs>

              <path
                data-active-trajectory={activeItem.id}
                d={activeTrajectoryPath}
                fill="none"
                stroke="#F7F5EE"
                strokeWidth="6"
                strokeLinecap="round"
                strokeOpacity="0.72"
              />
              <motion.path
                key={activeItem.id}
                d={activeTrajectoryPath}
                fill="none"
                stroke="url(#activeRouteGrad)"
                strokeWidth="2.6"
                strokeDasharray="7 6"
                strokeLinecap="round"
                initial={reducedMotion ? false : { pathLength: 0.15, opacity: 0.35 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              />
              {!reducedMotion && (
                <circle
                  key={`dot-${activeItem.id}`}
                  r="4.8"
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
                  className={`absolute -inset-2 rounded-full border border-[#9A6344]/65 ${
                    reducedMotion ? "" : "animate-ping"
                  }`}
                  style={{ animationDuration: "2.8s" }}
                />
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F7F5EE] bg-[#0F0F0F] text-[#F7F5EE] shadow-md sm:h-9 sm:w-9">
                  <CrispolMark className="h-3.5 w-auto" />
                </div>
                <div className="glass-light absolute bottom-[calc(100%+7px)] left-1/2 -translate-x-[24%] whitespace-nowrap rounded-full px-2.5 py-0.5 text-[9.5px] font-medium tracking-[-0.01em] text-[#0F0F0F] shadow-sm sm:left-[calc(50%-6px)] sm:translate-x-0 sm:px-3 sm:py-1 sm:text-[10.5px]">
                  {factoryLabel}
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
                        ? "z-30 scale-125"
                        : "z-20 scale-100 hover:z-30 hover:scale-112"
                    }`}
                  >
                    {isActive && !reducedMotion && (
                      <span
                        aria-hidden="true"
                        className="absolute -inset-1.5 rounded-full border-2 border-[#9A6344]/85 animate-ping"
                        style={{ animationDuration: "2.1s" }}
                      />
                    )}
                    <span
                      style={{ backgroundColor: item.avatarBg }}
                      className={`relative block h-8 w-8 overflow-hidden rounded-full border-2 shadow-md transition-all sm:h-10 sm:w-10 ${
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
        <div className="lg:col-span-5">
          <div
            ref={cardRef}
            className="glass-light relative rounded-[24px] p-5 sm:p-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeItem.id}-${locale}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                {/* Card Top Meta: Real Portrait, Author, Sector & Original Language Badge */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ backgroundColor: activeItem.avatarBg }}
                      className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#0F0F0F]/15"
                    >
                      <Image
                        src={activeItem.avatarUrl}
                        alt={activeItem.authorName}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-display text-[18px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                        {activeItem.authorName}
                      </p>
                      <p className="flex items-center gap-1 text-[13px] text-[#5A574F]">
                        <MapPin className="h-3.5 w-3.5 text-[#9A6344]" />
                        <span>{activeItem.city[locale]}</span>
                        <span className="text-[#0F0F0F]/30">·</span>
                        <span>{activeItem.dateLabel[locale]}</span>
                      </p>
                    </div>
                  </div>

                  {/* Star Rating + Original Language Pill */}
                  <div className="flex flex-col items-end gap-1.5">
                    <div
                      className="flex items-center gap-0.5 text-[#9A6344]"
                      aria-label="5/5"
                    >
                      {Array.from({ length: activeItem.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    {isCrossLanguage && (
                      <span className="font-mono-tech rounded-full border border-[#0F0F0F]/12 bg-[#EFECE4] px-2.5 py-0.5 text-[10px] font-medium text-[#5A574F] uppercase">
                        {activeItem.originalLang === "ro"
                          ? isRo
                            ? "Original · RO"
                            : "Оригинал · RO"
                          : isRo
                          ? "Original · RU"
                          : "Оригинал · RU"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Review Quote */}
                <blockquote className="mt-5 min-h-[120px] text-[15px] leading-relaxed text-[#0F0F0F] sm:text-[16px]">
                  “{displayedQuote}”
                </blockquote>

                {/* Bilingual Instant Translation Toggle */}
                {isCrossLanguage && (
                  <div className="mt-3">
                    <button
                      type="button"
                      data-review-translate
                      onClick={toggleTranslation}
                      className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[#9A6344]/35 bg-[#9A6344]/10 px-3.5 text-[12px] font-medium text-[#7D4B30] transition-colors hover:border-[#9A6344] hover:bg-[#9A6344]/16"
                    >
                      <Languages className="h-3.5 w-3.5" />
                      <span>
                        {isRo
                          ? isTranslated
                            ? "Arată originalul (RU)"
                            : "Tradu în română"
                          : isTranslated
                          ? "Показать оригинал (RO)"
                          : "Перевести на русский"}
                      </span>
                    </button>
                  </div>
                )}

                {/* Social Proof Strip: Programmatic Lookup from catalog.ts + Real Photo */}
                {activeProduct && (
                  <div className="mt-5 flex items-center gap-3.5 rounded-[18px] border border-[#0F0F0F]/10 bg-[#F7F5EE] p-3">
                    <button
                      type="button"
                      data-review-photo-btn
                      onClick={() => setLightboxOpen(true)}
                      aria-label={
                        isRo
                          ? `Mărește fotografia reală ${activeProduct.name}`
                          : `Открыть реальное фото модели ${activeProduct.name}`
                      }
                      className="group relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#0F0F0F]/15 bg-[#EFECE4]"
                    >
                      <Image
                        src={activeItem.reviewPhoto}
                        alt={`${activeCategoryName} ${activeProduct.name} — ${activeItem.city[locale]}`}
                        width={112}
                        height={112}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0F0F0F]/75 text-white backdrop-blur-xs transition-transform group-hover:scale-110">
                        <Expand className="h-2.5 w-2.5" />
                      </span>
                    </button>

                    <div className="min-w-0 flex-1">
                      <span className="block text-[11px] font-medium text-[#5A574F]">
                        {isRo
                          ? "Fotografie reală · Model comandat"
                          : "Реальное фото · Заказанная модель"}
                      </span>
                      <Link
                        href={localizePath(`/catalog/${activeProduct.slug}`, locale)}
                        className="group/link mt-0.5 flex items-center justify-between gap-2 text-[#0F0F0F] hover:text-[#9A6344]"
                      >
                        <span className="font-display truncate text-[16px] font-medium">
                          {activeCategoryName} {activeProduct.name}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono-tech text-[12px] font-semibold text-[#0F0F0F] group-hover/link:text-[#9A6344]">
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
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F0F0F]/10 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-review-prev
                  onClick={() => goToIndex(activeIndex - 1)}
                  aria-label={isRo ? "Recenzia anterioară" : "Предыдущий отзыв"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  data-review-next
                  onClick={() => goToIndex(activeIndex + 1)}
                  aria-label={isRo ? "Recenzia următoare" : "Следующий отзыв"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="font-mono-tech ml-2 text-[13px] font-medium text-[#0F0F0F]">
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
