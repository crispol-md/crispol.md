"use client";

import React, { useEffect } from "react";
import { MountReveal } from "@/components/ui/MountReveal";

export const CRISPOL_EASE = [0.22, 1, 0.36, 1] as const;

// No pending opacity state. CSS only runs after the first intersection,
// leaving SSR, jump links and browsers without an observer fully readable.
const groups = {
  heading: ".sig-section .sig-heading,.story-gallery .sig-heading",
  photo:
    ".collections > a,.sig-section .sig-frame,.sig-engineering .film-cover,.story-photo",
  list: ".sig-split .sig-list,.sig-tech > div:first-child,.sig-section .sig-tabs,.story-layout blockquote,.sig-section .sig-row > .sig-more",
  number: ".sig-steps > div",
  card: ".crispol-inview-reveal",
} as const;

// WebKit can report interpolate-size support but skip the closing transition.
// Keep native details open during collapse and measure only on activation.
function enhanceDetails(root: HTMLElement) {
  if (!Element.prototype.animate) return;
  const runs = new WeakMap<HTMLDetailsElement, Animation[]>();
  function toggle(event: MouseEvent) {
    if (
      !(event.target instanceof Element) ||
      event.defaultPrevented ||
      event.target.closest("button,a,input,select") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const summary = event.target.closest("summary");
    const details = summary?.parentElement;
    if (!summary || !(details instanceof HTMLDetailsElement)) return;
    event.preventDefault();
    const previous = runs.get(details);
    if (previous) {
      details.toggleAttribute("data-collapsing");
      previous.forEach((animation) => animation.reverse());
      return;
    }
    const open = !details.open;
    const start = details.offsetHeight;
    details.open = open;
    const end = details.offsetHeight;
    details.open = true;
    details.toggleAttribute("data-collapsing", !open);
    const timing = {
      duration: 290,
      easing: "cubic-bezier(.22,.75,.22,1)",
      fill: "both" as const,
    };
    const transition = details.animate(
      [
        { height: start + "px", overflow: "hidden" },
        { height: end + "px", overflow: "hidden" },
      ],
      timing,
    );
    const fades = Array.from(details.children)
      .slice(1)
      .map((child) =>
        child.animate(
          [{ opacity: open ? 0 : 1 }, { opacity: open ? 1 : 0 }],
          timing,
        ),
      );
    runs.set(details, [transition, ...fades]);
    transition.onfinish = () => {
      details.open = transition.playbackRate > 0 ? open : !open;
      details.removeAttribute("data-collapsing");
      transition.cancel();
      fades.forEach((fade) => fade.cancel());
      runs.delete(details);
    };
  }
  root.addEventListener("click", toggle);
  return () => root.removeEventListener("click", toggle);
}

export function MotionSystem() {
  useEffect(() => {
    const root = document.querySelector("main");
    if (!root || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          (target as HTMLElement).dataset.revealed = "true";
        }
      },
      { rootMargin: "0px 0px 2px" },
    );
    function register(element: HTMLElement) {
      for (const [kind, selector] of Object.entries(groups)) {
        const nodes = [...element.querySelectorAll<HTMLElement>(selector)];
        if (element.matches(selector)) nodes.push(element);
        for (const node of nodes) {
          if (
            node.dataset.revealed ||
            node.closest(".journey .sig-frame,.sig-book .sig-frame")
          )
            continue;
          node.dataset.motionKind = kind;
          observer.observe(node);
        }
      }
    }
    register(root);
    const cleanupDetails = enhanceDetails(root);
    // Streamed segments, filtered results and client-side navigations.
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.removedNodes)
          if (node instanceof HTMLElement) {
            observer.unobserve(node);
            node
              .querySelectorAll("[data-motion-kind]")
              .forEach((child) => observer.unobserve(child));
          }
        for (const node of record.addedNodes)
          if (node instanceof HTMLElement) register(node);
      }
    });
    changes.observe(root, { childList: true, subtree: true });
    return () => {
      cleanupDetails?.();
      changes.disconnect();
      observer.disconnect();
    };
  }, []);
  return null;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  mode?: "inView" | "mount";
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
}

/**
 * Architectural entrance wrapper using CSS compositor transforms and a single
 * shared IntersectionObserver (zero React state re-renders during scroll).
 */
export function Reveal({
  children,
  className = "",
  mode = "inView",
  delay = 0,
  duration = 0.68,
  y = 22,
  scale = 1,
}: RevealProps) {
  if (mode === "mount") {
    return (
      <MountReveal
        delay={delay}
        duration={duration}
        y={y}
        scale={scale}
        className={className}
      >
        {children}
      </MountReveal>
    );
  }

  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-scale": String(scale),
    "--reveal-delay": `${Math.round(delay * 1000)}ms`,
    "--reveal-duration": `${Math.round(duration * 1000)}ms`,
  } as React.CSSProperties;

  return (
    <div style={style} className={`crispol-inview-reveal ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * Soft depth-settle entrance wrapper tuned for photography, videos, and cards.
 */
export function RevealMedia({
  children,
  className,
  mode = "inView",
  delay = 0,
  duration = 0.72,
  y = 22,
  scale = 0.975,
}: RevealProps) {
  return (
    <Reveal
      mode={mode}
      delay={delay}
      duration={duration}
      y={y}
      scale={scale}
      className={className}
    >
      {children}
    </Reveal>
  );
}
