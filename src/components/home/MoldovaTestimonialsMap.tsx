"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Languages,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Star,
  Truck,
} from "lucide-react";
import { CrispolMark } from "@/components/brand/CrispolLogo";
import { Reveal } from "@/components/ui/MotionReveal";
import { UI_COPY } from "@/data/i18n";
import { MAP_REVIEWS, type ClientReview } from "@/data/reviews";
import { formatPriceMdl, getCategoryLabel, localizePath } from "@/lib/format";
import type { Locale, TestimonialProductMeta } from "@/types/catalog";

const LightboxModal = dynamic(
  () => import("@/components/product/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

const MAP_WIDTH = 768;
const MAP_HEIGHT = 1024;
const FACTORY_PIN = { x: 37.5, y: 28.5 } as const;
const CHISINAU_HUB_PIN = { x: 57.5, y: 34.6 } as const;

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

function toMapCoords(xPercent: number, yPercent: number) {
  return {
    x: (xPercent / 100) * MAP_WIDTH,
    y: (yPercent / 100) * MAP_HEIGHT,
  };
}

function buildCurve(
  fromXPercent: number,
  fromYPercent: number,
  toXPercent: number,
  toYPercent: number,
  curveX = 18,
  curveY = -16,
  includeMove = true
): string {
  const p0 = toMapCoords(fromXPercent, fromYPercent);
  const p1 = toMapCoords(toXPercent, toYPercent);
  const cx = (p0.x + p1.x) / 2 + curveX;
  const cy = (p0.y + p1.y) / 2 + curveY;
  const cmd = includeMove ? `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} ` : "";
  return `${cmd}Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
}

const TRUNK_ROUTE_PATH = buildCurve(
  FACTORY_PIN.x,
  FACTORY_PIN.y,
  CHISINAU_HUB_PIN.x,
  CHISINAU_HUB_PIN.y,
  26,
  -22
);

function buildActiveDeliveryPath(item: ClientReview): string {
  const targetX = item.mapX ?? CHISINAU_HUB_PIN.x;
  const targetY = item.mapY ?? CHISINAU_HUB_PIN.y;
  if (item.regionGroup === "balti") {
    return buildCurve(FACTORY_PIN.x, FACTORY_PIN.y, targetX, targetY, -6, -18);
  }
  const spokeSegment = buildCurve(
    CHISINAU_HUB_PIN.x,
    CHISINAU_HUB_PIN.y,
    targetX,
    targetY,
    14,
    -10,
    false
  );
  return `${TRUNK_ROUTE_PATH} ${spokeSegment}`;
}

interface MoldovaTestimonialsMapProps {
  initialId?: string;
  archive?: boolean;
  locale: Locale;
  productMetaBySlug: Record<string, TestimonialProductMeta>;
}

export function MoldovaTestimonialsMap({
  initialId,
  archive,
  locale,
  productMetaBySlug,
}: MoldovaTestimonialsMapProps) {
  const t = UI_COPY[locale];
  const isRo = locale === "ro";
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotion
  );

  // Bilingual ordering: native language originals first, second language after with translate toggle
  const orderedItems = useMemo<ClientReview[]>(() => {
    const primary = MAP_REVIEWS.filter((item) => item.originalLang === locale);
    const secondary = MAP_REVIEWS.filter((item) => item.originalLang !== locale);
    return [...primary, ...secondary];
  }, [locale]);

  const [selectedId, setSelectedId] = useState<string | null>(initialId ?? null);
  const [translatedIds, setTranslatedIds] = useState<Record<string, boolean>>({});
  const [autoPlay, setAutoPlay] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sectionInView, setSectionInView] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxActivated, setLightboxActivated] = useState(false);
  const [lightboxPhotoIdx, setLightboxPhotoIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  if (lightboxOpen && !lightboxActivated) {
    setLightboxActivated(true);
  }

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mapViewportRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const leaderPathRef = useRef<SVGPathElement>(null);
  const leaderGlowRef = useRef<SVGPathElement>(null);
  const leaderStartDotRef = useRef<SVGCircleElement>(null);
  const leaderEndDotRef = useRef<SVGCircleElement>(null);

  const manualHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cardTouchStartRef = useRef<{ x: number; y: number } | null>(null);
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef<{
    pointerId?: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const pinchRef = useRef<{
    startDist: number;
    startZoom: number;
    startPanX: number;
    startPanY: number;
    startMidX: number;
    startMidY: number;
  } | null>(null);
  const lastTapRef = useRef(0);
  const suppressClickRef = useRef(false);

  const activeIndex = useMemo(() => {
    if (!selectedId) return 0;
    const idx = orderedItems.findIndex((item) => item.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [orderedItems, selectedId]);

  const activeItem = orderedItems[activeIndex] ?? orderedItems[0];
  const activeProduct = productMetaBySlug[activeItem.productSlug];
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

  // Pause autoplay & SVG/CSS pulse loops whenever reviews section is offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || !sectionInView || reducedMotion || paused || lightboxOpen) return;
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
  }, [autoPlay, sectionInView, orderedItems, paused, reducedMotion, lightboxOpen]);

  const goToIndex = useCallback(
    (index: number) => {
      const wrapped = (index + orderedItems.length) % orderedItems.length;
      setSelectedId(orderedItems[wrapped].id);
      holdAutoplay();
    },
    [orderedItems, holdAutoplay]
  );

  // Sync dynamic SVG leader line from active client pin rim to review card (mobile upward + desktop horizontal)
  const syncLeaderLine = useCallback(() => {
    const stageEl = stageRef.current;
    const vpEl = mapViewportRef.current;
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
    const vpRect = vpEl?.getBoundingClientRect();
    const pinRect = pinEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();

    const pinCenterX = pinRect.left + pinRect.width / 2;
    const pinCenterY = pinRect.top + pinRect.height / 2;
    if (
      vpRect &&
      (pinCenterX < vpRect.left - 2 ||
        pinCenterX > vpRect.right + 2 ||
        pinCenterY < vpRect.top - 2 ||
        pinCenterY > vpRect.bottom + 2)
    ) {
      pathEl.setAttribute("opacity", "0");
      glowEl.setAttribute("opacity", "0");
      startDot.setAttribute("opacity", "0");
      endDot.setAttribute("opacity", "0");
      return;
    }

    let x1: number;
    let y1: number;
    let x2: number;
    let y2: number;
    let d: string;

    if (window.innerWidth >= 1024) {
      x1 = pinRect.right - stageRect.left + 3;
      y1 = pinRect.top + pinRect.height / 2 - stageRect.top;
      x2 = cardRect.left - stageRect.left;
      y2 = cardRect.top + Math.min(cardRect.height * 0.42, 180) - stageRect.top;

      const dx = Math.max(44, (x2 - x1) * 0.48);
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx * 0.72).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    } else {
      x1 = pinCenterX - stageRect.left;
      y1 = Math.max(
        vpRect ? vpRect.top - stageRect.top + 2 : -9999,
        pinRect.top - stageRect.top - 3
      );
      x2 = cardRect.left + cardRect.width * 0.5 - stageRect.left;
      y2 = cardRect.bottom - stageRect.top;

      const dy = Math.max(24, (y1 - y2) * 0.52);
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${(y1 - dy).toFixed(1)}, ${x2.toFixed(1)} ${(y2 + dy * 0.65).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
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

  const clampPan = useCallback((nextX: number, nextY: number, nextZoom: number) => {
    if (nextZoom <= 1.01) return { x: 0, y: 0 };
    const rect = mapViewportRef.current?.getBoundingClientRect();
    if (!rect) return { x: nextX, y: nextY };
    const maxX = (rect.width * (nextZoom - 1)) / 2 + 24;
    const maxY = (rect.height * (nextZoom - 1)) / 2 + 24;
    return {
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY)),
    };
  }, []);

  const applyZoomPan = useCallback(
    (rawZoom: number, rawX: number, rawY: number) => {
      const nextZoom = Math.max(1, Math.min(2.4, Number(rawZoom.toFixed(3))));
      const clamped = clampPan(rawX, rawY, nextZoom);
      zoomRef.current = nextZoom;
      panRef.current = clamped;
      setZoom(nextZoom);
      setPan(clamped);
    },
    [clampPan]
  );

  const zoomIn = useCallback(() => {
    holdAutoplay();
    applyZoomPan(zoomRef.current + 0.4, panRef.current.x, panRef.current.y);
  }, [applyZoomPan, holdAutoplay]);

  const zoomOut = useCallback(() => {
    holdAutoplay();
    applyZoomPan(zoomRef.current - 0.4, panRef.current.x, panRef.current.y);
  }, [applyZoomPan, holdAutoplay]);

  const resetZoom = useCallback(() => {
    applyZoomPan(1, 0, 0);
  }, [applyZoomPan]);

  // Native non-passive touch & pinch-wheel listeners for smooth zoom/pan without breaking page vertical scroll
  useEffect(() => {
    const vp = mapViewportRef.current;
    if (!vp) return;

    const isControlOrPin = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(target.closest("button[data-client-pin], [data-map-controls]"));

    const getTouchDist = (t1: Touch, t2: Touch) =>
      Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        setIsInteracting(true);
        holdAutoplay();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        dragRef.current = null;
        pinchRef.current = {
          startDist: Math.max(12, getTouchDist(t1, t2)),
          startZoom: zoomRef.current,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
          startMidX: (t1.clientX + t2.clientX) / 2,
          startMidY: (t1.clientY + t2.clientY) / 2,
        };
      } else if (e.touches.length === 1 && !isControlOrPin(e.target)) {
        const t = e.touches[0];
        dragRef.current = {
          startX: t.clientX,
          startY: t.clientY,
          originX: panRef.current.x,
          originY: panRef.current.y,
          moved: false,
        };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchRef.current) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const dist = getTouchDist(t1, t2);
        const midX = (t1.clientX + t2.clientX) / 2;
        const midY = (t1.clientY + t2.clientY) / 2;
        const nextZoom = pinchRef.current.startZoom * (dist / pinchRef.current.startDist);
        applyZoomPan(
          nextZoom,
          pinchRef.current.startPanX + (midX - pinchRef.current.startMidX),
          pinchRef.current.startPanY + (midY - pinchRef.current.startMidY)
        );
      } else if (
        e.touches.length === 1 &&
        dragRef.current &&
        zoomRef.current > 1.02
      ) {
        const t = e.touches[0];
        const dx = t.clientX - dragRef.current.startX;
        const dy = t.clientY - dragRef.current.startY;
        if (!dragRef.current.moved && Math.hypot(dx, dy) > 6) {
          dragRef.current.moved = true;
          setIsInteracting(true);
          holdAutoplay();
        }
        if (dragRef.current.moved) {
          e.preventDefault();
          applyZoomPan(
            zoomRef.current,
            dragRef.current.originX + dx,
            dragRef.current.originY + dy
          );
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) {
        pinchRef.current = null;
      }
      if (e.touches.length === 0) {
        const wasTap =
          dragRef.current && !dragRef.current.moved && !isControlOrPin(e.target);
        if (wasTap) {
          const now = Date.now();
          if (now - lastTapRef.current < 280) {
            holdAutoplay();
            if (zoomRef.current > 1.15) {
              applyZoomPan(1, 0, 0);
            } else {
              applyZoomPan(1.75, panRef.current.x, panRef.current.y);
            }
            lastTapRef.current = 0;
          } else {
            lastTapRef.current = now;
          }
        }
        dragRef.current = null;
        setIsInteracting(false);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      holdAutoplay();
      const nextZoom = zoomRef.current * (1 - e.deltaY * 0.008);
      applyZoomPan(nextZoom, panRef.current.x, panRef.current.y);
    };

    vp.addEventListener("touchstart", onTouchStart, { passive: false });
    vp.addEventListener("touchmove", onTouchMove, { passive: false });
    vp.addEventListener("touchend", onTouchEnd, { passive: true });
    vp.addEventListener("touchcancel", onTouchEnd, { passive: true });
    vp.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      vp.removeEventListener("touchstart", onTouchStart);
      vp.removeEventListener("touchmove", onTouchMove);
      vp.removeEventListener("touchend", onTouchEnd);
      vp.removeEventListener("touchcancel", onTouchEnd);
      vp.removeEventListener("wheel", onWheel);
    };
  }, [applyZoomPan, holdAutoplay]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(syncLeaderLine);
    const settleTimer = window.setTimeout(syncLeaderLine, 320);
    const revealTimer = window.setTimeout(syncLeaderLine, 760);
    const ro = new ResizeObserver(() => {
      window.requestAnimationFrame(syncLeaderLine);
    });
    if (stageRef.current) ro.observe(stageRef.current);
    if (cardRef.current) ro.observe(cardRef.current);
    window.addEventListener("resize", syncLeaderLine);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.clearTimeout(revealTimer);
      window.removeEventListener("resize", syncLeaderLine);
      ro.disconnect();
    };
  }, [syncLeaderLine, isTranslated, locale, zoom, pan, sectionInView]);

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

  const factoryShortLabel = isRo ? "Bălți · Pușkin 98" : "Бельцы · Пушкина 98";
  const factoryLabel = isRo
    ? "Crispol • Bălți, str. Pușkin 98"
    : "Crispol • Бельцы, ул. Пушкина 98";
  const chisinauHubLabel = "Calea Orheiului";

  const activeTrajectoryPath = useMemo(
    () => buildActiveDeliveryPath(activeItem),
    [activeItem]
  );

  const chisinauSpokes = useMemo(
    () =>
      orderedItems
        .filter((item) => item.regionGroup === "chisinau")
        .map((item) => ({
          id: item.id,
          d: buildCurve(
            CHISINAU_HUB_PIN.x,
            CHISINAU_HUB_PIN.y,
            item.mapX ?? CHISINAU_HUB_PIN.x,
            item.mapY ?? CHISINAU_HUB_PIN.y,
            14,
            -10
          ),
        })),
    [orderedItems]
  );

  const activeCategoryName = activeProduct
    ? getCategoryLabel(activeProduct.category, locale)
    : "";

  const animateEffects = sectionInView && !reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="reviews-map"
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
              className="font-display mt-1.5 text-[28px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:mt-2 sm:text-[40px] lg:text-[44px]"
            >
              {isRo
                ? "Recenzii din sectoarele Chișinăului"
                : "Отзывы клиентов из Кишинёва"}
            </h2>
            {!reducedMotion && (
              <button className="mt-2 min-h-11 text-sm underline underline-offset-4" aria-pressed={autoPlay}
                onClick={() => setAutoPlay(value => !value)}>
                {locale === "ro" ? (autoPlay ? "Oprește derularea" : "Derulare automată")
                  : (autoPlay ? "Остановить смену отзывов" : "Листать автоматически")}
              </button>
            )}
            <p className="mt-1.5 text-[13px] leading-snug text-[#5A574F] sm:mt-2.5 sm:text-[15px] sm:leading-relaxed lg:text-[16px]">
              {isRo
                ? "Producem la Bălți (str. Pușkin 98), livrăm săptămânal prin punctul Calea Orheiului în toate sectoarele din Chișinău. Alege un punct de pe hartă."
                : "Производим мебель в Бельцах (ул. Пушкина 98), привозим в Кишинёв через точку на Calea Orheiului и доставляем по районам города. Нажмите на точку, чтобы прочитать отзыв."}
            </p>
          </div>

          <div className="glass-light inline-flex shrink-0 items-center gap-2 self-start rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#0F0F0F] sm:px-4 sm:py-2 sm:text-[12px] lg:self-auto">
            <Truck className="h-3.5 w-3.5 text-[#9A6344] sm:h-4 sm:w-4" />
            <span>
              {isRo
                ? "Bălți → Calea Orheiului → Chișinău"
                : "Бельцы → Calea Orheiului → районы"}
            </span>
          </div>
        </div>
      </Reveal>

      {/* Main 2-Column Unframed Stage */}
      <Reveal y={20} duration={0.72}>
        <div
          ref={stageRef}
          data-reviews-stage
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

          {/* Left Column on Desktop (Below Card on Mobile): Zoomable Tight-Cropped Chișinău & Bălți Map */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <div
              ref={mapViewportRef}
              data-map-viewport
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse" || e.button !== 0 || zoomRef.current <= 1.02) return;
                if (
                  e.target instanceof Element &&
                  e.target.closest("button[data-client-pin], [data-map-controls]")
                ) {
                  return;
                }
                e.currentTarget.setPointerCapture(e.pointerId);
                dragRef.current = {
                  pointerId: e.pointerId,
                  startX: e.clientX,
                  startY: e.clientY,
                  originX: panRef.current.x,
                  originY: panRef.current.y,
                  moved: false,
                };
              }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse" || !dragRef.current) return;
                const dx = e.clientX - dragRef.current.startX;
                const dy = e.clientY - dragRef.current.startY;
                if (!dragRef.current.moved && Math.hypot(dx, dy) > 4) {
                  dragRef.current.moved = true;
                  setIsInteracting(true);
                  holdAutoplay();
                }
                if (dragRef.current.moved) {
                  applyZoomPan(
                    zoomRef.current,
                    dragRef.current.originX + dx,
                    dragRef.current.originY + dy
                  );
                }
              }}
              onPointerUp={(e) => {
                if (e.pointerType !== "mouse") return;
                if (dragRef.current?.moved) {
                  suppressClickRef.current = true;
                  window.setTimeout(() => {
                    suppressClickRef.current = false;
                  }, 80);
                }
                dragRef.current = null;
                setIsInteracting(false);
              }}
              onPointerCancel={() => {
                dragRef.current = null;
                setIsInteracting(false);
              }}
              onDoubleClick={(e) => {
                if (suppressClickRef.current) return;
                if (
                  e.target instanceof Element &&
                  e.target.closest("button[data-client-pin], [data-map-controls]")
                ) {
                  return;
                }
                holdAutoplay();
                if (zoomRef.current > 1.15) {
                  applyZoomPan(1, 0, 0);
                } else {
                  applyZoomPan(1.75, panRef.current.x, panRef.current.y);
                }
              }}
              style={{ touchAction: zoom > 1.02 ? "none" : "pan-y" }}
              className={`relative mx-auto w-full max-w-[440px] aspect-[343/396] overflow-hidden rounded-[24px] border border-[#0F0F0F]/10 bg-[#F4F1E8]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] select-none lg:max-w-[540px] lg:aspect-[3/4] lg:rounded-[28px] lg:border-transparent lg:bg-transparent lg:shadow-none ${
                zoom > 1.02 ? (isInteracting ? "cursor-grabbing" : "cursor-grab") : ""
              }`}
            >
              {/* Interactive Zoom & Pan Transform Layer */}
              <div
                data-map-zoom-layer
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: `translate3d(${pan.x.toFixed(1)}px, ${pan.y.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`,
                  transformOrigin: "50% 50%",
                  transition: isInteracting
                    ? "none"
                    : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {/* Inner 768:1024 Coordinate-Locked Map Canvas (Tightly Cropped Around Bălți + Chișinău on Mobile/Tablet) */}
                <div
                  className="absolute top-1/2 left-1/2 w-[180%] -translate-x-[53%] -translate-y-[43.8%] lg:static lg:top-auto lg:left-auto lg:w-full lg:translate-x-0 lg:translate-y-0"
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
                    quality={90}
                    sizes="(max-width: 1024px) 96vw, 540px"
                    className="pointer-events-none object-contain select-none"
                  />

                  {/* Dynamic Delivery Routes: Trunk (Bălți -> Calea Orheiului), Spokes (Calea Orheiului -> Sectors), Active Route */}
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
                      {!reducedMotion && (
                        <mask id={`routeMask-${activeItem.id}`}>
                          <path
                            key={`mask-${activeItem.id}`}
                            d={activeTrajectoryPath}
                            pathLength={1}
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="14"
                            strokeLinecap="round"
                            className="map-trajectory-mask-draw"
                          />
                        </mask>
                      )}
                    </defs>

                    {/* Permanent Baseline Trunk Line: Bălți -> Calea Orheiului */}
                    <path
                      data-trunk-route
                      d={TRUNK_ROUTE_PATH}
                      fill="none"
                      stroke="#0F0F0F"
                      strokeOpacity="0.22"
                      strokeWidth="2.2"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />

                    {/* Thin Last-Mile Spokes from Calea Orheiului to Chișinău Sectors */}
                    {chisinauSpokes.map((spoke) => (
                      <path
                        key={spoke.id}
                        data-hub-spoke={spoke.id}
                        d={spoke.d}
                        fill="none"
                        stroke="#9A6344"
                        strokeOpacity="0.3"
                        strokeWidth="1.35"
                        strokeDasharray="3 4"
                        strokeLinecap="round"
                      />
                    ))}

                    <path
                      data-active-trajectory={activeItem.id}
                      d={activeTrajectoryPath}
                      fill="none"
                      stroke="#F7F5EE"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeOpacity="0.78"
                    />
                    <path
                      key={activeItem.id}
                      d={activeTrajectoryPath}
                      fill="none"
                      stroke="url(#activeRouteGrad)"
                      strokeWidth="3.2"
                      strokeDasharray="7 6"
                      strokeLinecap="round"
                      mask={!reducedMotion ? `url(#routeMask-${activeItem.id})` : undefined}
                    />
                    {animateEffects && (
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
                          animateEffects ? "animate-ping" : ""
                        }`}
                        style={{ animationDuration: "2.8s" }}
                      />
                      <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F7F5EE] bg-[#0F0F0F] text-[#F7F5EE] shadow-md sm:h-9 sm:w-9">
                        <CrispolMark className="h-3 w-auto lg:h-3.5" />
                      </div>
                      <div
                        data-factory-pin-label
                        className="glass-light absolute bottom-[calc(100%+6px)] left-1/2 -translate-x-[52%] whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-[-0.01em] text-[#0F0F0F] shadow-sm sm:bottom-[calc(100%+7px)] sm:-translate-x-[86%] sm:px-3 sm:py-1 sm:text-[10.5px]"
                      >
                        <span className="sm:hidden">{factoryShortLabel}</span>
                        <span className="hidden sm:inline">{factoryLabel}</span>
                      </div>
                    </div>

                    {/* Chișinău Logistics Hub: High-Contrast Black Capsule Calea Orheiului */}
                    <div
                      data-chisinau-hub-pin
                      style={{
                        left: `${CHISINAU_HUB_PIN.x}%`,
                        top: `${CHISINAU_HUB_PIN.y}%`,
                      }}
                      className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F7F5EE] bg-[#0F0F0F] text-[#EFE3DA] shadow-md sm:h-8 sm:w-8">
                        <Truck className="h-3.5 w-3.5" />
                      </div>
                      <div
                        data-chisinau-hub-label
                        className="absolute bottom-[calc(100%+5px)] left-1/2 inline-flex -translate-x-[28%] items-center gap-1.5 whitespace-nowrap rounded-full border border-white/18 bg-[#0F0F0F] px-2.5 py-1 text-[10px] font-medium tracking-[-0.01em] text-[#F7F5EE] shadow-[0_6px_18px_rgba(15,15,15,0.28)] sm:px-3 sm:text-[11px]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A6344]" />
                        <span>{chisinauHubLabel}</span>
                      </div>
                    </div>

                    {/* 8 Interactive Chișinău Sector Client Pins */}
                    {orderedItems.map((item, idx) => {
                      const isActive = item.id === activeItem.id;
                      const pinX = item.mapX ?? FACTORY_PIN.x;
                      const pinY = item.mapY ?? FACTORY_PIN.y;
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
                            left: `${pinX}%`,
                            top: `${pinY}%`,
                          }}
                          aria-pressed={isActive}
                          aria-label={`${isRo ? "Recenzie de la" : "Отзыв от"} ${item.authorName}, ${item.city[locale]}`}
                          className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[#9A6344] ${
                            isActive
                              ? "z-30 scale-115 lg:scale-125"
                              : "z-20 scale-100 hover:z-30 hover:scale-112"
                          }`}
                        >
                          {isActive && animateEffects && (
                            <span
                              aria-hidden="true"
                              className="absolute -inset-1 rounded-full border-2 border-[#9A6344]/85 animate-ping sm:-inset-1.5"
                              style={{ animationDuration: "2.1s" }}
                            />
                          )}
                          <span
                            style={{ backgroundColor: item.avatarBg }}
                            className={`relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 shadow-md transition-all sm:h-10 sm:w-10 ${
                              isActive
                                ? "border-[#F7F5EE] ring-2 ring-[#9A6344]"
                                : "border-[#F7F5EE]/95 opacity-95 group-hover:opacity-100"
                            }`}
                          >
                            {item.avatarUrl ? (
                              <Image
                                src={item.avatarUrl}
                                alt={item.authorName}
                                width={120}
                                height={120}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="font-display text-[11px] font-medium text-white sm:text-[12px]">
                                {item.initials}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Floating Liquid Glass Zoom Controls Pill */}
              <div
                data-map-controls
                className="glass-light absolute right-3 bottom-3 z-30 flex items-center gap-1 rounded-full p-1 shadow-sm"
              >
                <button
                  type="button"
                  data-map-zoom-out
                  onClick={zoomOut}
                  disabled={zoom <= 1.01}
                  aria-label={isRo ? "Micșorează harta" : "Уменьшить карту"}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F]/8 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  data-map-zoom-reset
                  onClick={resetZoom}
                  disabled={zoom <= 1.01}
                  aria-label={isRo ? "Resetează scara hărții" : "Сбросить масштаб"}
                  className="font-mono-tech inline-flex h-7 items-center gap-1 rounded-full px-2 text-[11px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F]/8 disabled:cursor-default disabled:hover:bg-transparent"
                >
                  <span>{Math.round(zoom * 100)}%</span>
                  {zoom > 1.01 && <RotateCcw className="h-3 w-3 text-[#9A6344]" />}
                </button>
                <button
                  type="button"
                  data-map-zoom-in
                  onClick={zoomIn}
                  disabled={zoom >= 2.39}
                  aria-label={isRo ? "Mărește harta" : "Приблизить карту"}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F]/8 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column on Desktop (Above Map on Mobile): Editorial Review Card Connected by Leader Line */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <div
              ref={cardRef}
              onTouchStart={handleCardTouchStart}
              onTouchEnd={handleCardTouchEnd}
              className="glass-light relative overflow-hidden rounded-[20px] p-3.5 sm:rounded-[24px] sm:p-6 lg:p-7"
            >
              <div key={`${activeItem.id}-${locale}`} className="crispol-step-enter min-w-0">
                {/* Fixed-Height Card Top Meta: Real Portrait, Author, Sector & In-Header Translate Pill */}
                <div className="flex h-[44px] items-start justify-between gap-2 sm:h-[50px] sm:gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                    <div
                      style={{ backgroundColor: activeItem.avatarBg }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#0F0F0F]/15 sm:h-12 sm:w-12"
                    >
                      {activeItem.avatarUrl ? (
                        <Image
                          src={activeItem.avatarUrl}
                          alt={activeItem.authorName}
                          width={96}
                          height={96}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="font-display text-[13px] font-medium text-white sm:text-[15px]">
                          {activeItem.initials}
                        </span>
                      )}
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

                  {/* Star Rating + Interactive Translate Control */}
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
                        className="inline-flex items-center gap-1 rounded-full border border-[#9A6344]/35 bg-[#9A6344]/12 px-2 py-0.5 text-[10px] font-medium text-[#7D4B30] transition-colors hover:border-[#9A6344] hover:bg-[#9A6344]/20 sm:px-2.5 sm:text-[11px]"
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

                {/* Complete Unclipped Review Quote */}
                <blockquote className="mt-3 min-h-[118px] text-[13.5px] leading-[1.48] text-[#0F0F0F] sm:mt-4 sm:min-h-[136px] sm:text-[15.5px] sm:leading-[1.54] lg:min-h-[148px] lg:text-[16px] lg:leading-[1.56]">
                  “{displayedQuote}”
                </blockquote>

                {/* Social Proof Strip */}
                {activeProduct && (
                  <div className="mt-3 flex h-[62px] items-center gap-2.5 rounded-[16px] border border-white/80 bg-white/55 p-2 ring-1 ring-[#0F0F0F]/8 sm:mt-4 sm:h-[78px] sm:gap-3.5 sm:rounded-[18px] sm:p-3">
                    <button
                      type="button"
                      data-review-photo-btn
                      onClick={() => {
                        setLightboxPhotoIdx(0);
                        setLightboxOpen(true);
                      }}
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
                      <span className="absolute right-0.5 bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0F0F0F]/75 text-white transition-transform group-hover:scale-110 sm:right-1 sm:bottom-1 sm:h-5 sm:w-5">
                        <Expand className="h-2.5 w-2.5" />
                      </span>
                    </button>

                    <div className="min-w-0 flex-1">
                      <span className="block text-[10.5px] font-medium text-[#5A574F] sm:text-[11px]">
                        {isRo
                          ? "Fotografie din arhiva Crispol"
                          : "Фото модели из архива Crispol"}
                      </span>
                      <Link
                        href={localizePath(`/catalog/${activeProduct.slug}`, locale)}
                        className="group/link mt-0.5 flex items-center justify-between gap-2 text-[#0F0F0F] hover:text-[#9A6344]"
                      >
                        <span className="font-display truncate text-[14px] font-medium sm:text-[16px]">
                          {activeCategoryName} {activeProduct.name}
                        </span>
                        <span className="font-mono-tech inline-flex shrink-0 items-center gap-1 text-[11.5px] font-semibold text-[#0F0F0F] group-hover/link:text-[#9A6344] sm:text-[12px]">
                          {formatPriceMdl(activeProduct.priceMdl)}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Prev/Next Navigation & Pin Selector */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#0F0F0F]/10 pt-2.5 sm:mt-5 sm:gap-3 sm:pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-review-prev
                    onClick={() => goToIndex(activeIndex - 1)}
                    aria-label={isRo ? "Recenzia anterioară" : "Предыдущий отзыв"}
                    className="glass-btn-light inline-flex h-8 w-8 items-center justify-center rounded-full active:scale-95 sm:h-10 sm:w-10"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                  <button
                    type="button"
                    data-review-next
                    onClick={() => goToIndex(activeIndex + 1)}
                    aria-label={isRo ? "Recenzia următoare" : "Следующий отзыв"}
                    className="glass-btn-light inline-flex h-8 w-8 items-center justify-center rounded-full active:scale-95 sm:h-10 sm:w-10"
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
        </div>
      </Reveal>

      {/* Bottom CTA to Full /reviews Archive */}
      <div className="mt-7 flex justify-center sm:mt-10">
        <Link
          href={archive?"#review-list":localizePath("/reviews", locale)}
          data-map-all-reviews-cta
          className="glass-btn-dark group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-medium transition-transform hover:-translate-y-px active:scale-[0.98]"
        >
          <span>
            {isRo
              ? "Vezi toate fotografiile reale și recenziile"
              : "Смотреть все реальные фото и отзывы"}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Deferred Full-Size Real Photo Lightbox (supports all realPhotos of active item) */}
      {lightboxActivated && (
        <LightboxModal
          isOpen={lightboxOpen}
          images={activeItem.realPhotos}
          activeIndex={Math.min(lightboxPhotoIdx, activeItem.realPhotos.length - 1)}
          title={
            activeProduct
              ? `${activeCategoryName} ${activeProduct.name} · ${activeItem.city[locale]}`
              : activeItem.city[locale]
          }
          closeLabel={t.product.closeLightbox}
          prevLabel={t.product.prevPhoto}
          nextLabel={t.product.nextPhoto}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={(nextIdx) => setLightboxPhotoIdx(nextIdx)}
        />
      )}
    </section>
  );
}
