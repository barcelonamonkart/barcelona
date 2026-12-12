import type { CSSProperties } from "react";

type FairyLightsProps = {
  /** "top" hangs from the page top (header). "bottom" sits along the page end (footer). */
  placement?: "top" | "bottom";
  /** Number of bulbs rendered; extra ones are clipped on narrow screens */
  bulbs?: number;
  /** Negative = behind page content. Use 0+ if a section background hides it. */
  zIndex?: number;
  className?: string;
};

const COLORS = ["#ffd24d", "#ffb938", "#fff1a8", "#ffc94a"];

const css = `
@keyframes xmas-blink {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.35; transform: scale(0.92); }
}
.xmas-blink {
  animation: xmas-blink var(--xmas-dur, 2s) ease-in-out var(--xmas-delay, 0s) infinite;
}
@media (prefers-reduced-motion: reduce) { .xmas-blink { animation: none; } }
`;

/**
 * Zero-height wrapper: adds no space to your layout.
 * Render <FairyLights placement="top" /> first inside <body>,
 * and <FairyLights placement="bottom" /> after your footer.
 */
export default function FairyLights({
  placement = "top",
  bulbs = 100,
  zIndex = -1,
  className = "",
}: FairyLightsProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-0 w-full select-none ${className}`}
      style={{ zIndex }}
    >
      <style>{css}</style>
      <div
        className={`absolute inset-x-0 flex h-8 overflow-hidden ${
          placement === "top" ? "top-0" : "bottom-0"
        }`}
      >
        {Array.from({ length: bulbs }).map((_, i) => {
          const color = COLORS[i % COLORS.length];
          return (
            <div key={i} className="relative h-8 w-9 shrink-0">
              {/* wire */}
              <svg viewBox="0 0 36 20" className="absolute left-0 top-0 h-5 w-9" fill="none">
                <path d="M0 2 Q18 16 36 2" stroke="#2f4a2f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              </svg>
              {/* bulb */}
              <div
                className="xmas-blink absolute left-1/2 top-[8px] -translate-x-1/2"
                style={
                  {
                    "--xmas-dur": `${1.8 + (i % 3) * 0.6}s`,
                    "--xmas-delay": `${((i * 0.37) % 2.4).toFixed(2)}s`,
                  } as CSSProperties
                }
              >
                <span
                  className="absolute -inset-2 rounded-full"
                  style={{ background: `radial-gradient(circle, ${color}aa 0%, transparent 70%)` }}
                />
                <span className="relative mx-auto block h-1 w-1.5 rounded-t-sm bg-[#2f4a2f]" />
                <span
                  className="relative block h-3.5 w-2.5 rounded-[50%_50%_50%_50%/40%_40%_60%_60%]"
                  style={{ background: `radial-gradient(circle at 35% 30%, #fffbe6, ${color} 60%)` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}