"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./carousel.module.css";

/** A sideways row of cards: swipe, scroll, use the arrow keys, or press the buttons. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => setEdges({
      start: element.scrollLeft < 4,
      end: element.scrollLeft + element.clientWidth > element.scrollWidth - 4,
    });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: number) => {
    const element = track.current;
    const card = element?.firstElementChild;
    if (!element || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <div className={styles.carousel}>
      <div className={styles.track} ref={track} role="region" aria-label={label} tabIndex={0}>{children}</div>
      {!(edges.start && edges.end) && (
        <div className={styles.controls}>
          <button type="button" aria-label={`Previous: ${label}`} aria-disabled={edges.start} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label={`Next: ${label}`} aria-disabled={edges.end} onClick={() => move(1)}>→</button>
        </div>
      )}
    </div>
  );
}
