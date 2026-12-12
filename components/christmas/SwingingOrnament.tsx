import type { CSSProperties } from "react";

type OrnamentType = "ball" | "star" | "bell";

type Ornament = {
  type: OrnamentType;
  color: string;
  left: number; // % from left
  string: number; // string length (px at desktop)
  size: number; // ornament width (px at desktop)
  dur: number; // swing duration (s)
  delay: number; // swing delay (s)
  angle: number; // max swing angle (deg)
  mobile: boolean; // show on small screens?
};

const RED = "#c8102e";
const GREEN = "#0f7a3d";
const GOLD = "#e8b923";

const ORNAMENTS: Ornament[] = [
  { type: "ball", color: RED, left: 5, string: 46, size: 40, dur: 4.6, delay: 0, angle: 6, mobile: true },
  { type: "star", color: GOLD, left: 15, string: 90, size: 44, dur: 5.4, delay: -1.2, angle: 5, mobile: false },
  { type: "bell", color: GOLD, left: 26, string: 34, size: 38, dur: 4.2, delay: -2.1, angle: 8, mobile: true },
  { type: "ball", color: GREEN, left: 37, string: 70, size: 36, dur: 5.1, delay: -0.6, angle: 6, mobile: false },
  { type: "star", color: GOLD, left: 50, string: 40, size: 40, dur: 4.8, delay: -3, angle: 5, mobile: true },
  { type: "ball", color: RED, left: 62, string: 84, size: 42, dur: 5.6, delay: -1.8, angle: 6, mobile: false },
  { type: "bell", color: GOLD, left: 73, string: 38, size: 38, dur: 4.4, delay: -0.3, angle: 8, mobile: true },
  { type: "ball", color: GREEN, left: 85, string: 66, size: 38, dur: 5.2, delay: -2.6, angle: 6, mobile: false },
  { type: "star", color: GOLD, left: 95, string: 44, size: 40, dur: 4.7, delay: -1.5, angle: 5, mobile: true },
];

/** px at desktop (1400px+) → scales down smoothly on small screens */
const fluid = (px: number, floor = 0.55) =>
  `clamp(${Math.round(px * floor)}px, ${(px / 14).toFixed(2)}vw, ${px}px)`;

function starPoints() {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 27 : 11.5;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    pts.push(`${(32 + r * Math.cos(a)).toFixed(1)},${(36 + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function Shape({ type, color }: { type: OrnamentType; color: string }) {
  if (type === "ball") {
    return (
      <svg viewBox="0 0 64 64" className="block h-auto w-full drop-shadow-md">
        <rect x="26" y="0" width="12" height="9" rx="2" fill="#d4a017" />
        <circle cx="32" cy="38" r="24" fill={color} />
        <path d="M9 34 Q32 48 55 34" stroke={GOLD} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <ellipse cx="22" cy="28" rx="5" ry="9" fill="#fff" opacity="0.35" transform="rotate(25 22 28)" />
      </svg>
    );
  }
  if (type === "star") {
    return (
      <svg viewBox="0 0 64 64" className="block h-auto w-full drop-shadow-md">
        <polygon points={starPoints()} fill={color} stroke="#b8860b" strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="32,20 36,32 32,38 28,32" fill="#fff" opacity="0.35" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="block h-auto w-full drop-shadow-md">
      <circle cx="32" cy="4" r="3" fill="none" stroke="#b8860b" strokeWidth="1.5" />
      <path
        d="M32 8 C20 8 16 20 16 32 C16 42 10 46 8 52 L56 52 C54 46 48 42 48 32 C48 20 44 8 32 8Z"
        fill={color}
        stroke="#b8860b"
        strokeWidth="1.5"
      />
      <path d="M22 16 C18 24 18 32 20 40" stroke="#fff" strokeWidth="3" opacity="0.4" fill="none" strokeLinecap="round" />
      <circle cx="32" cy="57" r="5" fill="#b8860b" />
      <path d="M32 8 L24 18 L32 16 L40 18Z" fill={RED} />
    </svg>
  );
}

const css = `
@keyframes xmas-swing {
  0%, 100% { transform: rotate(var(--xmas-angle, 5deg)); }
  50% { transform: rotate(calc(var(--xmas-angle, 5deg) * -1)); }
}
.xmas-swing {
  transform-origin: top center;
  animation: xmas-swing var(--xmas-dur, 5s) ease-in-out var(--xmas-delay, 0s) infinite;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) { .xmas-swing { animation: none; } }
`;

type Props = {
  /** Negative = behind page content. Use 0+ if a section background hides it. */
  zIndex?: number;
  className?: string;
};

/**
 * Zero-height wrapper: adds no space to your layout.
 * Render it once near the top of <body>.
 */
export default function SwingingOrnaments({ zIndex = 10, className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-0 w-full select-none ${className}`}
      style={{ zIndex }}
    >
      <style>{css}</style>
      {ORNAMENTS.map((o, i) => (
        <div
          key={i}
          className={`absolute top-0 -translate-x-1/2 ${o.mobile ? "" : "hidden sm:block"}`}
          style={{ left: `${o.left}%`, width: fluid(o.size) }}
        >
          <div
            className="xmas-swing flex flex-col items-center"
            style={
              {
                "--xmas-angle": `${o.angle}deg`,
                "--xmas-dur": `${o.dur}s`,
                "--xmas-delay": `${o.delay}s`,
              } as CSSProperties
            }
          >
            <div className="w-px bg-yellow-700/70" style={{ height: fluid(o.string, 0.5) }} />
            <div className="w-full">
              <Shape type={o.type} color={o.color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}