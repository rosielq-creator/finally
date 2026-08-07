import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../v2.css", import.meta.url), "utf8");
const source = readFileSync(new URL("../v2.js", import.meta.url), "utf8");

assert.match(html, /data-plant-canvas/, "the shared plant canvas must be mounted");
assert.equal((html.match(/data-scene=/g) || []).length, 0, "approved photo plants must replace legacy Three.js scene slots");
assert.equal((html.match(/class="cross-panel-plant cross-panel-plant-/g) || []).length, 2, "one unified transparent plant must serve each approved panel group");
assert.match(css, /\.plant-canvas\s*\{/, "the plant canvas must be positioned by CSS");
assert.match(css, /\.hero-seed\s*\{/, "desktop static seed placement must be present");
assert.match(source, /function initPlant\(/, "the plant renderer must initialize");
assert.match(source, /from "three"/, "the plant renderer must use Three.js");
assert.match(source, /createClosedSeedGeometry/, "the closed seed must use dedicated parametric geometry");
assert.match(source, /seedSilver/, "the closed seed must use a dedicated silver material");
assert.match(source, /metalness:\s*1/, "the closed seed must render as metal");
assert.doesNotMatch(source, /const seedShell = new THREE\.Mesh\(new THREE\.SphereGeometry/, "the old ellipsoid seed must be removed");
assert.doesNotMatch(source, /const slit = new THREE\.Mesh/, "the closed seed must not contain an open slit");
assert.match(
  source,
  /renderer\.setViewport\(rect\.left, window\.innerHeight - rect\.bottom, rect\.width, rect\.height\)/,
  "partially visible plants must keep their full scene proportions",
);

// Guard current non-plant production content against accidental rollback.
assert.match(html, /AI CREATIVE STUDIO/, "current hero label must remain unchanged");
assert.match(html, /mgm-01-poster\.jpg/, "current MGM work card must remain unchanged");
assert.match(css, /filter:\s*none/, "current full-color media treatment must remain unchanged");

console.log("plant restore contract passed");
