"use client";
import { useState } from "react";
import { MAX_CARRY_FLOOR } from "@/data/configurator";
import type { Locale } from "@/types/catalog";

export function FloorInput({
  floor,
  min,
  locale,
  change,
}: {
  floor: number;
  min: number;
  locale: Locale;
  change: (floor: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const ro = locale === "ro";
  const valid = (val: string) =>
    /^\d+$/.test(val) && +val >= min && +val <= MAX_CARRY_FLOOR;
  const invalid = draft !== null && draft !== "" && !valid(draft);
  return (
    <div className="floor-entry">
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        aria-label={
          (ro ? "Etaj" : "Этаж") + " (" + min + "–" + MAX_CARRY_FLOOR + ")"
        }
        aria-invalid={invalid}
        onFocus={(e) => e.currentTarget.select()}
        value={draft ?? floor}
        onChange={(e) => {
          const value = e.target.value;
          setDraft(value);
          if (valid(value)) change(+value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.currentTarget.blur();
          }
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            setDraft(null);
            change(
              Math.max(
                min,
                Math.min(
                  MAX_CARRY_FLOOR,
                  floor + (e.key === "ArrowUp" ? 1 : -1),
                ),
              ),
            );
          }
        }}
        onBlur={() => setDraft(null)}
      />
      {invalid && (
        <small role="alert">
          {ro ? "Interval" : "Диапазон"} {min}–{MAX_CARRY_FLOOR}
        </small>
      )}
    </div>
  );
}
