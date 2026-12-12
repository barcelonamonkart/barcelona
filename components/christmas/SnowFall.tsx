"use client";

import { useEffect, useRef } from "react";

type SnowfallProps = {
  /** Path to your snowflake image inside /public, e.g. "/christmas/snowflake.png" */
  image?: string;
  /** Max number of flakes on a large desktop screen (auto-reduced on small screens) */
  count?: number;
  /** Flake size range in px */
  minSize?: number;
  maxSize?: number;
  /** Fall speed multiplier (1 = gentle default) */
  speed?: number;
  /** Negative = behind page content. Use 0+ if a section background hides it. */
  zIndex?: number;
  className?: string;
};

type Flake = {
  x: number;
  y: number;
  size: number;
  fall: number;
  sway: number;
  swaySpeed: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  opacity: number;
};

export default function Snowfall({
  image = "/christmas/snowflake.png",
  count = 30,
  minSize = 10,
  maxSize = 35,
  speed = 0.5,
  zIndex = 11,
  className = "",
}: SnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const img = new Image();
    let imgReady = false;
    img.onload = () => (imgReady = true);
    img.src = image;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    const flakes: Flake[] = [];

    const make = (anywhere: boolean): Flake => {
      const size = minSize + Math.random() * (maxSize - minSize);
      const depth = size / maxSize; // bigger = closer = faster
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -size - Math.random() * h * 0.2,
        size,
        fall: (0.35 + depth * 0.65) * speed,
        sway: 0.12 + Math.random() * 0.25,
        swaySpeed: 0.01 + Math.random() * 0.02,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        opacity: 0.45 + depth * 0.45,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.max(14, Math.round(count * Math.min(1, w / 1200)));
      while (flakes.length < target) flakes.push(make(true));
      flakes.length = Math.min(flakes.length, target);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const f of flakes) {
        f.y += f.fall * dt;
        f.phase += f.swaySpeed * dt;
        f.x += Math.sin(f.phase) * f.sway * dt;
        f.rot += f.rotSpeed * dt;

        if (f.y > h + f.size) Object.assign(f, make(false));
        if (f.x < -f.size) f.x = w + f.size;
        else if (f.x > w + f.size) f.x = -f.size;

        ctx.globalAlpha = f.opacity;
        if (imgReady) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(img, -f.size / 2, -f.size / 2, f.size, f.size);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size / 4, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [image, count, minSize, maxSize, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 h-full w-full select-none ${className}`}
      style={{ zIndex }}
    />
  );
}