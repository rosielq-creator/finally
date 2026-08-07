import assert from "node:assert/strict";
import fs from "node:fs";

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");

assert.equal((html.match(/scene-plant-unified/g) || []).length, 1, "screens 2 and 3 must share exactly one unified plant image");
assert.match(html, /class="scene-photo scene-plant-unified"[^>]+src="assets\/growth\/two-screen-continuous-glass-plant-v2\.png"/, "the unified plant must use the latest approved full-background glass-metal asset");
assert.doesNotMatch(html, /scene-(?:sprout-photo|branch-photo|vine-connector)/, "legacy split plant and connector elements must be removed");
assert.doesNotMatch(html, /data-scene="(?:sprout|branch)"/, "screens 2 and 3 must not render generated Three.js plants");

console.log("photo plant source contract passed");
