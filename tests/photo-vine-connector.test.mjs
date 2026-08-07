import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../v2.css', import.meta.url), 'utf8');

assert.match(
  html,
  /<div class="cross-panel-plants"[^>]*>[\s\S]*?<img class="cross-panel-plant cross-panel-plant-2-3" src="assets\/growth\/glass-metal-plant-v2-transparent\.png"/,
  'the dedicated overlay must own the single transparent plant across panels 2–3'
);

assert.match(
  css,
  /\.cross-panel-plants\s*\{[\s\S]*?position:\s*absolute;[\s\S]*?z-index:\s*\d+;[\s\S]*?pointer-events:\s*none;/,
  'the unified plant must be a scoped non-interactive overlay'
);
assert.match(
  css,
  /\.cross-panel-plant-2-3\s*\{[^}]*right:\s*4%;[^}]*height:\s*1400px;/s,
  'panels 2–3 plant must retain the approved desktop anchor and scale'
);

assert.doesNotMatch(html, /scene-vine-connector/, 'the artificial connector element must not remain');
assert.doesNotMatch(css, /\.scene-vine-connector\s*\{/, 'connector-specific CSS must be removed');

console.log('unified photo plant contract passed');
