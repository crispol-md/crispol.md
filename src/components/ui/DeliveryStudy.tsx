"use client";

import { useState } from "react";
import {
  CARRY_UP_PRICE_PER_FLOOR_MDL,
  MAX_CARRY_FLOOR,
  getAssemblyPriceMdl,
} from "@/data/configurator";
import { formatPriceMdl } from "@/lib/format";
import type { Locale } from "@/types/catalog";

export function DeliveryStudy({ locale }: { locale: Locale }) {
  const ro = locale === "ro";
  const [floor, setFloor] = useState(0);
  const [assembly, setAssembly] = useState("none");
  const carry = floor * CARRY_UP_PRICE_PER_FLOOR_MDL;
  const extra =
    assembly === "none"
      ? 0
      : getAssemblyPriceMdl({
          category: assembly === "sofa" ? "sofas" : "beds",
          hasStorage: assembly === "lift",
        });
  return (
    <div className="sig-delivery sig-fields">
      <div className="sig-building" aria-hidden="true">
        {Array.from({ length: MAX_CARRY_FLOOR }, (_, i) => (
          <div key={i} data-lit={MAX_CARRY_FLOOR - i === floor}>
            {MAX_CARRY_FLOOR - i}
          </div>
        ))}
      </div>
      <div>
        <h2>{ro ? "Urcare și montaj" : "Подъём и сборка"}</h2>
        <p>
          {ro
            ? "Calcul pentru o piesă, fără transport."
            : "Расчёт для одного изделия без доставки."}
        </p>
        <label>
          {floor
            ? (ro ? "Etajul " : "Этаж ") + floor
            : ro
              ? "Până la scară"
              : "До подъезда"}{" "}
          · {formatPriceMdl(carry)}
          <input
            type="range"
            min="0"
            max={MAX_CARRY_FLOOR}
            value={floor}
            onChange={(e) => setFloor(+e.target.value)}
          />
        </label>
        <label>
          {ro ? "Montaj" : "Сборка"} · {formatPriceMdl(extra)}
          <select
            value={assembly}
            onChange={(e) => setAssembly(e.target.value)}
          >
            <option value="none">{ro ? "Fără montaj" : "Без сборки"}</option>
            <option value="sofa">{ro ? "Canapea" : "Диван"}</option>
            <option value="bed">
              {ro ? "Pat fără mecanism" : "Кровать без механизма"}
            </option>
            <option value="lift">
              {ro ? "Pat cu mecanism de ridicare" : "Кровать с подъёмником"}
            </option>
          </select>
        </label>
        <output className="price-change" key={extra + carry}>
          {formatPriceMdl(extra + carry)}
        </output>
      </div>
    </div>
  );
}
