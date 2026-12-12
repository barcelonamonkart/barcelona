"use client";

import { XMAS_ENABLED } from "@/lib/xmas";
import CursorTrail from "./CursorTrail";
import Snowfall from "./SnowFall";

/** Site-wide Christmas overlays (snow + cursor trail). Renders nothing when the flag is off. */
export default function XmasOverlays() {
  if (!XMAS_ENABLED) return null;
  return (
    <>
      <Snowfall />
      <CursorTrail />
    </>
  );
}
