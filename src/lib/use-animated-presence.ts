import { useEffect, useState } from "react";

/**
 * Lightweight AnimatePresence replacement keeping overlays mounted during CSS exit transitions.
 */
export function useAnimatedPresence(open: boolean, exitMs = 340) {
  const [prevOpen, setPrevOpen] = useState(open);
  const [exiting, setExiting] = useState(false);

  if (open !== prevOpen) {
    setPrevOpen(open);
    setExiting(!open);
  }

  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(() => setExiting(false), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : exitMs);
    return () => window.clearTimeout(timer);
  }, [exiting, exitMs]);

  return {
    mounted: open || exiting,
    isClosing: !open && exiting,
  };
}
