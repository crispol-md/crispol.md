"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Droplets } from "lucide-react";
import { Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
import { useSlidingIndicator } from "@/lib/use-sliding-indicator";
import type { FabricColorId, FabricTextureId, Locale } from "@/types/catalog";

interface MaterialsSectionProps {
  locale: Locale;
}

function getTextureOverlayStyle(textureId: FabricTextureId): React.CSSProperties {
  switch (textureId) {
    case "velour":
      return {
        backgroundImage:
          "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 44%, rgba(0,0,0,0.14) 100%)",
      };
    case "boucle":
      return {
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.22) 1.2px, transparent 1.2px), radial-gradient(rgba(0,0,0,0.16) 1.2px, transparent 1.2px)",
        backgroundSize: "9px 9px",
        backgroundPosition: "0 0, 4.5px 4.5px",
      };
    case "rogozhka":
      return {
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 5px), repeating-linear-gradient(90deg, rgba(0,0,0,0.11) 0px, rgba(0,0,0,0.11) 1px, transparent 1px, transparent 5px)",
      };
    case "anticlaw":
      return {
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 6px)",
      };
  }
}

export function MaterialsSection({ locale }: MaterialsSectionProps) {
  const { openConsultation } = useApp();
  const t = UI_COPY[locale];

  const [selectedTextureId, setSelectedTextureId] = useState<FabricTextureId>("velour");
  const [selectedColorId, setSelectedColorId] = useState<FabricColorId>("sand");

  const colorsContainerRef = useRef<HTMLDivElement>(null);
  const colorRingRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(colorsContainerRef, colorRingRef, selectedColorId, 5);

  const activeTexture =
    FABRIC_TEXTURES.find((tex) => tex.id === selectedTextureId) ?? FABRIC_TEXTURES[0];
  const activeColor =
    FABRIC_COLORS.find((col) => col.id === selectedColorId) ?? FABRIC_COLORS[1];

  const isLightColor =
    activeColor.id === "ivory" ||
    activeColor.id === "sand" ||
    activeColor.id === "oat";

  return (
    <section
      id="materials"
      className="cv-section mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      <Reveal y={20} className="max-w-2xl">
        <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
          {t.home.materialsEyebrow}
        </span>
        <h2 className="font-display mt-2 text-[30px] leading-[1.14] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[40px]">
          {t.home.materialsTitle}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F]">
          {t.home.materialsSubtitle}
        </p>
      </Reveal>

      {/* Compact 2x2 Glass Square on Mobile, 4-Up Matrix on Desktop */}
      <Reveal
        y={20}
        className="glass-card-light mt-7 rounded-[24px] p-2.5 sm:mt-8 sm:p-4"
      >
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
          {FABRIC_TEXTURES.map((texture, idx) => {
            const isSelected = texture.id === selectedTextureId;
            return (
              <button
                key={texture.id}
                type="button"
                data-texture-tile={texture.id}
                aria-pressed={isSelected}
                onClick={() => setSelectedTextureId(texture.id)}
                className={`group flex flex-col rounded-[16px] p-2 text-left transition-all duration-300 active:scale-[0.98] sm:rounded-[18px] sm:p-2.5 ${
                  isSelected
                    ? "glass-card-light !border-[#9A6344] bg-white/82 ring-1 ring-[#9A6344]"
                    : "border border-white/75 bg-white/46 ring-1 ring-[#0F0F0F]/8 hover:-translate-y-0.5 hover:bg-white/74"
                }`}
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[12px] bg-[#EFECE4] sm:aspect-[4/3]">
                  <Image
                    src={texture.image}
                    alt={texture.name[locale]}
                    fill
                    sizes="(max-width: 640px) 44vw, (max-width: 1024px) 45vw, 24vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="glass-pill-photo font-mono-tech absolute top-1.5 left-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-medium sm:top-2 sm:left-2 sm:px-2.5 sm:text-[10px]">
                    0{idx + 1}
                  </span>
                  <span className="glass-pill-photo font-mono-tech absolute bottom-1.5 left-1.5 max-w-[calc(100%-12px)] truncate rounded-full px-1.5 py-0.5 text-[8.5px] font-medium tracking-[-0.02em] sm:bottom-2 sm:left-2 sm:px-2.5 sm:text-[10px] sm:tracking-normal">
                    {texture.specBadge}
                  </span>
                </div>

                <div className="mt-2 px-0.5 pb-0.5 sm:mt-2.5 sm:px-1">
                  <h3 className="font-display truncate text-[14px] leading-tight font-medium tracking-[-0.02em] text-[#0F0F0F] sm:text-[17px]">
                    <span className="sm:hidden">{texture.shortName[locale]}</span>
                    <span className="hidden sm:inline">{texture.name[locale]}</span>
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-[1.25] text-[#5A574F] sm:mt-1 sm:line-clamp-1 sm:text-[12.5px]">
                    {texture.careNote[locale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Live Swatch Preview + 10 Color Circles */}
      <Reveal
        y={22}
        delay={0.08}
        className="glass-card-light mt-3.5 grid gap-4 rounded-[24px] p-3.5 sm:mt-5 sm:gap-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8"
      >
        {/* Large Live Swatch Studio Card */}
        <div
          data-live-swatch
          data-swatch-hex={activeColor.hex}
          data-swatch-texture={activeTexture.id}
          style={{ backgroundColor: activeColor.hex }}
          className={`relative overflow-hidden rounded-[18px] border border-[#0F0F0F]/12 p-4 transition-colors duration-400 ease-out sm:rounded-[20px] sm:p-6 lg:col-span-5 ${
            isLightColor ? "text-[#0F0F0F]" : "text-white"
          }`}
        >
          {/* Tactile CSS weave pattern overlay matching chosen fabric */}
          <div
            aria-hidden="true"
            style={getTextureOverlayStyle(activeTexture.id)}
            className="pointer-events-none absolute inset-0 opacity-95 transition-opacity duration-300"
          />

          <div className="relative z-10 flex min-h-[126px] flex-col justify-between sm:min-h-[168px]">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono-tech rounded-full px-3 py-1 text-[10.5px] font-medium uppercase sm:text-[11px] ${
                  isLightColor ? "glass-light text-[#0F0F0F]" : "glass-dark text-white"
                }`}
              >
                {t.home.liveSampleLabel} · {activeTexture.shortName[locale]}
              </span>

              {activeTexture.id === "anticlaw" && (
                <Droplets className="h-4 w-4 opacity-85" />
              )}
            </div>

            <div className="mt-4 sm:mt-6">
              <span className="font-mono-tech block text-[10.5px] uppercase opacity-75 sm:text-[11px]">
                {activeColor.family[locale]} · {activeColor.hex}
              </span>
              <p className="font-display mt-0.5 text-[23px] leading-tight font-medium tracking-[-0.02em] sm:mt-1 sm:text-[30px]">
                {activeColor.name[locale]}
              </p>
              <span className="font-mono-tech mt-1 block text-[11px] opacity-80 sm:mt-1.5 sm:text-[12px]">
                {activeTexture.specBadge} · {activeTexture.careNote[locale]}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive 10 Color Swatch Circles + Request CTA */}
        <div className="space-y-4 sm:space-y-5 lg:col-span-7">
          <div>
            <span className="font-mono-tech text-[11.5px] tracking-wider text-[#5A574F] uppercase sm:text-[12px]">
              {t.home.selectedShade}:{" "}
              <strong className="text-[#0F0F0F]">
                {activeTexture.shortName[locale]} · {activeColor.name[locale]}
              </strong>
            </span>

            <div
              ref={colorsContainerRef}
              className="relative mt-3 flex flex-wrap items-center gap-2.5 sm:mt-4 sm:gap-3"
            >
              <span
                ref={colorRingRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 rounded-full border-2 border-[#9A6344] opacity-0 transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              {FABRIC_COLORS.map((color) => {
                const active = color.id === selectedColorId;
                const dotIsLight =
                  color.id === "ivory" || color.id === "sand" || color.id === "oat";

                return (
                  <button
                    key={color.id}
                    type="button"
                    data-indicator-key={color.id}
                    onClick={() => setSelectedColorId(color.id)}
                    aria-label={color.name[locale]}
                    title={color.name[locale]}
                    className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#0F0F0F]/20 transition-transform duration-200 hover:scale-[1.08] active:scale-[0.94] sm:h-11 sm:w-11"
                    style={{ backgroundColor: color.hex }}
                  >
                    {active && (
                      <Check
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                          dotIsLight ? "text-[#0F0F0F]" : "text-white"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0F0F0F]/10 pt-3.5 sm:gap-4 sm:pt-4">
            <p className="max-w-sm text-[12.5px] leading-relaxed text-[#5A574F] sm:text-[13px]">
              {activeTexture.description[locale]}
            </p>

            <button
              type="button"
              onClick={() => openConsultation(selectedTextureId, selectedColorId)}
              className="glass-btn-dark group inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[14px] font-medium transition-transform duration-200 hover:scale-[1.02] active:scale-[0.97] sm:min-h-[48px] sm:w-auto"
            >
              <span>{t.home.requestThisSample}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
