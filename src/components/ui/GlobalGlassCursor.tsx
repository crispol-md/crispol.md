"use client";

import { useEffect, useRef } from "react";

export function GlobalGlassCursor() {
  const lensRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lens = lensRef.current;
    if (!lens || typeof window === "undefined") return;

    const finePointerMq = window.matchMedia("(pointer: fine)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let active = finePointerMq.matches && !reducedMotionMq.matches;
    let rafId = 0;
    let lastTime = performance.now();

    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let targetOpacity = 0;
    let opacity = 0;
    let targetScale = 1;
    let scale = 1;
    let pressed = false;
    let hasMoved = false;

    const resetHidden = () => {
      targetOpacity = 0;
      opacity = 0;
      lens.style.opacity = "0";
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (!active) {
        resetHidden();
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const follow = 1 - Math.exp(-18 * dt);
      const fade = 1 - Math.exp(-16 * dt);
      const desiredScale = pressed ? 0.86 : targetScale;

      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      opacity += (targetOpacity - opacity) * fade;
      scale += (desiredScale - scale) * fade;

      lens.style.transform = `translate3d(${(x - 16).toFixed(2)}px, ${(y - 16).toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      lens.style.opacity = opacity.toFixed(3);

      const settled =
        Math.abs(targetX - x) < 0.15 &&
        Math.abs(targetY - y) < 0.15 &&
        Math.abs(targetOpacity - opacity) < 0.005 &&
        Math.abs(desiredScale - scale) < 0.005;

      if (settled && targetOpacity === 0) {
        rafId = 0;
        return;
      }

      if (settled && targetOpacity > 0) {
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!active) return;
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateTargetState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        targetScale = 1;
        lens.dataset.state = "default";
        return;
      }

      if (
        target.closest(
          "input, textarea, select, [contenteditable='true'], [contenteditable='']"
        )
      ) {
        targetScale = 0.72;
        lens.dataset.state = "input";
        return;
      }

      if (
        target.closest(
          "a, button, [role='button'], summary, label[for], [data-cursor-interactive]"
        )
      ) {
        targetScale = 1.2;
        lens.dataset.state = "interactive";
        return;
      }

      targetScale = 1;
      lens.dataset.state = "default";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!active || e.pointerType === "touch") return;

      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        x = targetX;
        y = targetY;
        hasMoved = true;
      }

      updateTargetState(e.target);
      targetOpacity = lens.dataset.state === "input" ? 0.38 : 1;
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!active || e.pointerType === "touch") return;
      pressed = true;
      ensureLoop();
    };

    const onPointerUp = () => {
      if (!active) return;
      pressed = false;
      ensureLoop();
    };

    const onPointerLeave = (e: MouseEvent) => {
      if (e.relatedTarget === null) {
        targetOpacity = 0;
        ensureLoop();
      }
    };

    const onWindowBlur = () => {
      pressed = false;
      targetOpacity = 0;
      ensureLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        pressed = false;
        resetHidden();
      }
    };

    const onTouchStart = () => {
      resetHidden();
    };

    const onMediaChange = () => {
      active = finePointerMq.matches && !reducedMotionMq.matches;
      if (!active) {
        resetHidden();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("mouseout", onPointerLeave, { passive: true });
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    finePointerMq.addEventListener("change", onMediaChange);
    reducedMotionMq.addEventListener("change", onMediaChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("mouseout", onPointerLeave);
      window.removeEventListener("blur", onWindowBlur);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("touchstart", onTouchStart);
      finePointerMq.removeEventListener("change", onMediaChange);
      reducedMotionMq.removeEventListener("change", onMediaChange);
    };
  }, []);

  return (
    <div
      ref={lensRef}
      data-global-glass-cursor
      data-state="default"
      className="global-glass-cursor"
      aria-hidden="true"
    />
  );
}
