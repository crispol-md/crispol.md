"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { CrispolLogo } from "@/components/brand/CrispolLogo";
import { useApp } from "@/context/AppProviders";
import { BRAND } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { localizePath } from "@/lib/format";

export function Footer() {
  const { locale, switchLocale } = useApp();
  const t = UI_COPY[locale];

  const homeHref = localizePath("/", locale);
  const catalogHref = localizePath("/catalog", locale);
  const techHref = localizePath("/technologies", locale);
  const aboutHref = localizePath("/about", locale);
  const contactsHref = localizePath("/contacts", locale);
  const catalog999 = locale === "ro" ? BRAND.catalog999Ro : BRAND.catalog999Ru;

  const socialLinks = [
    { label: "999.md", href: catalog999 },
    { label: "Instagram", href: BRAND.instagramUrl },
    { label: "Facebook", href: BRAND.facebookUrl },
    { label: "TikTok", href: BRAND.tiktokUrl },
    { label: "YouTube", href: BRAND.youtubeUrl },
  ];

  const messengerLinks = [
    { label: "WhatsApp", href: BRAND.whatsappUrl },
    { label: "Telegram", href: BRAND.telegramUrl },
    { label: "Viber", href: BRAND.viberUrl },
  ];

  return (
    <footer
      id="contacts"
      className="mt-16 border-t border-[#0F0F0F]/12 bg-white text-[#0F0F0F] sm:mt-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href={homeHref} className="inline-flex items-center text-[#0F0F0F]">
              <CrispolLogo className="h-4 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#5A574F]">
              {t.footer.description}
            </p>
            <p className="font-mono-tech mt-4 text-[12px] tracking-wider text-[#9A6344] uppercase">
              {BRAND.city[locale]} · {BRAND.workingHours[locale]}
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="font-mono-tech text-[12px] tracking-[0.06em] text-[#5A574F] uppercase">
                {t.footer.catalogHeading}
              </h3>
              <ul className="mt-3 space-y-2.5 text-[15px]">
                <li>
                  <Link href={catalogHref} className="transition-colors hover:text-[#9A6344]">
                    {t.footer.allModels}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${catalogHref}?category=sofas`}
                    className="transition-colors hover:text-[#9A6344]"
                  >
                    {t.footer.sofas}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${catalogHref}?category=beds`}
                    className="transition-colors hover:text-[#9A6344]"
                  >
                    {t.footer.beds}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[12px] tracking-[0.06em] text-[#5A574F] uppercase">
                {t.footer.infoHeading}
              </h3>
              <ul className="mt-3 space-y-2.5 text-[15px]">
                <li>
                  <Link href={techHref} className="transition-colors hover:text-[#9A6344]">
                    {t.footer.technologies}
                  </Link>
                </li>
                <li>
                  <Link href={aboutHref} className="transition-colors hover:text-[#9A6344]">
                    {t.footer.about}
                  </Link>
                </li>
                <li>
                  <Link
                    href={contactsHref}
                    className="transition-colors hover:text-[#9A6344]"
                  >
                    {t.footer.contactsPage}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contacts & Messengers */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[12px] tracking-[0.06em] text-[#5A574F] uppercase">
              {t.footer.contactsHeading}
            </h3>
            <a
              href={BRAND.telHref}
              className="font-display mt-3 inline-flex items-center gap-2 text-[22px] font-medium tracking-[-0.02em] text-[#0F0F0F] transition-colors hover:text-[#9A6344]"
            >
              <Phone className="h-4 w-4 text-[#9A6344]" />
              {BRAND.phoneDisplay}
            </a>
            <p className="mt-2 text-[14px] leading-snug text-[#5A574F]">
              {t.footer.deliveryNote}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {messengerLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#0F0F0F]/20 bg-[#F7F5EE] px-3.5 text-[13px] font-medium text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Socials + Language Strip */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[#0F0F0F]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-tech mr-1 text-[12px] text-[#5A574F]">
              {t.footer.marketplacesLabel}:
            </span>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#0F0F0F]/15 px-3 py-1.5 text-[13px] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#F7F5EE]"
              >
                {social.label}
                <ArrowUpRight className="h-3 w-3 text-[#5A574F]" />
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <div className="flex items-center rounded-full border border-[#0F0F0F]/15 bg-[#F7F5EE] p-0.5 text-[12px] font-medium">
              <button
                type="button"
                onClick={() => switchLocale("ru")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  locale === "ru" ? "bg-[#0F0F0F] text-white" : "text-[#5A574F]"
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => switchLocale("ro")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  locale === "ro" ? "bg-[#0F0F0F] text-white" : "text-[#5A574F]"
                }`}
              >
                RO
              </button>
            </div>
            <p className="text-[13px] text-[#5A574F]">
              © {new Date().getFullYear()} {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
