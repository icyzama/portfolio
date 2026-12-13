"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./about-bio.module.css";

const ENABLED = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Tilts the portrait toward the pointer, as one flat piece. */
export function Portrait3D({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = frame.current;
    if (!box) return;
    const enabled = window.matchMedia(ENABLED);
    let visible = false;
    let request = 0;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };

    const draw = () => {
      now.x += (target.x - now.x) * 0.12;
      now.y += (target.y - now.y) * 0.12;
      box.style.transform = `perspective(900px) rotateY(${now.x * 9}deg) rotateX(${now.y * -6}deg)`;
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.002;
      request = moving ? requestAnimationFrame(draw) : 0;
    };
    const aim = (x: number, y: number) => {
      target.x = Math.max(-1, Math.min(1, x));
      target.y = Math.max(-1, Math.min(1, y));
      if (!request) request = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => {
      if (!visible || !enabled.matches) return;
      // Measured on the panel, because the frame itself moves.
      const rect = (box.parentElement ?? box).getBoundingClientRect();
      aim((event.clientX - rect.left - rect.width / 2) / (innerWidth / 2), (event.clientY - rect.top - rect.height / 2) / (innerHeight / 2));
    };
    const rest = () => aim(0, 0);

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(box);
    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    enabled.addEventListener("change", rest);
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", rest);
      enabled.removeEventListener("change", rest);
      box.style.transform = "";
    };
  }, []);

  return (
    <div className={styles.portraitFrame} ref={frame}>
      {children}
    </div>
  );
}
