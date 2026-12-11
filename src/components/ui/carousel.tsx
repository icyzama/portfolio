"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./carousel.module.css";

/** How far a card sits from where it rests: centered in a focus carousel, otherwise at the left edge. */
function offsetOf(card: Element, track: Element, focus: boolean) {
  const a = card.getBoundingClientRect();
  const b = track.getBoundingClientRect();
  return focus ? a.left + a.width / 2 - (b.left + b.width / 2) : a.left - b.left - 4;
}

/**
 * A sideways row of cards: swipe, scroll, use the arrow keys, or press the buttons.
 * With `focus`, the middle card stands out and the others fade.
 */
export function Carousel({ label, focus = false, start = 0, children }: { label: string; focus?: boolean; start?: number; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const total = Children.count(children);
  const [view, setView] = useState({ index: start, atStart: start === 0, atEnd: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const cards = [...element.children];
    if (focus && cards[start]) element.scrollTo({ left: element.scrollLeft + offsetOf(cards[start], element, true), behavior: "instant" });
    const update = () => {
      const distances = cards.map((card) => Math.abs(offsetOf(card, element, focus)));
      const index = distances.indexOf(Math.min(...distances));
      cards.forEach((card, position) => card.toggleAttribute("data-active", position === index));
      const atStart = element.scrollLeft < 4;
      const atEnd = element.scrollLeft + element.clientWidth > element.scrollWidth - 4;
      setView((old) => old.index === index && old.atStart === atStart && old.atEnd === atEnd ? old : { index, atStart, atEnd });
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [focus, start]);

  const move = (direction: number) => {
    const element = track.current;
    const card = element?.children[view.index + direction];
    if (!element || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: offsetOf(card, element, focus), behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <div className={styles.carousel}>
      <div className={`${styles.track} ${focus ? styles.focus : ""}`} ref={track} role="region" aria-label={label} tabIndex={0}>{children}</div>
      {!(view.atStart && view.atEnd) && (
        <div className={`${styles.controls} ${focus ? styles.centered : ""}`}>
          <button type="button" aria-label={`Previous: ${label}`} aria-disabled={view.atStart} onClick={() => move(-1)}>←</button>
          {focus && <span className={styles.count}>{view.index + 1} / {total}</span>}
          <button type="button" aria-label={`Next: ${label}`} aria-disabled={view.atEnd} onClick={() => move(1)}>→</button>
        </div>
      )}
    </div>
  );
}
