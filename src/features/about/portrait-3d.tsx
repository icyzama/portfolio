"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./about-bio.module.css";

const ENABLED = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const VERTEX = `
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = vec2(position.x + 1.0, 1.0 - position.y) / 2.0;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// The head and body are separate layers of depth. They match this portrait, so a new photo needs new numbers.
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D photo;
uniform vec2 look;
// Flat in the middle, so everything inside moves together without stretching.
float layer(vec2 center, vec2 size) {
  return 1.0 - smoothstep(1.0, 2.0, length((uv - center) / size));
}
void main() {
  float head = layer(vec2(0.5, 0.325), vec2(0.15, 0.125));
  float body = 0.35 * layer(vec2(0.48, 0.85), vec2(0.36, 0.4));
  float depth = max(head, body);
  gl_FragColor = vec4(texture2D(photo, uv - look * vec2(0.028, 0.012) * (depth - 0.2)).rgb, 1.0);
}`;

function createRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
  for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
  gl.viewport(0, 0, canvas.width, canvas.height);
  const look = gl.getUniformLocation(program, "look");
  return (x: number, y: number) => {
    gl.uniform2f(look, x, y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/** Gives the portrait depth: the face and body shift, and the frame tilts, toward the pointer. */
export function Portrait3D({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = frame.current;
    const surface = canvas.current;
    const image = box?.querySelector("img");
    if (!box || !surface || !image) return;
    const enabled = window.matchMedia(ENABLED);
    let render: ReturnType<typeof createRenderer> | undefined;
    let visible = false;
    let request = 0;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };

    const draw = () => {
      now.x += (target.x - now.x) * 0.12;
      now.y += (target.y - now.y) * 0.12;
      render?.(now.x, now.y);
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
      if (!visible || !enabled.matches || !image.complete || !image.naturalWidth) return;
      if (render === undefined) {
        const density = Math.min(devicePixelRatio, 2);
        surface.width = Math.round(image.offsetWidth * 1.17 * density);
        surface.height = Math.round(surface.width * image.naturalHeight / image.naturalWidth);
        render = createRenderer(surface, image);
        surface.style.opacity = render ? "1" : "0";
      }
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
      surface.style.opacity = "0";
    };
  }, []);

  return (
    <div className={styles.portraitFrame} ref={frame}>
      {children}
      <canvas ref={canvas} className={`${styles.portrait} ${styles.portraitDepth}`} aria-hidden="true" />
    </div>
  );
}
