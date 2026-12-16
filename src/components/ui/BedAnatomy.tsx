"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { Locale } from "@/types/catalog";

const parts = [
  {
    x: 49,
    y: 32,
    ru: ["Ламели", "Упругие планки поддерживают матрас."],
    ro: ["Lamele", "Lamelele elastice susțin salteaua."],
  },
  {
    x: 41,
    y: 59,
    ru: ["Подъёмник", "Газлифты помогают поднять раму вместе с матрасом."],
    ro: [
      "Pistoane",
      "Pistoanele ajută la ridicarea somierei împreună cu salteaua.",
    ],
  },
  {
    x: 66,
    y: 69,
    ru: ["Короб", "Под рамой можно хранить постельное бельё."],
    ro: ["Ladă", "Sub somieră poți păstra lenjeria de pat."],
  },
];

export function BedAnatomy({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0);
  return (
    <figure className="anatomy">
      <div className="sig-frame">
        <Image
          src="/media/renders/riva/04.jpg"
          fill
          alt={
            locale === "ro"
              ? "Riva cu somiera ridicată"
              : "Riva с поднятым основанием"
          }
          sizes="(max-width:820px) 92vw,45vw"
        />
        {parts.map((part, i) => (
          <button
            key={part.x}
            style={{ left: part.x + "%", top: part.y + "%" }}
            onClick={() => setSelected(i)}
            aria-label={part[locale][0]}
            aria-pressed={selected === i}
          >
            <Plus size={17} />
          </button>
        ))}
      </div>
      <figcaption aria-live="polite">
        <div key={selected} className="sig-motion">
          <strong>{parts[selected][locale][0]}</strong> ·{" "}
          {parts[selected][locale][1]}
        </div>
      </figcaption>
    </figure>
  );
}
