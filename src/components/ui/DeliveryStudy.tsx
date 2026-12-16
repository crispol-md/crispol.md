"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  CARRY_UP_PRICE_PER_FLOOR_MDL,
  MAX_CARRY_FLOOR,
  getAssemblyPriceMdl,
} from "@/data/configurator";
import { formatPriceMdl } from "@/lib/format";
import type { Locale } from "@/types/catalog";
import { Facade } from "./Facade";
import { FloorInput } from "./FloorInput";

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
  const label = floor
    ? (ro ? "Etajul " : "Этаж ") + floor
    : ro
      ? "Până la scară"
      : "До подъезда";
  return (
    <section id="lift" className="sig-delivery sig-fields">
      <div className="facade-scene">
        <div className="facade-frame">
          <Facade floor={floor} />
          {[0, 1, 2, 3, 4].map((row) => {
            const value = Math.max(5, floor) - row;
            return (
              <button
                key={value}
                onClick={() => setFloor(value)}
                aria-label={(ro ? "Etajul " : "Этаж ") + value}
                style={{ top: ((83 + row * 50) / 426) * 100 + "%" }}
                aria-pressed={floor === value}
              />
            );
          })}
          <button
            style={{ top: "78%" }}
            onClick={() => setFloor(0)}
            aria-label={ro ? "Până la scară" : "До подъезда"}
            aria-pressed={!floor}
          />
        </div>
      </div>
      <div className="lift-controls">
        <h2>{ro ? "Urcare și montaj" : "Подъём и сборка"}</h2>
        <p>
          {ro
            ? "Pentru o piesă, fără transport."
            : "За одно изделие без доставки."}
        </p>
        <div className="lift-row">
          <strong>{label}</strong>
          <div className="step-floor">
            <button
              aria-label={ro ? "Mai jos" : "Этажом ниже"}
              disabled={!floor}
              onClick={() => setFloor(floor - 1)}
            >
              <Minus size={17} />
            </button>
            <FloorInput
              min={0}
              floor={floor}
              change={setFloor}
              locale={locale}
            />
            <button
              aria-label={ro ? "Mai sus" : "Этажом выше"}
              disabled={floor === MAX_CARRY_FLOOR}
              onClick={() => setFloor(floor + 1)}
            >
              <Plus size={17} />
            </button>
          </div>
        </div>
        <input
          type="range"
          min="0"
          max={MAX_CARRY_FLOOR}
          value={floor}
          aria-label={ro ? "Etaj" : "Этаж"}
          aria-valuetext={label}
          onChange={(e) => setFloor(+e.target.value)}
        />
        <div className="lift-row">
          <span>
            {formatPriceMdl(CARRY_UP_PRICE_PER_FLOOR_MDL)} × {floor}
          </span>
          <strong>{formatPriceMdl(carry)}</strong>
        </div>
        <p>
          {ro
            ? "Cu sau fără lift. 0 înseamnă livrare până la scară."
            : "С лифтом или без. Выберите 0 для доставки до подъезда."}
        </p>
        <label>
          <span className="lift-row">
            <span>{ro ? "Montaj" : "Сборка"}</span>
            <strong>{formatPriceMdl(extra)}</strong>
          </span>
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
        <div className="lift-row">
          <span>{ro ? "Total servicii" : "За услуги"}</span>
          <output aria-live="polite">
            <span key={extra + carry} className="price-change">
              {formatPriceMdl(extra + carry)}
            </span>
          </output>
        </div>
      </div>
    </section>
  );
}
