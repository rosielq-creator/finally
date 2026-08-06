import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../v2.css", import.meta.url), "utf8");
const baseline = execFileSync("git", ["show", "29f6f4d:index.html"], { encoding: "utf8" });

function section(source, id) {
  const match = source.match(new RegExp(`<section class="[^"]+" id="${id}"[\\s\\S]*?<\\/section>`));
  assert.ok(match, `section #${id} must exist`);
  return match[0];
}

function footer(source) {
  const match = source.match(/<footer class="site-footer"[\s\S]*?<\/footer>/);
  assert.ok(match, "footer must exist");
  return match[0];
}

for (const id of ["top", "about", "artists"]) {
  assert.equal(section(html, id), section(baseline, id), `locked section #${id} must match 29f6f4d`);
}
assert.equal(footer(html), footer(baseline), "locked footer must match 29f6f4d");

assert.equal((html.match(/scene-plant-panels-4-6/g) || []).length, 1, "panels 04–06 must share one plant image");
assert.match(html, /class="scene-photo scene-plant-panels-4-6"[^>]+src="assets\/growth\/plant-panels-4-6-glass\.png"[^>]+alt=""[^>]+aria-hidden="true"/, "shared plant must be decorative and use the approved asset");

for (const id of ["work", "brands", "contact"]) {
  assert.doesNotMatch(section(html, id), /data-scene=/, `panel #${id} must not retain a legacy WebGL scene`);
}

assert.match(css, /\.work\s*\{[^}]*min-height:\s*1050px/s, "work height must remain 1050px");
assert.match(css, /\.brands\s*\{[^}]*min-height:\s*920px/s, "brands height must remain 920px");
assert.match(css, /\.contact\s*\{[^}]*min-height:\s*760px/s, "contact height must remain 760px");
assert.match(css, /\.scene-plant-panels-4-6\s*\{[^}]*height:\s*2730px[^}]*pointer-events:\s*none/s, "single plant must span the combined desktop panel height without intercepting controls");

for (const token of ["takoyaki.mp4", "octopus.mp4", "mgm-01.mp4", "koisea-landscape.mp4", "AI talent casting", "data-contact-form"]) {
  assert.match(html, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `existing content ${token} must remain`);
}

console.log("panels 4–6 continuous plant contract passed");
