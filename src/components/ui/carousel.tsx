"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import styles from "./carousel.module.css";

/** How far a card sits from where it rests: centered in a focus carousel, otherwise at the left edge. */
function offsetOf(card: Element, track: Element, focus: boolean) {
  const a = card.getBoundingClientRect();
  const b = track.getBoundingClientRect();
  return focus ? a.left + a.width / 2 - (b.left + b.width / 2) : a.left - b.left - 4;
}

const AUTOPLAY_MS = 4000;
/** How long a swipe, click, or key press holds off autoplay. */
const IDLE_MS = 8000;

/**
 * A sideways row of cards: swipe, scroll, use the arrow keys, or press the buttons.
 * With `focus`, the middle card stands out and the others fade.
 * With `loop`, it circles: copies on each side let the last card lead into the first, and back.
 * With `sides`, round arrows sit beside the middle card, dots show where you are, and clicking a side card centers it.
 * With `autoplay`, it moves on by itself, and holds still while someone is using or reading it.
 */
export function Carousel({ label, focus = false, loop = false, sides = false, start = 0, autoplay = false, children }: { label: string; focus?: boolean; loop?: boolean; sides?: boolean; start?: number; autoplay?: boolean; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const total = Children.count(children);
  // The real cards sit between two sets of copies, which nobody can focus or hear.
  const copies = (set: string) => Children.map(children, (child) => isValidElement(child)
    ? cloneElement(child as ReactElement<{ inert?: boolean; "aria-hidden"?: boolean }>, { key: `${set}-${child.key}`, inert: true, "aria-hidden": true })
    : child);
  const first = loop ? total : 0;
  const [view, setView] = useState({ index: first + start, atStart: !loop && start === 0, atEnd: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const cards = [...element.children];
    const startCard = cards[first + start];
    if ((focus || loop) && startCard) element.scrollTo({ left: element.scrollLeft + offsetOf(startCard, element, focus), behavior: "instant" });
    let settle: ReturnType<typeof setTimeout> | undefined;
    // Once a scroll ends on a copy, jump to the same real card. They look alike, so the jump can't be seen.
    const wrap = () => {
      const index = cards.findIndex((card) => card.hasAttribute("data-active"));
      if (index >= total && index < total * 2) return;
      const twin = cards[total + (index % total)];
      if (twin) element.scrollTo({ left: element.scrollLeft + offsetOf(twin, element, focus) - offsetOf(cards[index], element, focus), behavior: "instant" });
    };
    const update = () => {
      const distances = cards.map((card) => Math.abs(offsetOf(card, element, focus)));
      const index = distances.indexOf(Math.min(...distances));
      cards.forEach((card, position) => card.toggleAttribute("data-active", position === index));
      const atStart = !loop && element.scrollLeft < 4;
      const atEnd = !loop && element.scrollLeft + element.clientWidth > element.scrollWidth - 4;
      if (loop) {
        clearTimeout(settle);
        settle = setTimeout(wrap, 160);
      }
      setView((old) => old.index === index && old.atStart === atStart && old.atEnd === atEnd ? old : { index, atStart, atEnd });
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      clearTimeout(settle);
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [focus, loop, start, first, total]);

  useEffect(() => {
    const box = root.current;
    const element = track.current;
    if (!autoplay || !box || !element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hovered = false;
    let visible = false;
    let lastUse = 0;
    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; };
    const onUse = () => { lastUse = Date.now(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    const timer = setInterval(() => {
      const busy = hovered || !visible || document.hidden || box.matches(":focus-within") || box.querySelector("details[open]") || Date.now() - lastUse < IDLE_MS;
      if (busy) return;
      const cards = [...element.children];
      const next = cards[cards.findIndex((card) => card.hasAttribute("data-active")) + 1];
      const atEnd = element.scrollLeft + element.clientWidth > element.scrollWidth - 4;
      if (!loop && (atEnd || !next)) element.scrollTo({ left: 0, behavior: "smooth" });
      else if (next) element.scrollBy({ left: offsetOf(next, element, focus), behavior: "smooth" });
    }, AUTOPLAY_MS);
    observer.observe(box);
    box.addEventListener("pointerenter", onEnter);
    box.addEventListener("pointerleave", onLeave);
    for (const type of ["pointerdown", "keydown", "wheel"] as const) box.addEventListener(type, onUse, { passive: true });
    return () => {
      clearInterval(timer);
      observer.disconnect();
      box.removeEventListener("pointerenter", onEnter);
      box.removeEventListener("pointerleave", onLeave);
      for (const type of ["pointerdown", "keydown", "wheel"] as const) box.removeEventListener(type, onUse);
    };
  }, [autoplay, focus, loop]);

  const center = (card: Element | undefined) => {
    const element = track.current;
    if (!element || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: offsetOf(card, element, focus), behavior: reduced ? "instant" : "smooth" });
  };
  const move = (direction: number) => center(track.current?.children[view.index + direction]);
  // Goes the short way round: to whichever copy of the card is nearest.
  const goTo = (position: number) => {
    const cards = [...(track.current?.children ?? [])];
    const options = [position, position + total, position + total * 2].filter((index) => cards[index] && (loop || index === position));
    center(cards[options.sort((a, b) => Math.abs(a - view.index) - Math.abs(b - view.index))[0]]);
  };
  const current = view.index % total;
  // A click on a side card, but not on its own buttons or links, brings it to the middle.
  const onTrackClick = (event: React.MouseEvent) => {
    const card = event.target instanceof Element ? event.target.closest(":scope > *, [role=region] > *") : null;
    if (!sides || !card || card.hasAttribute("data-active") || (event.target as Element).closest("a, button, summary")) return;
    center(card);
  };

  return (
    <div className={styles.carousel} ref={root}>
      <div className={styles.stage}>
        <div className={`${styles.track} ${focus ? styles.focus : ""} ${sides ? styles.pickable : ""}`} ref={track} role="region" aria-label={label} tabIndex={0} onClick={onTrackClick}>{loop && copies("before")}{children}{loop && copies("after")}</div>
        {sides && (
          <>
            <button type="button" className={`${styles.side} ${styles.sidePrevious}`} aria-label={`Previous: ${label}`} onClick={() => move(-1)}>←</button>
            <button type="button" className={`${styles.side} ${styles.sideNext}`} aria-label={`Next: ${label}`} onClick={() => move(1)}>→</button>
          </>
        )}
      </div>
      {sides && (
        <div className={styles.dots}>
          {Array.from({ length: total }, (_, position) => (
            <button key={position} type="button" aria-label={`Show ${position + 1} of ${total}`} aria-current={position === current} onClick={() => goTo(position)} />
          ))}
        </div>
      )}
      {!sides && !(view.atStart && view.atEnd) && (
        <div className={`${styles.controls} ${focus ? styles.centered : ""}`}>
          <button type="button" aria-label={`Previous: ${label}`} aria-disabled={view.atStart} onClick={() => move(-1)}>←</button>
          {focus && <span className={styles.count}>{current + 1} / {total}</span>}
          <button type="button" aria-label={`Next: ${label}`} aria-disabled={view.atEnd} onClick={() => move(1)}>→</button>
        </div>
      )}
    </div>
  );
}
