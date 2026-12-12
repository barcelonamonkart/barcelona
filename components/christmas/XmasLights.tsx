import { XMAS_ENABLED } from "@/lib/xmas";
import FairyLights from "./FairyLights";

/** Flag-gated FairyLights. Renders nothing when the theme is off. */
export default function XmasLights({ placement }: { placement: "top" | "bottom" }) {
  if (!XMAS_ENABLED) return null;
  return <FairyLights placement={placement} zIndex={1} />;
}
