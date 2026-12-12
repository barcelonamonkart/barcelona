import { XMAS_ENABLED } from "@/lib/xmas";
import SwingingOrnaments from "./SwingingOrnament";

/** Flag-gated hanging ornaments. Renders nothing when the theme is off. */
export default function XmasOrnaments() {
  if (!XMAS_ENABLED) return null;
  return <SwingingOrnaments />;
}
