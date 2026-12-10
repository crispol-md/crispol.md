"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Phone,
  ShoppingBag,
  X,
} from "lucide-react";
import { CrispolLogo, CrispolMark } from "@/components/brand/CrispolLogo";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";

const ISLAND_EASE = [0.22, 1, 0.36, 1] as const;

export function DynamicIslandHeader() {
  const { locale, switchLocale, totalCount, setCartOpen } = useApp();
  const pathname = usePathname() || "/";
  const t = UI_COPY[locale];

  const isBannerRoute =
    pathname === "/" ||
    pathname === "/ro" ||
    pathname === "/catalog" ||
    pathname === "/ro/catalog" ||
    pathname === "/technologies" ||
    pathname === "/ro/technologies" ||
    pathname === "/about" ||
    pathname === "/ro/about" ||
    pathname === "/contacts" ||
    pathname === "/ro/contacts";

  const [scrollCollapsed, setScrollCollapsed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [overHeroMap, setOverHeroMap] = useState<{ path: string; val: boolean } | null>(
    null
  );
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);

  const headerRef = useRef<HTMLDivElement>(null);
  const lastScrollYRef = useRef(0);

  const overDarkHero =
    overHeroMap && overHeroMap.path === pathname ? overHeroMap.val : isBannerRoute;
  const mobileMenuOpen = mobileMenuPath === pathname;
  const isExpanded = !scrollCollapsed || isHovered;

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const evaluate = () => {
      const y = window.scrollY;
      const lastY = lastScrollYRef.current;

      if (y < 80) {
        setScrollCollapsed(false);
        lastScrollYRef.current = y;
      } else if (y - lastY > 6) {
        setScrollCollapsed(true);
        lastScrollYRef.current = y;
      } else if (lastY - y > 6) {
        setScrollCollapsed(false);
        lastScrollYRef.current = y;
      }

      if (isBannerRoute) {
        const heroEl =
          document.getElementById("hero-section") ||
          document.getElementById("page-hero-banner");
        const isOver = heroEl ? heroEl.getBoundingClientRect().bottom > 78 : y < 280;
        setOverHeroMap({ path: pathname, val: isOver });
      } else {
        setOverHeroMap({ path: pathname, val: false });
      }
    };

    evaluate();
    window.addEventListener("scroll", evaluate, { passive: true });
    window.addEventListener("resize", evaluate, { passive: true });
    return () => {
      window.removeEventListener("scroll", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, [isBannerRoute, pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsHovered(false);
        setMobileMenuPath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsHovered(false);
        setMobileMenuPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const homeHref = localizePath("/", locale);
  const catalogHref = localizePath("/catalog", locale);
  const sofasHref = `${catalogHref}?category=sofas`;
  const bedsHref = `${catalogHref}?category=beds`;
  const techHref = localizePath("/technologies", locale);
  const aboutHref = localizePath("/about", locale);
  const contactsHref = localizePath("/contacts", locale);

  const navItems = [
    { label: t.nav.catalog, href: catalogHref, matchPrefix: true },
    { label: t.nav.technologies, href: techHref, matchPrefix: false },
    { label: t.nav.about, href: aboutHref, matchPrefix: false },
    { label: t.nav.contacts, href: contactsHref, matchPrefix: false },
  ];

  const mobileNavItems = [
    { id: "catalog", label: t.nav.catalog, href: catalogHref },
    { id: "sofas", label: t.nav.sofas, href: sofasHref },
    { id: "beds", label: t.nav.beds, href: bedsHref },
    { id: "technologies", label: t.nav.technologies, href: techHref },
    { id: "about", label: t.nav.about, href: aboutHref },
    { id: "contacts", label: t.nav.contacts, href: contactsHref },
  ];

  const glassSurfaceClass = overDarkHero ? "island-glass-dark" : "island-glass-light";
  const mobileDarkPill = overDarkHero || mobileMenuOpen;
  const mobileGlassSurfaceClass = mobileDarkPill
    ? "island-glass-dark"
    : "island-glass-light";

  return (
    <>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu-backdrop"
            data-mobile-backdrop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: ISLAND_EASE }}
            onClick={() => setMobileMenuPath(null)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[#0F0F0F]/48 backdrop-blur-[8px] md:hidden"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerRef}
        className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center px-2.5 min-[380px]:px-3 sm:top-4 sm:px-6"
      >
      {/* Desktop Until-Labs Dynamic Island Pill */}
      <motion.div
        layout
        data-island-state={isExpanded ? "expanded" : "collapsed"}
        data-island-theme={overDarkHero ? "dark" : "light"}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        transition={{
          layout: { type: "spring", stiffness: 145, damping: 24, mass: 0.95 },
        }}
        className={`pointer-events-auto hidden items-center rounded-full px-3 py-2 md:flex ${glassSurfaceClass}`}
      >
        <Link
          href={homeHref}
          aria-label="Crispol"
          className={`flex h-10 shrink-0 items-center rounded-full px-3 transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80 ${
            overDarkHero ? "text-white" : "text-[#0F0F0F]"
          }`}
        >
          <CrispolLogo className="h-3.5 w-auto" />
        </Link>

        {/* Smoothly expanding center navigation + language toggle */}
        <motion.div
          initial={false}
          animate={{
            width: isExpanded ? "auto" : 0,
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{
            width: { duration: 0.58, ease: ISLAND_EASE },
            opacity: { duration: 0.44, ease: ISLAND_EASE },
          }}
          className="flex items-center overflow-hidden whitespace-nowrap"
          aria-hidden={!isExpanded}
        >
          <nav aria-label="Main navigation" className="flex items-center gap-0.5 px-2">
            {navItems.map((item) => {
              const isActive = item.matchPrefix
                ? pathname === item.href || pathname.startsWith(`${item.href}/`)
                : pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={isExpanded ? 0 : -1}
                  className={`rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? overDarkHero
                        ? "bg-white/20 text-white"
                        : "bg-[#0F0F0F]/10 text-[#0F0F0F]"
                      : overDarkHero
                      ? "text-white/90 hover:bg-white/15 hover:text-white"
                      : "text-[#0F0F0F]/80 hover:bg-[#0F0F0F]/8 hover:text-[#0F0F0F]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* RU / RO toggle */}
          <div
            className={`mr-2 ml-1 flex shrink-0 items-center rounded-full border p-0.5 text-[12px] font-medium transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              overDarkHero
                ? "border-white/25 bg-white/12"
                : "border-[#0F0F0F]/12 bg-[#0F0F0F]/6"
            }`}
            role="group"
            aria-label="Language"
          >
            {(["ru", "ro"] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  tabIndex={isExpanded ? 0 : -1}
                  onClick={() => switchLocale(lang)}
                  className={`rounded-full px-2.5 py-1 uppercase transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? overDarkHero
                        ? "glass-btn-white"
                        : "glass-btn-dark"
                      : overDarkHero
                      ? "text-white/80 hover:text-white"
                      : "text-[#5A574F] hover:text-[#0F0F0F]"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Subtle hover affordance when collapsed */}
        {!isExpanded && (
          <button
            type="button"
            onClick={() => setIsHovered(true)}
            aria-label={t.nav.menu}
            className={`mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              overDarkHero
                ? "text-white/75 hover:bg-white/15 hover:text-white"
                : "text-[#0F0F0F]/65 hover:bg-[#0F0F0F]/8 hover:text-[#0F0F0F]"
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        )}

        {/* Cart Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setCartOpen(true)}
          aria-label={t.nav.cart}
          className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            overDarkHero ? "glass-btn-white" : "glass-btn-dark"
          }`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{t.nav.cart}</span>
          <span
            className={`font-mono-tech inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] transition-colors duration-700 ${
              totalCount > 0
                ? "bg-[#9A6344] text-white"
                : overDarkHero
                ? "bg-[#0F0F0F]/10 text-[#0F0F0F]"
                : "bg-white/18 text-white"
            }`}
          >
            {totalCount}
          </span>
        </motion.button>
      </motion.div>

      {/* Mobile Floating Glass Pill (280px–767px) */}
      <div className="pointer-events-auto flex w-full max-w-[460px] flex-col md:hidden">
        <div
          data-mobile-island
          className={`flex w-full min-w-0 items-center justify-between gap-1.5 overflow-hidden rounded-full px-2 py-1.5 min-[380px]:gap-2 min-[380px]:px-3 ${mobileGlassSurfaceClass}`}
        >
          <Link
            href={homeHref}
            aria-label="Crispol"
            className={`flex min-h-[36px] min-w-0 shrink items-center rounded-full px-1.5 transition-colors duration-700 min-[380px]:min-h-[40px] min-[380px]:px-2 ${
              mobileDarkPill ? "text-white" : "text-[#0F0F0F]"
            }`}
          >
            <CrispolMark className="h-4 w-auto min-[345px]:hidden" />
            <CrispolLogo className="hidden h-[11px] w-auto min-[345px]:block min-[380px]:h-3 min-[410px]:h-3.5" />
          </Link>

          <div className="flex shrink-0 items-center gap-1 min-[380px]:gap-1.5">
            <Link
              href={catalogHref}
              onClick={() => setMobileMenuPath(null)}
              className={`inline-flex h-9 items-center rounded-full px-2.5 text-[12px] font-medium whitespace-nowrap transition-all duration-300 active:scale-95 min-[380px]:h-[38px] min-[380px]:px-3 min-[380px]:text-[13px] ${
                mobileDarkPill
                  ? "glass-menu-tile text-white"
                  : "glass-btn-light"
              }`}
            >
              {t.nav.catalog}
            </Link>

            <button
              type="button"
              onClick={() => {
                setMobileMenuPath(null);
                setCartOpen(true);
              }}
              aria-label={t.nav.cart}
              className={`relative inline-flex h-9 min-w-[38px] shrink-0 items-center justify-center gap-1 rounded-full px-2.5 text-[12px] font-medium transition-all duration-300 active:scale-95 min-[380px]:h-[38px] min-[380px]:min-w-[42px] min-[380px]:gap-1.5 min-[380px]:px-3 min-[380px]:text-[13px] ${
                mobileDarkPill ? "glass-btn-white" : "glass-btn-dark"
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 min-[380px]:h-4 min-[380px]:w-4" />
              <span className="font-mono-tech text-[11.5px] min-[380px]:text-[12px]">
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              data-mobile-menu-toggle
              onClick={() => setMobileMenuPath((v) => (v === pathname ? null : pathname))}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 active:scale-95 min-[380px]:h-[38px] min-[380px]:w-[38px] ${
                mobileDarkPill
                  ? "glass-menu-tile text-white"
                  : "glass-btn-light"
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              data-mobile-menu
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.34, ease: ISLAND_EASE }}
              className="glass-menu-sheet mt-2.5 rounded-[26px] p-3.5 min-[380px]:p-4"
            >
              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 min-[380px]:gap-2.5">
                {mobileNavItems.map((item, idx) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.04 + idx * 0.035,
                        ease: ISLAND_EASE,
                      }}
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuPath(null)}
                        className={`glass-menu-tile group flex min-h-[46px] items-center justify-between rounded-[16px] px-3 text-[13px] font-medium text-white min-[380px]:min-h-[48px] min-[380px]:px-3.5 min-[380px]:text-[14px] ${
                          isActive ? "glass-menu-tile-active" : ""
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/65 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3.5 min-[380px]:gap-2.5">
                <div className="flex items-center rounded-full border border-white/22 bg-white/10 p-0.5 text-[12.5px] font-medium min-[380px]:text-[13px]">
                  {(["ru", "ro"] as const).map((lang) => {
                    const active = locale === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => switchLocale(lang)}
                        className={`min-h-[34px] rounded-full px-3 transition-all duration-200 active:scale-95 min-[380px]:min-h-[36px] min-[380px]:px-3.5 ${
                          active
                            ? "glass-btn-white"
                            : "text-white/80 hover:text-white"
                        }`}
                      >
                        {lang.toUpperCase()}
                      </button>
                    );
                  })}
                </div>

                <motion.a
                  href={BRAND.telHref}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="glass-btn-white font-mono-tech inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium min-[380px]:min-h-[42px] min-[380px]:px-4 min-[380px]:text-[12px]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#9A6344]" />
                  <span>{BRAND.phoneDisplay}</span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
    </>
  );
}
