// Horizontal drag only. The browser retains vertical panning and pinch zoom.
export function orbit(
  canvas: HTMLCanvasElement,
  invalidate: () => void,
  pick: (e: PointerEvent) => void,
) {
  let angle = 0,
    target = 0;
  let drag: {
    id: number;
    x: number;
    y: number;
    angle: number;
    turned: boolean;
  } | null = null;
  const start = (e: PointerEvent) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    target = angle;
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      angle,
      turned: false,
    };
  };
  const move = (e: PointerEvent) => {
    if (drag?.id !== e.pointerId) return;
    const dx = drag.x - e.clientX;
    if (!drag.turned && Math.abs(dx) < 5) return;
    drag.turned = true;
    target = angle = drag.angle + (dx * Math.PI * 1.45) / canvas.clientWidth;
    invalidate();
  };
  const end = (e: PointerEvent) => {
    if (drag?.id !== e.pointerId) return;
    if (
      e.type === "pointerup" &&
      !drag.turned &&
      Math.hypot(drag.x - e.clientX, drag.y - e.clientY) < 5
    )
      pick(e);
    drag = null;
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      target += ((e.key === "ArrowRight" ? 1 : -1) * Math.PI) / 6;
      invalidate();
    }
    if (e.key === "Home") reset();
  };
  function reset() {
    target = Math.round(angle / (Math.PI * 2)) * Math.PI * 2;
    invalidate();
  }
  const controller = new AbortController();
  const options = { signal: controller.signal };
  canvas.addEventListener("pointerdown", start, options);
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("pointerup", end, options);
  canvas.addEventListener("pointercancel", end, options);
  canvas.addEventListener("lostpointercapture", end, options);
  canvas.addEventListener("keydown", key, options);
  return {
    reset,
    advance(dt: number, reduce: boolean) {
      angle = reduce ? target : target + (angle - target) * Math.exp(-dt * 11);
      if (Math.abs(angle - target) < 0.001) angle = target;
      return { angle, turning: angle !== target };
    },
    dispose() {
      controller.abort();
    },
  };
}
