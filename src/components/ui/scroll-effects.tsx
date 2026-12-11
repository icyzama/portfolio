"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const COUNT_MS = 900;

/** Counts up to the number an element already shows, keeping any suffix such as "+". */
function countUp(element: HTMLElement) {
  const text = element.firstChild;
  const final = text?.nodeValue ?? "";
  const target = parseInt(final, 10);
  if (!text || Number.isNaN(target)) return () => {};

  const suffix = final.slice(String(target).length);
  // Hold the final width, so the label beside it stays still.
  element.style.minWidth = `${element.offsetWidth}px`;
  const start = performance.now();
  let frame = 0;
  const tick = (now: number) => {
    const progress = Math.max(0, Math.min((now - start) / COUNT_MS, 1));
    text.nodeValue = progress === 1 ? final : `${Math.round(target * (1 - (1 - progress) ** 3))}${suffix}`;
    if (progress < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    text.nodeValue = final;
  };
}

/** Plays small one-time effects as they scroll into view. Without JavaScript, everything shows in its final state. */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const highlights = [...document.querySelectorAll<HTMLElement>("#main-content :is(h1, h2) > span")].filter(
      (span) => getComputedStyle(span).backgroundColor === "rgb(255, 229, 0)",
    );
    const trees = [...document.querySelectorAll<HTMLElement>("[data-skill-tree]")];
    const numbers = [...document.querySelectorAll<HTMLElement>(".home-stats strong")];
    const waiting = [...highlights, ...trees];
    const stops: (() => void)[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          observer.unobserve(target);
          if (numbers.includes(target)) stops.push(countUp(target));
          else target.dataset.effect = "play";
        }
      },
      { rootMargin: "0px 0px -15%" },
    );

    highlights.forEach((span) => span.classList.add("highlight-sweep"));
    waiting.forEach((element) => { element.dataset.effect = "wait"; });
    [...waiting, ...numbers].forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      stops.forEach((stop) => stop());
      waiting.forEach((element) => { delete element.dataset.effect; });
      highlights.forEach((span) => span.classList.remove("highlight-sweep"));
    };
  }, [pathname]);

  return null;
}
