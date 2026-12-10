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
import { BRAND } from "@/data/brand";
import { getProductBySlug } from "@/data/catalog";
import { UI_COPY } from "@/data/i18n";
import {
  MOLDOVA_TESTIMONIALS,
  type MoldovaTestimonial,
} from "@/data/testimonials";
import { formatPriceMdl, localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

interface Point {
  x: number;
  y: number;
}

const SVG_W = 480;
const SVG_H = 560;

/** Simplified stylized outline of Republic of Moldova in 480x560 coordinates */
const MOLDOVA_OUTLINE: readonly Point[] = [
  { x: 51.1, y: 74.5 },
  { x: 110.1, y: 44.3 },
  { x: 153.1, y: 39.6 },
  { x: 192.8, y: 50.7 },
  { x: 230.3, y: 92.0 },
  { x: 286.2, y: 112.6 },
  { x: 307.6, y: 145.9 },
  { x: 324.8, y: 177.6 },
  { x: 352.7, y: 222.1 },
  { x: 378.5, y: 266.5 },
  { x: 408.5, y: 306.2 },
  { x: 428.9, y: 349.0 },
  { x: 399.9, y: 361.7 },
  { x: 357.0, y: 371.2 },
  { x: 329.1, y: 355.4 },
  { x: 305.5, y: 361.7 },
  { x: 299.0, y: 399.8 },
  { x: 275.4, y: 422.0 },
  { x: 290.5, y: 447.4 },
  { x: 277.6, y: 469.6 },
  { x: 246.4, y: 501.4 },
  { x: 219.6, y: 520.4 },
  { x: 212.1, y: 491.8 },
  { x: 217.5, y: 447.4 },
  { x: 215.3, y: 395.0 },
  { x: 223.9, y: 345.9 },
  { x: 211.0, y: 301.4 },
  { x: 174.5, y: 244.3 },
  { x: 144.5, y: 190.3 },
  { x: 114.4, y: 150.7 },
  { x: 75.8, y: 107.8 },
];

const MOLDOVA_PATH =
  MOLDOVA_OUTLINE.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ") + " Z";

const BALTI_FACTORY_PT: Point = { x: 188, y: 142 };
const CHISINAU_HUB_PT: Point = { x: 288, y: 298 };
const ORHEI_PT: Point = { x: 298, y: 200 };
const CAHUL_PT: Point = { x: 232, y: 442 };

function pointInMoldova(px: number, py: number): boolean {
  let inside = false;
  for (let i = 0, j = MOLDOVA_OUTLINE.length - 1; i < MOLDOVA_OUTLINE.length; j = i++) {
    const xi = MOLDOVA_OUTLINE[i].x;
    const yi = MOLDOVA_OUTLINE[i].y;
    const xj = MOLDOVA_OUTLINE[j].x;
    const yj = MOLDOVA_OUTLINE[j].y;
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

interface HalftoneDot {
  x: number;
  y: number;
  r: number;
  accent: boolean;
  opacity: number;
}

/** Deterministic halftone matrix computed at module init so SSR & client match identically */
const MOLDOVA_DOTS: readonly HalftoneDot[] = (() => {
  const dots: HalftoneDot[] = [];
  const step = 10;
  for (let y = 42; y <= 520; y += step) {
    const rowOffset = Math.round(y / step) % 2 === 0 ? 0 : step * 0.45;
    for (let x = 52; x <= 430; x += step) {
      const px = Math.round((x + rowOffset) * 10) / 10;
      const py = y;
      if (!pointInMoldova(px, py)) continue;
      const dBalti = Math.hypot(px - BALTI_FACTORY_PT.x, py - BALTI_FACTORY_PT.y);
      const dChisinau = Math.hypot(px - CHISINAU_HUB_PT.x, py - CHISINAU_HUB_PT.y);
      const minHub = Math.min(dBalti, dChisinau);
      const accent = minHub < 66;
      const r = accent ? 1.85 : 1.5;
      const opacity = accent ? 0.34 : 0.2;
      dots.push({ x: px, y: py, r, accent, opacity });
    }
  }
  return dots;
})();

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

  // Order originals in visitor's active language first, followed by the other language
  const orderedItems = useMemo<MoldovaTestimonial[]>(() => {
    const primary = MOLDOVA_TESTIMONIALS.filter((item) => item.originalLang === locale);
    const secondary = MOLDOVA_TESTIMONIALS.filter((item) => item.originalLang !== locale);
    return [...primary, ...secondary];
  }, [locale]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [translatedIds, setTranslatedIds] = useState<Record<string, boolean>>({});
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const mapStageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const leaderPathRef = useRef<SVGPathElement>(null);
  const leaderGlowRef = useRef<SVGPathElement>(null);
  const leaderStartDotRef = useRef<SVGCircleElement>(null);
  const leaderEndDotRef = useRef<SVGCircleElement>(null);

  const manualHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tiltRafRef = useRef<number | null>(null);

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
      if (tiltRafRef.current) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  // Gentle 7s autoplay when idle, unpaused, and motion is allowed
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

  // Sync dynamic SVG leader line from active pin directly to left edge of review card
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

    const x1 = pinRect.right - stageRect.left + 2;
    const y1 = pinRect.top + pinRect.height / 2 - stageRect.top;
    const x2 = cardRect.left - stageRect.left;
    const y2 = cardRect.top + Math.min(cardRect.height * 0.42, 180) - stageRect.top;

    // Smooth horizontal-first S-curve reaching the left border of the review card
    const dx = Math.max(48, (x2 - x1) * 0.48);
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
  }, [syncLeaderLine, tilt, isTranslated, locale]);

  const handleMapPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const box = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - box.left) / box.width - 0.5;
    const ny = (e.clientY - box.top) / box.height - 0.5;
    const targetRx = Number((-ny * 4.4).toFixed(2));
    const targetRy = Number((nx * 5.2).toFixed(2));
    if (tiltRafRef.current) cancelAnimationFrame(tiltRafRef.current);
    tiltRafRef.current = requestAnimationFrame(() => {
      setTilt({ rx: targetRx, ry: targetRy });
    });
  };

  const handleMapPointerLeave = () => {
    if (tiltRafRef.current) cancelAnimationFrame(tiltRafRef.current);
    setTilt({ rx: 0, ry: 0 });
  };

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
    ? "Fabrica • str. Pușkin 98A"
    : "Фабрика • ул. Пушкина 98А";

  return (
    <section
      id="reviews"
      aria-labelledby="moldova-reviews-heading"
      onKeyDown={handleKeyDown}
      className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      {/* Section Header */}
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
              ? "Case reale din Chișinău, Bălți și toată Moldova"
              : "Живые отзывы из Кишинёва, Бельц и городов Молдовы"}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A574F] sm:text-[16px]">
            {isRo
              ? "Producem în Bălți din 1997 și livrăm gratuit spre Chișinău și în municipiul Bălți. Selectează un pin pe hartă pentru a vedea fotografia reală și părerea clientului."
              : "Производим мебель в Бельцах с 1997 года и бесплатно доставляем в Кишинёв и по Бельцам. Выберите точку на карте, чтобы увидеть реальное фото и отзыв клиента."}
          </p>
        </div>

        {/* Geographic Reach Pill */}
        <div className="glass-light inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2 text-[12px] font-medium text-[#0F0F0F] md:self-auto">
          <Truck className="h-4 w-4 text-[#9A6344]" />
          <span>
            {isRo
              ? "Chișinău (70%) · Bălți (20%) · Moldova"
              : "Кишинёв (70%) · Бельцы (20%) · Молдова"}
          </span>
        </div>
      </div>

      {/* Main 2-Column Interactive Map + Review Card Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative mt-8 grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
      >
        {/* Dynamic Desktop SVG Leader Line Connecting Active Pin to Review Card */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible lg:block"
        >
          <path
            ref={leaderGlowRef}
            fill="none"
            stroke="#F7F5EE"
            strokeOpacity="0.85"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0"
          />
          <path
            ref={leaderPathRef}
            fill="none"
            stroke="#9A6344"
            strokeOpacity="0.88"
            strokeWidth="1.5"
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

        {/* Left Column: 3D Halftone Dotted Moldova Map */}
        <div className="lg:col-span-6">
          <div
            ref={mapStageRef}
            onPointerMove={handleMapPointerMove}
            onPointerLeave={handleMapPointerLeave}
            style={{ perspective: "1100px" }}
            className="relative overflow-hidden rounded-[24px] border border-[#0F0F0F]/12 bg-[#EFECE4]/75 p-3 sm:p-5"
          >
            {/* Subtle Coordinate Watermark */}
            <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#9A6344]" />
              <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[#5A574F] uppercase">
                Moldova · 47.0°N 28.8°E
              </span>
            </div>

            <div className="pointer-events-none absolute top-4 right-5 z-10 hidden sm:block">
              <span className="font-mono-tech rounded-full border border-[#0F0F0F]/10 bg-[#F7F5EE]/90 px-3 py-1 text-[11px] text-[#0F0F0F]/75">
                {isRo ? "10 recenzii verificate" : "10 проверенных отзывов"}
              </span>
            </div>

            {/* Tilted Map Canvas Surface */}
            <div
              style={{
                transform: reducedMotion
                  ? "none"
                  : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative mx-auto aspect-[480/560] w-full max-w-[460px]"
            >
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                role="img"
                aria-label={
                  isRo
                    ? "Harta Republicii Moldova cu livrări Crispol din Bălți spre Chișinău"
                    : "Карта Республики Молдова с маршрутами доставки Crispol из Бельц в Кишинёв"
                }
                className="h-full w-full select-none"
              >
                <defs>
                  <linearGradient id="moldovaTerrainGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F7F5EE" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#E6E1D5" stopOpacity="0.88" />
                  </linearGradient>
                  <linearGradient id="routeArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9A6344" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#0F0F0F" stopOpacity="0.65" />
                  </linearGradient>
                </defs>

                {/* Faint Map Latitude Hairlines */}
                {[140, 280, 420].map((yPos) => (
                  <line
                    key={yPos}
                    x1="20"
                    y1={yPos}
                    x2="460"
                    y2={yPos}
                    stroke="#0F0F0F"
                    strokeOpacity="0.05"
                    strokeDasharray="3 6"
                  />
                ))}

                {/* Moldova Silhouette */}
                <path
                  d={MOLDOVA_PATH}
                  fill="url(#moldovaTerrainGrad)"
                  stroke="#0F0F0F"
                  strokeOpacity="0.16"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />

                {/* Halftone Dotted Texture Inside Moldova */}
                <g aria-hidden="true">
                  {MOLDOVA_DOTS.map((dot, idx) => (
                    <circle
                      key={idx}
                      cx={dot.x}
                      cy={dot.y}
                      r={dot.r}
                      fill={dot.accent ? "#9A6344" : "#0F0F0F"}
                      fillOpacity={dot.opacity}
                    />
                  ))}
                </g>

                {/* Soft Delivery Route Arcs from Bălți Factory */}
                <g fill="none" strokeLinecap="round" aria-hidden="true">
                  {/* Bălți -> Orhei */}
                  <path
                    d={`M ${BALTI_FACTORY_PT.x} ${BALTI_FACTORY_PT.y} Q 252 152 ${ORHEI_PT.x} ${ORHEI_PT.y}`}
                    stroke="#9A6344"
                    strokeOpacity="0.45"
                    strokeWidth="1.3"
                    strokeDasharray="4 4"
                  />

                  {/* Bălți -> Cahul / Southern Moldova reach */}
                  <path
                    d={`M ${BALTI_FACTORY_PT.x} ${BALTI_FACTORY_PT.y} Q 186 305 ${CAHUL_PT.x} ${CAHUL_PT.y}`}
                    stroke="#0F0F0F"
                    strokeOpacity="0.18"
                    strokeWidth="1.2"
                    strokeDasharray="3 5"
                  />

                  {/* Primary Free-Delivery Route: Bălți Factory -> Chișinău */}
                  <path
                    d={`M ${BALTI_FACTORY_PT.x} ${BALTI_FACTORY_PT.y} Q 262 192 ${CHISINAU_HUB_PT.x} ${CHISINAU_HUB_PT.y}`}
                    stroke="url(#routeArcGrad)"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  {!reducedMotion && (
                    <circle r="3.4" fill="#9A6344">
                      <animateMotion
                        dur="3.4s"
                        repeatCount="indefinite"
                        path={`M ${BALTI_FACTORY_PT.x} ${BALTI_FACTORY_PT.y} Q 262 192 ${CHISINAU_HUB_PT.x} ${CHISINAU_HUB_PT.y}`}
                      />
                    </circle>
                  )}
                </g>

                {/* City Reference Micro-labels */}
                <g
                  fill="#0F0F0F"
                  fillOpacity="0.62"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="0.06em"
                >
                  <text x="298" y="176" textAnchor="middle">
                    {isRo ? "ORHEI" : "ОРХЕЙ"}
                  </text>
                  <text x="234" y="458" textAnchor="middle" fillOpacity="0.45">
                    {isRo ? "CAHUL" : "КАГУЛ"}
                  </text>
                  <text x="292" y="384" textAnchor="middle" fillOpacity="0.72">
                    {isRo ? "CHIȘINĂU" : "КИШИНЁВ"}
                  </text>
                </g>
              </svg>

              {/* Interactive Overlay Layer in Same Coordinate Frame */}
              <div className="absolute inset-0">
                {/* Factory Marker: Bălți */}
                <div
                  style={{
                    left: `${(BALTI_FACTORY_PT.x / SVG_W) * 100}%`,
                    top: `${(BALTI_FACTORY_PT.y / SVG_H) * 100}%`,
                  }}
                  className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
                >
                  <span
                    className={`absolute -inset-2 rounded-full border border-[#9A6344]/55 ${
                      reducedMotion ? "" : "animate-ping"
                    }`}
                    style={{ animationDuration: "2.8s" }}
                  />
                  <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F7F5EE] bg-[#0F0F0F] text-[#F7F5EE] shadow-md">
                    <CrispolMark className="h-3.5 w-auto" />
                  </div>
                  <div className="absolute bottom-[calc(100%+7px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE]/95 px-2.5 py-1 text-[10px] font-medium tracking-[-0.01em] text-[#0F0F0F] shadow-sm sm:text-[11px]">
                    {factoryLabel}
                  </div>
                </div>

                {/* 10 Interactive Client Pins */}
                {orderedItems.map((item, idx) => {
                  const isActive = item.id === activeItem.id;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        pinRefs.current[item.id] = el;
                      }}
                      type="button"
                      onClick={() => goToIndex(idx)}
                      onMouseEnter={() => {
                        if (window.innerWidth >= 1024) {
                          setSelectedId(item.id);
                          holdAutoplay();
                        }
                      }}
                      style={{
                        left: `${(item.mapX / SVG_W) * 100}%`,
                        top: `${(item.mapY / SVG_H) * 100}%`,
                      }}
                      aria-pressed={isActive}
                      aria-label={`${isRo ? "Recenzie de la" : "Отзыв от"} ${item.authorName}, ${item.city[locale]}`}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[#9A6344] ${
                        isActive
                          ? "z-30 scale-125"
                          : "z-20 scale-100 hover:z-30 hover:scale-110"
                      }`}
                    >
                      {isActive && !reducedMotion && (
                        <span
                          aria-hidden="true"
                          className="absolute -inset-1.5 rounded-full border-2 border-[#9A6344]/75 animate-ping"
                          style={{ animationDuration: "2.1s" }}
                        />
                      )}
                      <span
                        style={{ backgroundColor: item.avatarBg }}
                        className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 text-[9.5px] font-semibold tracking-tight text-[#F7F5EE] shadow-md transition-all sm:h-8 sm:w-8 sm:text-[10.5px] ${
                          isActive
                            ? "border-[#F7F5EE] ring-2 ring-[#9A6344]"
                            : "border-[#F7F5EE]/90 opacity-90 group-hover:opacity-100"
                        }`}
                      >
                        {item.initials}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Map Legend Footer */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#0F0F0F]/10 pt-3 text-[11px] text-[#5A574F]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0F0F0F]" />
                  {isRo ? "Fabrica Bălți" : "Фабрика Бельцы"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9A6344]" />
                  {isRo ? "Livrare gratuită Bălți ↔ Chișinău" : "Бесплатная доставка Бельцы ↔ Кишинёв"}
                </span>
              </div>
              <span className="font-mono-tech text-[#0F0F0F]/70">
                IDNO {BRAND.idno}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Review Card Connected by Leader Line */}
        <div className="lg:col-span-6">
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
                {/* Card Top Meta: Author, Location & Language Badge */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ backgroundColor: activeItem.avatarBg }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0F0F0F]/10 text-[13px] font-semibold text-[#F7F5EE]"
                    >
                      {activeItem.initials}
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

                  {/* Star Rating + Language Badge */}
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

                {/* Bilingual Instant Translation Button (visible on cross-language reviews) */}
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

                {/* Social Proof Strip: Real Model Photo Thumbnail + Product Link */}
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
                        alt={`${activeProduct.name} — ${activeItem.city[locale]}`}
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
                        {isRo ? "Fotografie reală · Model comandat" : "Реальное фото · Заказанная модель"}
                      </span>
                      <Link
                        href={localizePath(`/catalog/${activeProduct.slug}`, locale)}
                        className="group/link mt-0.5 flex items-center justify-between gap-2 text-[#0F0F0F] hover:text-[#9A6344]"
                      >
                        <span className="font-display truncate text-[16px] font-medium">
                          {activeProduct.category === "sofas"
                            ? isRo
                              ? `Canapea ${activeProduct.name}`
                              : `Диван ${activeProduct.name}`
                            : isRo
                            ? `Pat ${activeProduct.name}`
                            : `Кровать ${activeProduct.name}`}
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

              {/* Compact Quick Dots */}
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
      </div>

      {/* Full-Size Real Photo Lightbox reusing Crispol LightboxModal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={[activeItem.reviewPhoto]}
        activeIndex={0}
        title={
          activeProduct
            ? `${activeProduct.name} — ${activeItem.city[locale]}`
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
