import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../v2.css', import.meta.url), 'utf8');

assert.match(
  html,
  /<section class="panel panel-dark artists"[\s\S]*?<img class="scene-photo scene-plant-unified" src="assets\/growth\/two-screen-continuous-glass-plant-v2\.png"/,
  'panel 3 must own the single unified cross-panel plant so it can extend upward across the boundary'
);

assert.match(
  css,
  /\.scene-plant-unified\s*\{[\s\S]*?position:\s*absolute;[\s\S]*?z-index:\s*\d+;[\s\S]*?pointer-events:\s*none;/,
  'the unified plant must be a scoped non-interactive overlay'
);
assert.match(
  css,
  /\.scene-plant-unified\s*\{[^}]*left:\s*62%;[^}]*width:\s*100vw;[^}]*height:\s*1520px;/s,
  'panels 2–3 plant must move right while retaining its approved size'
);

assert.doesNotMatch(html, /scene-vine-connector/, 'the artificial connector element must not remain');
assert.doesNotMatch(css, /\.scene-vine-connector\s*\{/, 'connector-specific CSS must be removed');

console.log('unified photo plant contract passed');
