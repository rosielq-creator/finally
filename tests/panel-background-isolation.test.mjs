import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../v2.css", import.meta.url), "utf8");

assert.match(
  html,
  /<div class="cross-panel-plants"[^>]*>[\s\S]*?<\/div>\s*<main/,
  "cross-panel plants must live in a dedicated layer outside every panel",
);

for (const source of [
  "two-screen-continuous-glass-plant-v2.png",
  "plant-panels-4-6-glass.png",
]) {
  assert.doesNotMatch(
    html,
    new RegExp(source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    `${source} carries a baked background and must not be rendered`,
  );
}

assert.match(css, /\.panel\s*\{[^}]*overflow:\s*clip/s, "every panel must clip its own background and content");
assert.doesNotMatch(css, /\.panel\.artists\s*\{[^}]*overflow:\s*visible/s, "artists must not leak content into about");
assert.doesNotMatch(css, /\.work\s*\{[^}]*overflow:\s*visible/s, "work must not leak its background into adjacent panels");

assert.match(css, /\.cross-panel-plants\s*\{[^}]*position:\s*absolute[^}]*pointer-events:\s*none/s, "only the dedicated plant layer may cross panel boundaries");

for (const [selector, color] of [
  [".about", "rgb(238, 234, 225)"],
  [".artists", "rgb(18, 18, 18)"],
]) {
  assert.match(css, new RegExp(`${selector.replace(".", "\\.")}\\s*\\{[^}]*background:\\s*${color.replace(/[()]/g, "\\$&")}`, "s"), `${selector} must own its background`);
}

console.log("panel background isolation contract passed");
