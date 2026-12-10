"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, Droplets } from "lucide-react";
import { CRISPOL_EASE, REVEAL_VIEWPORT, Reveal } from "@/components/ui/MotionReveal";
import { useApp } from "@/context/AppProviders";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { UI_COPY } from "@/data/i18n";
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
      className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 sm:pt-28"
    >
      <Reveal y={20} className="max-w-2xl">
        <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#9A6344] uppercase">
          {t.home.materialsEyebrow}
        </span>
        <h2 className="font-display mt-2 text-[30px] leading-[1.04] font-medium tracking-[-0.03em] text-[#0F0F0F] sm:text-[40px]">
          {t.home.materialsTitle}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#5A574F]">
          {t.home.materialsSubtitle}
        </p>
      </Reveal>

      {/* 4 Tactile Material Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FABRIC_TEXTURES.map((texture, idx) => {
          const isSelected = texture.id === selectedTextureId;
          return (
            <motion.button
              key={texture.id}
              type="button"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.62, delay: idx * 0.07, ease: CRISPOL_EASE }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setSelectedTextureId(texture.id)}
              className="group flex flex-col text-left"
            >
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="font-mono-tech text-[12px] font-medium text-[#9A6344]">
                  0{idx + 1}
                </span>
                <span className="font-mono-tech text-[11px] text-[#5A574F]">
                  {texture.careNote[locale]}
                </span>
              </div>

              <div
                className={`flex flex-1 flex-col rounded-[20px] border bg-white p-2.5 transition-all duration-300 ${
                  isSelected
                    ? "border-[#9A6344] ring-1 ring-[#9A6344]"
                    : "border-[#0F0F0F]/15 group-hover:border-[#0F0F0F]/45"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#EFECE4]">
                  <Image
                    src={texture.image}
                    alt={texture.name[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="glass-pill-photo font-mono-tech absolute bottom-2.5 left-2.5 rounded-full px-2.5 py-1 text-[10px] font-medium">
                    {texture.specBadge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1.5">
                  <h3 className="font-display text-[19px] font-medium tracking-[-0.02em] text-[#0F0F0F]">
                    {texture.name[locale]}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#5A574F]">
                    {texture.description[locale]}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Live Swatch Preview + 10 Color Circles */}
      <Reveal
        y={22}
        delay={0.08}
        className="mt-6 grid gap-5 rounded-[24px] border border-[#0F0F0F]/12 bg-white p-4 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8"
      >
        {/* Large Live Swatch Studio Card */}
        <div
          data-live-swatch
          data-swatch-hex={activeColor.hex}
          data-swatch-texture={activeTexture.id}
          style={{ backgroundColor: activeColor.hex }}
          className={`relative overflow-hidden rounded-[20px] border border-[#0F0F0F]/12 p-5 transition-colors duration-400 ease-out sm:p-6 lg:col-span-5 ${
            isLightColor ? "text-[#0F0F0F]" : "text-white"
          }`}
        >
          {/* Tactile CSS weave pattern overlay matching chosen fabric */}
          <div
            aria-hidden="true"
            style={getTextureOverlayStyle(activeTexture.id)}
            className="pointer-events-none absolute inset-0 opacity-95 transition-opacity duration-300"
          />

          <div className="relative z-10 flex min-h-[168px] flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono-tech rounded-full px-3 py-1 text-[11px] font-medium uppercase ${
                  isLightColor
                    ? "bg-[#0F0F0F]/8 text-[#0F0F0F]"
                    : "bg-white/16 text-white backdrop-blur-xs"
                }`}
              >
                {t.home.liveSampleLabel} · {activeTexture.shortName[locale]}
              </span>

              {activeTexture.id === "anticlaw" && (
                <Droplets className="h-4 w-4 opacity-85" />
              )}
            </div>

            <div className="mt-6">
              <span className="font-mono-tech block text-[11px] uppercase opacity-75">
                {activeColor.family[locale]} · {activeColor.hex}
              </span>
              <p className="font-display mt-1 text-[26px] leading-tight font-medium tracking-[-0.02em] sm:text-[30px]">
                {activeColor.name[locale]}
              </p>
              <span className="font-mono-tech mt-1.5 block text-[12px] opacity-80">
                {activeTexture.specBadge} · {activeTexture.careNote[locale]}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive 10 Color Swatch Circles + Request CTA */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <span className="font-mono-tech text-[12px] tracking-wider text-[#5A574F] uppercase">
              {t.home.selectedShade}:{" "}
              <strong className="text-[#0F0F0F]">
                {activeTexture.shortName[locale]} · {activeColor.name[locale]}
              </strong>
            </span>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {FABRIC_COLORS.map((color) => {
                const active = color.id === selectedColorId;
                const dotIsLight =
                  color.id === "ivory" || color.id === "sand" || color.id === "oat";

                return (
                  <motion.button
                    key={color.id}
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setSelectedColorId(color.id)}
                    aria-label={color.name[locale]}
                    title={color.name[locale]}
                    className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#0F0F0F]/20"
                    style={{ backgroundColor: color.hex }}
                  >
                    {active && (
                      <motion.span
                        layoutId="materials-swatch-ring"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-[#9A6344]"
                      />
                    )}
                    {active && (
                      <Check
                        className={`h-4 w-4 ${
                          dotIsLight ? "text-[#0F0F0F]" : "text-white"
                        }`}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0F0F0F]/10 pt-4">
            <p className="max-w-sm text-[13px] leading-relaxed text-[#5A574F]">
              {activeTexture.description[locale]}
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openConsultation(selectedTextureId, selectedColorId)}
              className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#0F0F0F] bg-[#0F0F0F] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#232323]"
            >
              <span>{t.home.requestThisSample}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
