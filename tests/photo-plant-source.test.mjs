import assert from "node:assert/strict";
import fs from "node:fs";

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");

assert.equal((html.match(/cross-panel-plant-2-3/g) || []).length, 1, "screens 2 and 3 must share exactly one unified plant image");
assert.match(html, /class="cross-panel-plant cross-panel-plant-2-3"[^>]+src="assets\/growth\/glass-metal-plant-v2-transparent\.png"/, "the unified plant must be transparent so panel backgrounds stay isolated");
assert.doesNotMatch(html, /two-screen-continuous-glass-plant-v2\.png/, "the baked-background plant must not render");
assert.doesNotMatch(html, /scene-(?:sprout-photo|branch-photo|vine-connector)/, "legacy split plant and connector elements must be removed");
assert.doesNotMatch(html, /data-scene="(?:sprout|branch)"/, "screens 2 and 3 must not render generated Three.js plants");

console.log("photo plant source contract passed");
