import assert from "node:assert/strict";
import fs from "node:fs";

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");

assert.match(html, /class="scene-photo scene-sprout-photo"[^>]+src="assets\/growth\/sprout-alpha\.png"/, "screen 2 must use the supplied sprout photo");
assert.match(html, /class="scene-photo scene-branch-photo"[^>]+src="assets\/growth\/branches-alpha\.png"/, "screen 3 must use the supplied vine photo");
assert.doesNotMatch(html, /data-scene="(?:sprout|branch)"/, "screens 2 and 3 must not render generated Three.js plants");

console.log("photo plant source contract passed");
