import { useCallback, useLayoutEffect, type RefObject } from "react";

/**
 * Positions an indicator element (`indicatorRef`) directly over the active
 * `[data-indicator-key]` child inside `containerRef` using GPU transforms,
 * avoiding extra React re-renders.
 */
export function useSlidingIndicator(
  containerRef: RefObject<HTMLElement | null>,
  indicatorRef: RefObject<HTMLElement | null>,
  activeKey: string,
  insetPx = 0
) {
  const positionIndicator = useCallback(() => {
    const container = containerRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    const target = container.querySelector<HTMLElement>(
      `[data-indicator-key="${CSS.escape(activeKey)}"]`
    );

    if (!target) {
      indicator.style.opacity = "0";
      return;
    }

    const left = target.offsetLeft - insetPx;
    const top = target.offsetTop - insetPx;
    const width = target.offsetWidth + insetPx * 2;
    const height = target.offsetHeight + insetPx * 2;

    indicator.style.width = `${width}px`;
    indicator.style.height = `${height}px`;
    indicator.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    indicator.style.opacity = "1";
  }, [containerRef, indicatorRef, activeKey, insetPx]);

  useLayoutEffect(() => {
    positionIndicator();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(positionIndicator);
    ro.observe(container);
    return () => ro.disconnect();
  }, [positionIndicator, containerRef]);
}
