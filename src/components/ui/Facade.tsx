"use client";

import { useEffect, useRef, useState } from "react";
import { Rotate3D } from "lucide-react";
import type { delivery } from "../three/delivery";

type Props = {
  ro: boolean;
  floor: number;
  select: (level: number) => void;
  label: string;
};

export function Facade({ ro, floor, select, label }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const scene = useRef<ReturnType<typeof delivery> | null>(null);
  const target = useRef(floor);
  const [state, setState] = useState<
    "loading" | "preview" | "fallback" | "interactive"
  >("loading");
  const fallback = state === "fallback";
  useEffect(() => {
    target.current = floor;
    scene.current?.focus(floor);
  }, [floor]);
  useEffect(() => {
    const node = canvas.current!;
    let disposed = false;
    let previewTimer: number | undefined;
    const fail = () => {
      if (disposed) return;
      clearTimeout(previewTimer);
      scene.current?.dispose();
      scene.current = null;
      setState("fallback");
    };
    async function load() {
      const device = navigator as Navigator & { deviceMemory?: number };
      if (
        !window.IntersectionObserver ||
        !window.ResizeObserver ||
        (device.deviceMemory ?? 8) <= 2
      )
        return fail();
      const gl = node.getContext("webgl2", { alpha: true, antialias: true });
      if (!gl) return fail();
      previewTimer = window.setTimeout(() => setState("preview"), 350);
      const { delivery } = await import("../three/delivery");
      if (disposed || gl.isContextLost()) return;
      scene.current = delivery(node, gl, marker.current!, select);
      scene.current.focus(target.current);
      clearTimeout(previewTimer);
      setState("interactive");
    }
    node.addEventListener("webglcontextlost", fail);
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          load().catch(fail);
        },
        { rootMargin: "180px" },
      );
    if (observer) observer.observe(node);
    else queueMicrotask(fail);
    return () => {
      disposed = true;
      clearTimeout(previewTimer);
      observer?.disconnect();
      node.removeEventListener("webglcontextlost", fail);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [select]);
  return (
    <div className="facade-scene" role="group" aria-label={label}>
      <canvas
        ref={canvas}
        tabIndex={fallback ? -1 : 0}
        aria-hidden={fallback}
        aria-label={
          ro
            ? "Rotește clădirea prin glisare sau cu săgețile stânga și dreapta"
            : "Вращайте дом перетаскиванием или стрелками влево и вправо"
        }
      />
      {state === "interactive" && (
        <button
          type="button"
          className="orbit-reset"
          title={
            ro
              ? "Rotește prin glisare. Apasă pentru vederea inițială"
              : "Потяните, чтобы вращать. Нажмите для исходного ракурса"
          }
          aria-label={
            ro ? "Revino la vederea inițială" : "Вернуть исходный ракурс"
          }
          onClick={() => scene.current?.reset()}
        >
          <Rotate3D size={18} />
          360°
        </button>
      )}
      {(fallback || state === "preview") && (
        <div
          className="facade-still"
          style={{
            backgroundImage: "url(/media/residence/" + floor + ".webp)",
          }}
        />
      )}
      <span className="facade-pin" ref={marker} title={label}>
        {floor || "↓"}
      </span>
    </div>
  );
}
