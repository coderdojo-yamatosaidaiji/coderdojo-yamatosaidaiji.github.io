import { useEffect, useRef } from "react";
import { PIXEL_SPRITES } from "@/constants/pixelSprites";

const CELL = 8;
const CELL_SM = 6;
const SM_WIDTH = 640;
const TICK_MS = 40;
const BOB_TICKS = 15;
const SPARKLE_TICKS = 4;
const AVOID_PAD = 2;
const EDGE_MARGIN = 3;

type Point = [number, number];
type Rect = { x0: number; y0: number; x1: number; y1: number };

type Drawing = {
  type: number;
  rect: Rect;
  pixels: Point[];
  shown: number;
  phase: "draw" | "hold" | "erase";
  holdTicks: number;
  age: number;
  color: string;
  accent: string;
};

type Sparkle = { x: number; y: number; age: number; color: string };

const SPRITES = PIXEL_SPRITES.map(({ rows, color }) => {
  const pixels: Point[] = [];
  rows.forEach((row, y) =>
    [...row].forEach((c, x) => c === "#" && pixels.push([x, y]))
  );
  return { w: rows[0].length, h: rows.length, pixels, color };
});

const SPARKLE_FRAMES: Point[][] = [
  [[0, 0]],
  [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]],
  [[0, 0]],
];

const randInt = (min: number, max: number) =>
  min + Math.floor(Math.random() * (max - min + 1));

const overlaps = (a: Rect, b: Rect) =>
  a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

const pad = (r: Rect, n: number): Rect => ({
  x0: r.x0 - n,
  y0: r.y0 - n,
  x1: r.x1 + n,
  y1: r.y1 + n,
});

function shuffle<T>(arr: T[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// 親要素の中で data-pixel-avoid が付いた要素の上には描かない
export default function PixelBackground() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const root = wrapper?.parentElement;
    if (!wrapper || !canvas || !ctx || !root) return;

    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--color-ink").trim() || "#1a1a1a";
    const brand = css.getPropertyValue("--color-brand").trim() || "#0097ff";
    const spriteColors = {
      red: css.getPropertyValue("--color-pixel-red").trim() || brand,
      yellow: css.getPropertyValue("--color-pixel-yellow").trim() || brand,
    };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cell = CELL;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let maxDrawings = 0;
    let maxSparkles = 0;
    let drawings: Drawing[] = [];
    let sparkles: Sparkle[] = [];
    let tick = 0;
    let nextSpawn = 30;
    let raf = 0;
    let last = 0;
    let acc = 0;

    const avoidRects = (): Rect[] => {
      const base = canvas.getBoundingClientRect();
      return [...root.querySelectorAll("[data-pixel-avoid]")].map((el) => {
        const r = el.getBoundingClientRect();
        return pad(
          {
            x0: Math.floor((r.left - base.left) / cell),
            y0: Math.floor((r.top - base.top) / cell),
            x1: Math.ceil((r.right - base.left) / cell),
            y1: Math.ceil((r.bottom - base.top) / cell),
          },
          AVOID_PAD
        );
      });
    };

    const spawnDrawing = (full: boolean) => {
      const active = new Set(drawings.map((d) => d.type));
      const choices = SPRITES.map((_, i) => i).filter((i) => !active.has(i));
      const type = choices[randInt(0, choices.length - 1)];
      const sprite = SPRITES[type];
      const blocked = [...avoidRects(), ...drawings.map((d) => pad(d.rect, 3))];

      for (let attempt = 0; attempt < 40; attempt++) {
        const x = randInt(EDGE_MARGIN, cols - sprite.w - EDGE_MARGIN);
        const y = randInt(EDGE_MARGIN, rows - sprite.h - EDGE_MARGIN);
        const rect = { x0: x, y0: y, x1: x + sprite.w, y1: y + sprite.h };
        if (x < EDGE_MARGIN || y < EDGE_MARGIN) continue;
        if (blocked.some((b) => overlaps(rect, b))) continue;

        const color = sprite.color
          ? spriteColors[sprite.color]
          : Math.random() < 0.35
            ? brand
            : ink;
        drawings.push({
          type,
          rect,
          pixels: [...sprite.pixels],
          shown: full ? sprite.pixels.length : 0,
          phase: full ? "hold" : "draw",
          holdTicks: randInt(60, 110),
          age: 0,
          color,
          accent: color === ink ? brand : ink,
        });
        return;
      }
    };

    const spawnSparkle = () => {
      const blocked = [...avoidRects(), ...drawings.map((d) => pad(d.rect, 1))];
      const x = randInt(2, cols - 3);
      const y = randInt(2, rows - 3);
      const rect = { x0: x - 1, y0: y - 1, x1: x + 2, y1: y + 2 };
      if (blocked.some((b) => overlaps(rect, b))) return;
      sparkles.push({ x, y, age: 0, color: Math.random() < 0.7 ? brand : ink });
    };

    const step = () => {
      tick++;
      for (const d of drawings) {
        d.age++;
        if (d.phase === "draw") {
          d.shown++;
          if (d.shown >= d.pixels.length) {
            d.phase = "hold";
            d.age = 0;
          }
        } else if (d.phase === "hold") {
          if (d.age >= d.holdTicks) {
            d.phase = "erase";
            shuffle(d.pixels);
          }
        } else {
          d.shown -= 2;
        }
      }
      drawings = drawings.filter((d) => d.phase !== "erase" || d.shown > 0);

      if (drawings.length < maxDrawings && tick >= nextSpawn) {
        spawnDrawing(false);
        nextSpawn = tick + randInt(15, 40);
      }

      for (const s of sparkles) s.age++;
      sparkles = sparkles.filter(
        (s) => s.age < SPARKLE_FRAMES.length * SPARKLE_TICKS
      );
      if (sparkles.length < maxSparkles && Math.random() < 0.1) spawnSparkle();
    };

    const fill = (x: number, y: number, color: string, offsetY = 0) => {
      const s = cell * dpr;
      const oy = offsetY * dpr;
      const px = Math.round(x * s);
      const py = Math.round(y * s + oy);
      ctx.fillStyle = color;
      ctx.fillRect(
        px,
        py,
        Math.round((x + 1) * s) - px,
        Math.round((y + 1) * s + oy) - py
      );
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of drawings) {
        const bob =
          !reduce &&
          d.phase !== "draw" &&
          Math.floor(d.age / BOB_TICKS) % 2 === 1
            ? -cell / 2
            : 0;
        for (let i = 0; i < d.shown; i++) {
          const [x, y] = d.pixels[i];
          const isHead = d.phase === "draw" && i === d.shown - 1;
          fill(d.rect.x0 + x, d.rect.y0 + y, isHead ? d.accent : d.color, bob);
        }
      }
      for (const s of sparkles) {
        const frame = SPARKLE_FRAMES[Math.floor(s.age / SPARKLE_TICKS)];
        for (const [dx, dy] of frame) fill(s.x + dx, s.y + dy, s.color);
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      acc += last ? now - last : 0;
      last = now;
      if (acc > 1000) acc = TICK_MS;
      if (acc < TICK_MS) return;
      while (acc >= TICK_MS) {
        step();
        acc -= TICK_MS;
      }
      render();
    };

    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cell = width < SM_WIDTH ? CELL_SM : CELL;
      cols = Math.floor(width / cell);
      rows = Math.floor(height / cell);
      const area = width * height;
      maxDrawings = Math.min(5, Math.max(2, Math.round(area / 220000)));
      maxSparkles = Math.min(10, Math.max(3, Math.round(area / 120000)));
      drawings = [];
      sparkles = [];

      if (reduce) {
        // フォント読み込み前だと見出しの幅が変わり、避ける範囲がずれる
        document.fonts.ready.then(() => {
          for (let i = 0; i < maxDrawings && drawings.length < maxDrawings; i++)
            spawnDrawing(true);
          render();
        });
      } else {
        nextSpawn = Math.max(nextSpawn, tick + 5);
        render();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    });
    if (!reduce) io.observe(canvas);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <div className="pixel-grid absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
