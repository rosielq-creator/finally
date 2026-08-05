import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../v2.css", import.meta.url), "utf8");

assert.match(html, /class="hero-seed"[^>]+src="assets\/closed-seed-silver\.png"/, "hero must use the supplied seed image");
assert.doesNotMatch(html, /class="scene-slot scene-hero"[^>]+data-scene="seed"/, "hero must not render the Three.js seed scene");
assert.match(html, /class="hero-copy hero-static"/, "hero typography must use the static reference layout");
assert.match(css, /\.hero-seed\s*{[^}]*animation:\s*none/s, "hero seed must have no animation");
assert.match(css, /\.hero-static\s*{[^}]*transition:\s*none/s, "hero typography must have no reveal animation");
assert.match(css, /\.hero-statement\.hero-static\s*{[^}]*transition:\s*none/s, "hero statement must have no reveal animation");

console.log("static hero reference contract passed");
