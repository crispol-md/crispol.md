"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ZoomIn, ZoomOut } from "lucide-react";
import { Heading, More } from "@/components/ui/Signature";
import { useApp } from "@/context/AppProviders";
import { FABRIC_COLORS, FABRIC_TEXTURES } from "@/data/fabrics";
import { localizePath } from "@/lib/format";
import type { Locale } from "@/types/catalog";

export function MaterialsSection({
  locale,
  library = false,
}: {
  locale: Locale;
  library?: boolean;
}) {
  const ro = locale === "ro";
  const { openConsultation } = useApp();
  const [texture, setTexture] = useState(FABRIC_TEXTURES[1]);
  const [color, setColor] = useState(
    FABRIC_COLORS.find((c) => c.id === "sand")!,
  );
  const [zoom, setZoom] = useState(false);
  const [filter, setFilter] = useState("all");
  return (
    <section
      className="sig-section sig-fabric"
      id={library ? "fabrics" : "materials"}
    >
      <div className="sig-wrap sig-split">
        <figure>
          <button
            className="sig-frame"
            aria-pressed={zoom}
            aria-label={ro ? "Mărește detaliul" : "Приблизить деталь"}
            onClick={() => setZoom(!zoom)}
            onPointerMove={(e) => {
              if (!zoom || e.pointerType !== "mouse") return;
              const box = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--focus",
                e.clientX - box.left + "px " + (e.clientY - box.top) + "px",
              );
            }}
            onPointerLeave={(e) =>
              e.currentTarget.style.removeProperty("--focus")
            }
          >
            <Image
              key={texture.id}
              src={texture.image}
              fill
              sizes="(max-width:820px) 92vw,48vw"
              alt={ro ? "Detaliu de tapițerie" : "Фрагмент обивки"}
            />
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <div data-live-swatch style={{ backgroundColor: color.hex }} />
          <figcaption>
            {ro
              ? "Imagine ilustrativă. Nuanța de pe ecran poate diferi de mostră."
              : "На фото пример обивки. Цвет на экране может отличаться от образца."}
          </figcaption>
        </figure>
        <div>
          <Heading
            label={ro ? "Tapițerie" : "Обивка"}
            title={ro ? "Texturi și nuanțe" : "Фактуры и оттенки"}
          />
          <div className="sig-tabs">
            {FABRIC_TEXTURES.map((t) => (
              <button
                key={t.id}
                data-texture-tile={t.id}
                aria-pressed={t === texture}
                onClick={() => {
                  setTexture(t);
                  setZoom(false);
                }}
              >
                {t.shortName[locale]}
                {t.id === "anticlaw" ? " / Waterproof" : ""}
              </button>
            ))}
          </div>
          <div className="sig-motion" key={texture.id}>
            <h3>{texture.name[locale]}</h3>
            <p>{texture.description[locale]}</p>
            {library && (
              <p>
                {texture.careNote[locale]} ·{" "}
                {texture.specBadge.replace("м²", ro ? "m²" : "м²")}
              </p>
            )}
          </div>
          <div className="sig-shade">
            <strong aria-live="polite">{color.name[locale]}</strong>
            {library && (
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label={ro ? "Filtru de culoare" : "Фильтр оттенков"}
              >
                <option value="all">
                  {ro ? "Toate nuanțele" : "Все оттенки"}
                </option>
                <option value="neutral">{ro ? "Neutre" : "Нейтральные"}</option>
                <option value="warm">{ro ? "Calde" : "Тёплые"}</option>
                <option value="accent">{ro ? "Accente" : "Акцентные"}</option>
              </select>
            )}
          </div>
          <div className="sig-colors">
            {FABRIC_COLORS.map((c, i) =>
              filter === "all" ||
              filter ===
                (i < 4 || i > 13 ? "neutral" : i < 9 ? "warm" : "accent") ? (
                <button
                  key={c.id}
                  aria-pressed={c === color}
                  aria-label={c.name[locale]}
                  title={c.name[locale]}
                  data-indicator-key={c.id}
                  onClick={() => setColor(c)}
                  style={{ backgroundColor: c.hex }}
                />
              ) : null,
            )}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              className="sig-button"
              onClick={() => openConsultation(texture.id, color.id)}
            >
              {ro ? "Cere o fotografie" : "Запросить фото ткани"}
              <ArrowRight size={18} />
            </button>
            {!library && (
              <More href={localizePath("/technologies", locale) + "#fabrics"}>
                {ro ? "Toate stofele" : "Все ткани"}
              </More>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
