import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../v2.css", import.meta.url), "utf8");

assert.match(html, /class="hero-seed"[^>]+src="assets\/closed-seed-silver\.png(?:\?[^\"]+)?"/, "hero must use the supplied seed image");
assert.doesNotMatch(html, /class="scene-slot scene-hero"[^>]+data-scene="seed"/, "hero must not render the Three.js seed scene");
assert.match(html, /class="hero-copy hero-static"/, "hero typography must use the static reference layout");
assert.match(css, /\.hero-seed\s*{[^}]*animation:\s*none/s, "hero seed must have no animation");
assert.match(css, /\.hero-static\s*{[^}]*transition:\s*none/s, "hero typography must have no reveal animation");
assert.match(css, /\.hero-statement\.hero-static\s*{[^}]*transition:\s*none/s, "hero statement must have no reveal animation");
assert.match(css, /\.hero h1\s*{[^}]*font-family:\s*Arial, Helvetica, sans-serif/s, "hero title must use the reference grotesk font stack");
assert.match(css, /\.hero-statement\s*{[^}]*font-family:\s*Arial, Helvetica, sans-serif[^}]*font-size:\s*18px[^}]*font-weight:\s*600/s, "hero statement must use the larger reference typography");
assert.match(css, /\.hero-copy\s*{[^}]*top:\s*38\.5%[^}]*left:\s*9\.5%/s, "hero title must follow the desktop reference position");
assert.match(css, /\.hero-seed\s*{[^}]*top:\s*14%[^}]*left:\s*50%[^}]*width:\s*34%/s, "desktop seed must be reduced so its tip only touches the top of the Tomato O");
assert.match(css, /\.hero h1 strong\s*{[^}]*margin-left:\s*54%[^}]*transform:\s*translateY\(32px\)/s, "Tomato must begin below the en of Green with breathing room on desktop");
assert.match(css, /@media[^}]*[\s\S]*?\.hero-seed\s*{[^}]*top:\s*17%[^}]*left:\s*48%[^}]*width:\s*44%/s, "mobile seed must be reduced so it does not cover Tomato");
assert.match(css, /@media[^}]*[\s\S]*?\.hero h1 strong\s*{[^}]*margin-left:\s*67%[^}]*font-size:\s*17vw[^}]*transform:\s*translateY\(18px\)/s, "Tomato must begin below the en of Green and move down on mobile");
assert.match(css, /\.hero-statement\s*{[^}]*left:\s*46\.5%[^}]*top:\s*71%[^}]*bottom:\s*auto/s, "brand statement must sit below Tomato with clear breathing room");

console.log("static hero reference contract passed");
