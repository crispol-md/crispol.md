"use client";
import { useState } from "react";
import type { Locale, Product } from "@/types/catalog";

// Only the two reviewed models. Values are the catalogue's two independent
// rectangles. Do not infer the footprint of an unfolded or custom product.
export function SizeStudy({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const [sleep, setSleep] = useState(false);
  const [wall, setWall] = useState(250);
  if (!["cloud", "siena"].includes(product.slug)) return null;
  const ro = locale === "ro";
  const unit = ro ? "cm" : "см";
  const raw = sleep ? product.sleepingArea : product.dimensions;
  const [a, b] = raw
    .split("×")
    .map((s) => Math.round(parseFloat(s) * (raw.includes("см") ? 1 : 100)));
  if (!a || !b) return null;
  const [width, depth] =
    sleep && product.category === "sofas" ? [b, a] : [a, b];
  const x = 200 - width / 2;
  return (
    <div className="sig-list mt-4">
      <details className="sig-size">
        <summary>{ro ? "Compară dimensiunile" : "Сравнить размеры"}</summary>
        <div className="sig-tabs">
          <button aria-pressed={!sleep} onClick={() => setSleep(false)}>
            {ro ? "Gabarit" : "Габариты"}
          </button>
          <button aria-pressed={sleep} onClick={() => setSleep(true)}>
            {ro ? "Spațiu de dormit" : "Спальное место"}
          </button>
        </div>
        <svg
          viewBox="0 0 400 305"
          role="img"
          aria-label={width + " × " + depth + " " + unit}
        >
          <path
            d={"M" + (200 - wall / 2) + " 22h" + wall}
            stroke="currentColor"
            strokeWidth="5"
          />
          <rect
            x={x}
            y="40"
            rx="3"
            width={width}
            height={depth}
            stroke="var(--accent)"
            fill="#ded1c3"
          />
          <g textAnchor="middle" fontSize="18" fill="currentColor">
            <text x="200" y={70 + depth}>
              {width} {unit}
            </text>
            <text x={345} y={45 + depth / 2}>
              {depth} {unit}
            </text>
            <text x="200" y={45 + depth / 2}>
              {product.name}
            </text>
          </g>
        </svg>
        <label>
          {ro ? "Lungimea peretelui" : "Длина стены"} · {wall} {unit}
          <input
            type="range"
            min="100"
            max="400"
            step="5"
            value={wall}
            onChange={(e) => setWall(+e.target.value)}
            className="w-full accent-stone-800"
          />
        </label>
        <output>
          {wall >= width
            ? ro
              ? "Diferența"
              : "Остаток"
            : ro
              ? "Lipsesc"
              : "Не хватает"}{" "}
          · {Math.abs(wall - width)} {unit}
        </output>
        <p>
          {ro
            ? "Schița arată dimensiunile de bază. Verifică separat spațiul pentru mecanism, trecere și dimensiuni la comandă."
            : "Схема базовой модели. Место для механизма, проходы и размеры под заказ проверьте отдельно."}
        </p>
      </details>
    </div>
  );
}
