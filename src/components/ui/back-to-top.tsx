"use client";

import { useEffect, useState } from "react";

/** Appears after the first screen and returns to the top of the page. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(scrollY > innerHeight);
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  const goUp = () => {
    // The button hides at the top, so keyboard focus moves to the logo.
    document.querySelector<HTMLElement>(".brand")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  };

  return (
    <button type="button" className="back-to-top" data-visible={visible} aria-label="Back to top" onClick={goUp}>
      <span aria-hidden="true">↑</span>
    </button>
  );
}
