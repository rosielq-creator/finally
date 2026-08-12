import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../v2.css", import.meta.url), "utf8");

function cssRule(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{[^}]*\\}`, "s"));
  assert.ok(match, `CSS rule ${selector} must exist`);
  return match[0];
}

const root = cssRule(":root");
const smallLink = cssRule(".small-link");
const portraitCard = cssRule(".portrait-card");

assert.match(root, /--frame-stroke:\s*2px;/, "shared frame thickness must be 2px");
assert.match(smallLink, /font-size:\s*10px;/, "both VIEW ALL links must use the same 10px size");
assert.match(smallLink, /border-bottom:\s*var\(--frame-stroke\) solid currentColor;/, "both VIEW ALL links must share the same underline");
assert.match(portraitCard, /border:\s*var\(--frame-stroke\) solid var\(--ink\);/, "all five artist frames must share the same black thickness");

console.log("CTA and artist frame consistency contract passed");
