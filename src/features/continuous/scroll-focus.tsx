"use client";

import { useEffect } from "react";

const SELECTOR = "[data-section], #about-bio, #tech-stack, section[aria-labelledby='organizations-title']";
const DESKTOP = "(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

/**
 * Settles on a section when scrolling stops just before it. CSS scroll snapping can't do this safely:
 * it also pulls backwards, which traps slow mouse wheels inside sections taller than the screen.
 */
export function ScrollFocus() {
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastY = scrollY;
    let direction = 0;

    const settle = () => {
      if (!desktop.matches || document.querySelector("dialog[open]") || document.activeElement?.matches("input, textarea, select")) return;
      const header = document.querySelector(".site-header")?.clientHeight ?? 0;
      const reach = innerHeight * 0.3;
      for (const section of document.querySelectorAll(SELECTOR)) {
        const distance = section.getBoundingClientRect().top - header;
        const ahead = distance * direction;
        if (ahead > 2 && ahead < reach) {
          window.scrollBy({ top: distance, behavior: "smooth" });
          return;
        }
      }
    };

    const onScroll = () => {
      if (scrollY !== lastY) direction = Math.sign(scrollY - lastY);
      lastY = scrollY;
      clearTimeout(timer);
      timer = setTimeout(settle, 180);
    };

    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
