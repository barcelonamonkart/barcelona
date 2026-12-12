"use client";

import { useEffect, useRef } from "react";

type CursorTrailProps = {
  images?: string[];
  spacing?: number;
  overlap?: number;
  minSize?: number;
  maxSize?: number;
  lifetime?: number;
  maxParticles?: number;
  zIndex?: number;
  className?: string;
};

type Particle = {
  img: CanvasImageSource;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  born: number;
  life: number;
};

const FADE_IN_MS = 40;
const SHRINK_FACTOR = 0.35;
const SPAWN_JITTER = 10;
const LIFE_BASE = 0.75;
const LIFE_RANGE = 0.1;

const PNG_IMAGES = new Set([5, 6, 9, 11]);

const DEFAULT_IMAGES = Array.from({ length: 11 }, (_, i) => {
  const num = i + 1;
  const ext = PNG_IMAGES.has(num) ? "png" : "webp";
  return `/christmas/cursor/${num}.${ext}`;
});

export default function CursorTrail({
  images = DEFAULT_IMAGES,
  spacing,
  overlap = 0.65,
  minSize = 90,
  maxSize = 130,
  lifetime = 800,
  maxParticles = 30,
  zIndex = 11,
  className = "",
}: CursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let disposed = false;
    const loaded: CanvasImageSource[] = [];

    // Pre-scale each image ONCE to a small offscreen canvas,
    // so drawImage per frame is cheap.
    const spritePX = Math.round(maxSize * dpr);
    images.forEach((src) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => {
        if (disposed) return;
        const off = document.createElement("canvas");
        off.width = off.height = spritePX;
        off.getContext("2d")?.drawImage(im, 0, 0, spritePX, spritePX);
        loaded.push(off);
      };
      im.src = src;
    });

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let lastX = Number.NEGATIVE_INFINITY;
    let lastY = Number.NEGATIVE_INFINITY;
    const particles: Particle[] = [];
    const avgSize = (minSize + maxSize) / 2;
    const effectiveSpacing = spacing ?? avgSize * (1 - overlap);
    const spacingSq = effectiveSpacing * effectiveSpacing;

    // dirty rect from previous frame
    let dirty = { x: 0, y: 0, w: 0, h: 0, has: false };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty.has = false;
    };

    const tick = (now: number) => {
      // clear only what we drew last frame
      if (dirty.has) ctx.clearRect(dirty.x, dirty.y, dirty.w, dirty.h);

      let minX = Infinity,
        minY = Infinity,
        maxX = -Infinity,
        maxY = -Infinity;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const age = now - p.born;
        const t = age / p.life;

        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;

        const fadeIn = Math.min(age / FADE_IN_MS, 1);
        const fadeOut = 1 - t * t;
        const size = p.size * (1 - t * SHRINK_FACTOR);
        const dx = p.x - size / 2;
        const dy = p.y - size / 2;

        ctx.globalAlpha = fadeIn * fadeOut;
        ctx.drawImage(p.img, dx, dy, size, size);

        if (dx < minX) minX = dx;
        if (dy < minY) minY = dy;
        if (dx + size > maxX) maxX = dx + size;
        if (dy + size > maxY) maxY = dy + size;
      }

      ctx.globalAlpha = 1;

      if (particles.length > 0) {
        // pad by 2px to avoid anti-aliasing leftovers
        dirty = {
          x: Math.floor(minX) - 2,
          y: Math.floor(minY) - 2,
          w: Math.ceil(maxX - minX) + 4,
          h: Math.ceil(maxY - minY) + 4,
          has: true,
        };
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
        ctx.clearRect(0, 0, w, h);
        dirty.has = false;
      }
    };

    const spawn = (x: number, y: number) => {
      if (!loaded.length) return;
      if (particles.length >= maxParticles) particles.shift();

      particles.push({
        img: loaded[Math.floor(Math.random() * loaded.length)],
        x: x + (Math.random() - 0.5) * SPAWN_JITTER,
        y: y + (Math.random() - 0.5) * SPAWN_JITTER,
        vx: (Math.random() - 0.5) * 0.8,
        vy: 0.25 + Math.random() * 0.7,
        size: minSize + Math.random() * (maxSize - minSize),
        born: performance.now(),
        life: lifetime * (LIFE_BASE + Math.random() * LIFE_RANGE),
      });

      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // skip touch/pen
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dx * dx + dy * dy < spacingSq) return;
      lastX = e.clientX;
      lastY = e.clientY;
      spawn(e.clientX, e.clientY);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      particles.length = 0;
    };
  }, [images, spacing, overlap, minSize, maxSize, lifetime, maxParticles]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 h-full w-full select-none ${className}`}
      style={{ zIndex, transform: "translateZ(0)" }}
    />
  );
}