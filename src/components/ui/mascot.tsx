"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./mascot.module.css";
import { OUTFITS, type Outfit } from "./mascot-outfits";

/** What Rade says, and how he moves while saying it. */
export type MascotLine = readonly [text: string, move: "wave" | "peekaboo" | "sniff" | "spin" | "dance" | "hop"];

const EYE_TRAVEL = 4.5;
const GREETINGS: MascotLine[] = [
  ["Hi, I’m Rade!", "wave"],
  ["You found me!", "peekaboo"],
  ["Got any snacks?", "sniff"],
  ["Do you like my tie?", "spin"],
  ["I eat bugs for breakfast!", "dance"],
  ["Boop my nose!", "sniff"],
  ["You look nice today!", "hop"],
  ["Come back soon, okay?", "wave"],
];
const TAIL = "M224 152 C262 140 262 96 244 70";

// Drawn for the left side, and mirrored for the right.
function Ear() {
  return (
    <g className={styles.earGroup}>
      <path className={styles.fur} d="M60 62 C47 42 44 22 51 9 C72 12 92 25 100 40 Z" />
      <path className={styles.ear} d="M66 49 C59 38 57 28 60 22 C71 25 81 32 86 40 Z" />
    </g>
  );
}

function Mask() {
  return (
    <>
      <path className={styles.white} d="M47 89 C56 58 90 50 111 73 C113 83 109 91 104 97 L53 101 Z" />
      <path className={styles.dark} d="M49 93 C59 66 92 60 109 84 C111 101 102 113 84 113 C67 113 55 106 49 93 Z" />
    </>
  );
}

function Face() {
  return (
    <>
      <Ear />
      <g transform="translate(240 0) scale(-1 1)"><Ear /></g>
      <path className={styles.fur} d="M120 24 C166 24 195 52 209 93 L196 98 L203 112 L185 115 C171 142 146 153 120 153 C94 153 69 142 55 115 L37 112 L44 98 L31 93 C45 52 74 24 120 24 Z" />
      <path className={styles.dark} d="M111 27 Q120 24 129 27 L124 64 Q120 71 116 64 Z" />
      <Mask />
      <g transform="translate(240 0) scale(-1 1)"><Mask /></g>
      <path className={styles.white} d="M120 91 C136 91 153 106 153 124 C152 142 135 149 120 149 C105 149 88 142 87 124 C87 106 104 91 120 91 Z" />
      <g className={styles.eyes}>
        <circle className={styles.white} cx="84" cy="85" r="14" />
        <circle className={styles.white} cx="156" cy="85" r="14" />
        <g className={styles.pupils}>
          <circle className={styles.ink} cx="84" cy="85" r="8.5" />
          <circle className={styles.ink} cx="156" cy="85" r="8.5" />
          <circle className={styles.white} cx="87" cy="81.5" r="3" />
          <circle className={styles.white} cx="159" cy="81.5" r="3" />
        </g>
      </g>
      <path className={`${styles.ink} ${styles.nose}`} d="M107 102 Q120 95 133 102 Q131 114 120 117 Q109 114 107 102 Z" />
      <ellipse className={styles.shine} cx="115" cy="103" rx="4.5" ry="2" />
      <path className={styles.mouth} d="M120 117 V121 M107 121 Q114 130 120 121 Q126 130 133 121" />
    </>
  );
}

function Tail() {
  return (
    <g className={styles.tail}>
      <path className={styles.tailEdge} d={TAIL} />
      <path className={styles.tailFur} d={TAIL} />
      <path className={styles.tailRings} d={TAIL} />
    </g>
  );
}

function Arm({ x, className }: { x: number; className: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path className={`${styles.arm} ${className}`} d="M-13 124 V200 H13 V124 Z" />
    </g>
  );
}

function Paw({ x, y = 0, className }: { x: number; y?: number; className: string }) {
  return (
    <g className={styles.paw} transform={`translate(${x} ${y})`}>
      <g className={className}>
        <path d="M22 141 V130 C22 118 12 113 0 113 C-12 113 -22 118 -22 130 V141 a5.5 6.5 0 0 0 11 0 a5.5 6.5 0 0 0 11 0 a5.5 6.5 0 0 0 11 0 a5.5 6.5 0 0 0 11 0 Z" />
        <path d="M-11 141 V133 M0 141 V133 M11 141 V133" />
      </g>
    </g>
  );
}

function Peeking() {
  return (
    <>
      {/* Nested so its own edge hides everything below the ledge, at y = 132. */}
      <svg width="292" height="132">
        <Tail />
        <g className={styles.head}>
          <g className={styles.idle}>
            <Face />
          </g>
        </g>
        <Arm x={44} className={styles.left} />
        <Arm x={196} className={styles.right} />
      </svg>
      {/* Hangs over the ledge, past the bottom of the view box. */}
      <Tie />
      <Paw x={44} className={styles.left} />
      <Paw x={196} className={styles.right} />
    </>
  );
}

function Tie() {
  return (
    <g className={styles.tie}>
      <g className={styles.tieSway}>
        <path className={styles.yellow} d="M113 145 L127 145 L134 182 L120 196 L106 182 Z" />
        <path className={styles.stripe} d="M112 159 L129 152 M109 174 L132 164 M111 187 L133 177" />
        <path className={styles.yellow} d="M109 131 H131 L127 146 H113 Z" />
      </g>
      <path className={styles.collar} d="M112 131 H88 L97 149 Z M128 131 H152 L143 149 Z" />
    </g>
  );
}

/** An arm hanging at his left side, mirrored for the right. */
function FullArm({ className }: { className: string }) {
  return (
    <g className={className}>
      <path className={styles.armEdge} d="M72 164 C58 174 52 186 50 198" />
      <path className={styles.armFur} d="M72 164 C58 174 52 186 50 198" />
      <Paw x={50} y={76} className="" />
    </g>
  );
}

/** The whole raccoon, standing on the edge below him. */
function FullBody({ outfit }: { outfit: Outfit }) {
  return (
    <g className={styles.whole}>
      <g transform="translate(-14 90)"><Tail /></g>
      <path className={styles.fur} d="M78 136 C42 156 30 196 40 228 C46 246 66 250 120 250 C174 250 194 246 200 228 C210 196 198 156 162 136 Z" />
      <ellipse className={styles.white} cx="120" cy="206" rx="54" ry="42" />
      <Foot x={78} />
      <Foot x={162} />
      <g transform="translate(0 18)"><Tie /></g>
      <FullArm className={styles.fullLeft} />
      <g transform="translate(240 0) scale(-1 1)"><FullArm className={styles.fullRight} /></g>
      <g className={styles.glance}>
        <Face />
        {OUTFITS[outfit]}
      </g>
    </g>
  );
}

function Foot({ x }: { x: number }) {
  return (
    <g className={styles.foot} transform={`translate(${x} 244)`}>
      <ellipse rx="33" ry="15" />
      <path d="M-11 12 V4 M3 13 V5 M16 11 V4" />
    </g>
  );
}

/** The site's mascot: a raccoon whose eyes follow the cursor. He peeks over the edge below him, or stands on it when dressed up. Decorative only. */
export function Mascot({ className = "", messages = GREETINGS, outfit }: { className?: string; outfit?: Outfit; messages?: readonly MascotLine[] }) {
  const svg = useRef<SVGSVGElement>(null);
  // Each visit moves to the next message, so the first one shows the first.
  const [message, setMessage] = useState(messages.length - 1);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const look = (event: PointerEvent) => {
      const element = svg.current;
      if (!element) return;
      const box = element.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height / 3);
      const distance = Math.hypot(x, y) || 1;
      const reach = Math.min(1, distance / 120) * EYE_TRAVEL;
      element.style.setProperty("--look-x", `${(x / distance) * reach}px`);
      element.style.setProperty("--look-y", `${(y / distance) * reach}px`);
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, []);

  const [text, move] = messages[message];

  return (
    <div
      data-move={move}
      data-outfit={outfit}
      className={`${styles.mascot} ${className}`}
      aria-hidden="true"
      onPointerEnter={() => setMessage((index) => (index + 1) % messages.length)}
    >
      <span className={styles.bubble}>{text}</span>
      <svg ref={svg} viewBox={outfit ? "0 -16 292 278" : "0 0 292 152"}>
        {outfit ? <FullBody outfit={outfit} /> : <Peeking />}
      </svg>
    </div>
  );
}
