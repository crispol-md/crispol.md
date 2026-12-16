"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import { CrispolLogo } from "@/components/brand/CrispolLogo";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { HEADER_NAV_COPY } from "@/data/nav-copy";
import { localizePath } from "@/lib/format";

export function DynamicIslandHeader() {
  const { locale, switchLocale, totalCount, setCartOpen } = useApp();
  const path = usePathname();
  const nav = HEADER_NAV_COPY[locale];
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const open = menuPath === path;
  const home = path === "/" || path === "/ro";
  const close = () => setMenuPath(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const element = header.current;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !element?.contains(event.target)) close();
    };
    element?.querySelector<HTMLElement>("nav a")?.focus({ preventScroll: true });
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const links = [
    ["/catalog", nav.catalog], ["/catalog/sofas", nav.sofas],
    ["/catalog/beds", nav.beds], ["/technologies", nav.technologies],
    ["/reviews", nav.reviews], ["/delivery", locale === "ro" ? "Livrare" : "Доставка"],
    ["/about", nav.about], ["/contacts", nav.contacts],
  ];
  return (
    <header ref={header} className="store-header" data-overlay={home && !scrolled && !open}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={e => { if (e.key === "Escape" && open) { close(); menu.current?.focus(); } }}>
      <div className="store-bar">
        <Link href={localizePath("/", locale)} aria-label="Crispol" onClick={close}>
          <CrispolLogo className="store-logo" />
        </Link>
        <nav id="store-nav" data-open={open} aria-label={nav.menu}>
          {links.map(([url,label]) => {
            const href = localizePath(url, locale);
            return <Link key={url} href={href} onClick={close} aria-current={href === path ? "page" : undefined}>{label}</Link>;
          })}
          <a href={BRAND.telHref}>{BRAND.phoneDisplay} <ArrowUpRight size={18} /></a>
        </nav>
        <div className="store-tools">
          <div className="languages">
            {(["ru","ro"] as const).map(lang =>
              <button key={lang} lang={lang} aria-pressed={lang === locale}
                onClick={() => { close(); switchLocale(lang); }}>{lang.toUpperCase()}</button>)}
          </div>
          <button className="store-cart" aria-label={nav.cart} aria-describedby="cart-count" onClick={() => {close(); setCartOpen(true);}}>
            <ShoppingBag size={21} strokeWidth={1.5}/><span>{nav.cart}</span> <span key={totalCount} id="cart-count" aria-live="polite">({totalCount})</span>
          </button>
          <button ref={menu} className="store-menu" aria-label={open ? nav.close : nav.menu}
            aria-expanded={open} aria-controls="store-nav" onClick={() => setMenuPath(open ? null : path)}>
            {open ? <X/> : <Menu strokeWidth={1.5}/>}
          </button>
        </div>
      </div>
    </header>
  );
}
