"use client";

import { useEffect } from "react";

const SELECTOR = "[data-section], section[aria-labelledby='organizations-title']";
const DESKTOP = "(min-width: 701px) and (min-height: 450px) and (prefers-reduced-motion: no-preference)";

/**
 * Settles on a section when scrolling stops near it. CSS scroll snapping can't do this safely:
 * it also pulls backwards, which traps slow mouse wheels inside sections taller than the screen.
 */
export function ScrollFocus() {
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastY = scrollY;
    let direction = 0;

    // The section the page last rested on. Leaving it must never pull the page back.
    let rested: Element | null = null;

    const settle = () => {
      if (!desktop.matches || document.querySelector("dialog[open]") || document.activeElement?.matches("input, textarea, select")) return;
      const header = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
      let target: Element | null = null;
      let distance = Infinity;
      for (const section of document.querySelectorAll(SELECTOR)) {
        const offset = section.getBoundingClientRect().top - header;
        if (Math.abs(offset) <= 2) {
          rested = section;
          return;
        }
        // Reach further ahead than behind, and go back only to a section that was just overshot.
        const ahead = offset * direction > 0;
        const reach = innerHeight * (ahead ? 0.45 : 0.2);
        if ((ahead || section !== rested) && Math.abs(offset) < reach && Math.abs(offset) < Math.abs(distance)) {
          target = section;
          distance = offset;
        }
      }
      if (!target) return;
      rested = target;
      window.scrollBy({ top: distance, behavior: "smooth" });
    };

    const onScroll = () => {
      if (scrollY !== lastY) direction = Math.sign(scrollY - lastY);
      lastY = scrollY;
      clearTimeout(timer);
      timer = setTimeout(settle, 120);
    };

    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
