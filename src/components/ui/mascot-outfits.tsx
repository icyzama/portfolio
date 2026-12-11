import type { ReactNode } from "react";
import styles from "./mascot.module.css";

export type Outfit = "glasses" | "headphones" | "hardHat" | "beret";

/** What Rade wears on his head. Drawn over his face, in the same coordinates. */
export const OUTFITS: Record<Outfit, ReactNode> = {
  glasses: (
    <g className={styles.glasses}>
      <circle cx="84" cy="85" r="23" />
      <circle cx="156" cy="85" r="23" />
      <path d="M106 80 Q120 72 134 80" />
    </g>
  ),
  headphones: (
    <>
      <path className={styles.bandEdge} d="M40 86 C30 -8 210 -8 200 86" />
      <path className={styles.band} d="M40 86 C30 -8 210 -8 200 86" />
      <rect className={styles.cloth} style={{ fill: "var(--primary)" }} x="22" y="72" width="26" height="44" rx="11" />
      <rect className={styles.cloth} style={{ fill: "var(--primary)" }} x="192" y="72" width="26" height="44" rx="11" />
    </>
  ),
  hardHat: (
    <>
      <path className={styles.cloth} style={{ fill: "var(--accent)" }} d="M66 44 C66 4 94 -10 120 -10 C146 -10 174 4 174 44 Z" />
      <path className={styles.cloth} style={{ fill: "var(--accent)" }} d="M106 40 V-9 Q120 -14 134 -9 V40 Z" />
      <path className={styles.cloth} style={{ fill: "var(--accent)" }} d="M52 38 Q120 24 188 38 Q194 50 184 52 Q120 38 56 52 Q46 50 52 38 Z" />
    </>
  ),
  beret: (
    <>
      <path className={styles.stem} d="M126 -2 L132 -13" />
      <path className={styles.cloth} style={{ fill: "var(--orange)" }} d="M62 44 C38 30 66 -2 118 -4 C172 -6 206 22 184 44 C146 28 100 28 62 44 Z" />
    </>
  ),
};
