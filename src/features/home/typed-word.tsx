"use client";

import { useEffect, useRef, useState } from "react";

const WORDS = ["SOLUTIONS", "WEB APPS", "AI APPS", "WEBSITES", "INTERFACES", "DASHBOARDS", "PROTOTYPES", "REALITY"];
const TYPE_MS = 90;
const ERASE_MS = 45;
const HOLD_MS = 1600;

/** Types and erases each word in turn. Screen readers and reduced motion get the first word only. */
export function TypedWord() {
  const [text, setText] = useState(WORDS[0]);
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let length = WORDS[0].length;
    let erasing = false;
    let timer: ReturnType<typeof setTimeout>;

    const next = () => {
      // Hovering over the headline pauses it on the full word.
      const full = length === WORDS[word].length;
      if (full && box.current?.closest("h2")?.matches(":hover")) {
        timer = setTimeout(next, 300);
        return;
      }
      if (full) erasing = true;
      if (length === 0) {
        erasing = false;
        word = (word + 1) % WORDS.length;
      }
      length += erasing ? -1 : 1;
      setText(WORDS[word].slice(0, length));
      const done = length === WORDS[word].length;
      timer = setTimeout(next, done ? HOLD_MS : erasing ? ERASE_MS : TYPE_MS);
    };

    timer = setTimeout(next, HOLD_MS + 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <span className="sr-only">{WORDS[0]}</span>
      <span className="typed-word" aria-hidden="true" ref={box}>{text}</span>
    </>
  );
}
