"use client";

import { useEffect, useRef } from "react";

export function Statistic({ value }: { value: string }) {
  const count = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = count.current;
    if (!node || !window.IntersectionObserver) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    let frame = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      node.textContent = value;
      observer.disconnect();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const target = Number(value.replace(/\D/g, ""));
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / 1450));
        if (t === 1) return stop();
        const number = Math.floor(target * (1 - (1 - t) ** 3));
        node.textContent = String(number).replace(/(\d)(\d{3})$/, "$1 $2");
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(node);
    reduce.addEventListener("change", stop);
    return () => {
      stop();
      reduce.removeEventListener("change", stop);
    };
  }, [value]);

  const year = value.match(/^(.*?)(1990)(.*)$/);
  return (
    <h3 aria-label={value}>
      {year ? (
        <b className="founding" aria-hidden="true">
          {year[1]}
          {Array.from(year[2], (digit, i) => (
            <i key={i} style={{ animationDelay: i * 75 + "ms" }}>
              {digit}
            </i>
          ))}
          {year[3]}
        </b>
      ) : value === "42 000+" ? (
        <b className="output-count" aria-hidden="true" ref={count}>
          {value}
        </b>
      ) : (
        value
      )}
    </h3>
  );
}
