import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const baselineCommit = "83d5b7778cfff7464fed551898c3bb3d924b3e75";
const currentHtml = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const currentCss = readFileSync(new URL("../v2.css", import.meta.url), "utf8");
const currentSource = readFileSync(new URL("../v2.js", import.meta.url), "utf8");
const baselineHtml = execFileSync("git", ["show", `${baselineCommit}:index.html`], { encoding: "utf8" });
const baselineCss = execFileSync("git", ["show", `${baselineCommit}:v2.css`], { encoding: "utf8" });

function section(html, id) {
  const match = html.match(new RegExp(`<section class="[^"]+" id="${id}"[\\s\\S]*?<\\/section>`));
  assert.ok(match, `section #${id} must exist`);
  return match[0];
}

function cssRule(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{[^}]*\\}`, "s"));
  assert.ok(match, `CSS rule ${selector} must exist`);
  return match[0];
}

assert.equal((currentHtml.match(/<section class="panel/g) || []).length, 6, "site must keep exactly six panels");
for (const id of ["top", "work", "brands", "contact"]) {
  assert.equal(section(currentHtml, id), section(baselineHtml, id), `locked section #${id} must match 83d5b77`);
}
for (const selector of [".hero", ".about", ".artists", ".work", ".brands", ".contact"]) {
  assert.equal(cssRule(currentCss, selector), cssRule(baselineCss, selector), `${selector} desktop height rule must match baseline`);
}

assert.match(currentHtml, /id="about"[^>]+data-growth-connection="start"/, "about must mark the connection start");
assert.match(currentHtml, /id="artists"[^>]+data-growth-connection="continue"/, "artists must mark the connection continuation");
assert.match(currentSource, /const growthConnection\s*=\s*\{/, "plant source must define growthConnection anchors");
assert.match(currentSource, /desktop:\s*\{[\s\S]*sproutExit:[\s\S]*branchEntry:/, "desktop join anchors must exist");
assert.match(currentSource, /mobile:\s*\{[\s\S]*sproutExit:[\s\S]*branchEntry:/, "mobile join anchors must exist");
assert.match(currentSource, /leftExtension/, "artists vine must include the left extension");

console.log("about/artists scope contract passed");
