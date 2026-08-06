import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../v2.css', import.meta.url), 'utf8');

assert.match(
  html,
  /<section class="panel panel-dark artists"[\s\S]*?<img class="scene-photo scene-vine-connector" src="assets\/growth\/branches-alpha\.png"/,
  'panel 3 must own a photographic vine connector'
);

assert.match(
  css,
  /\.scene-vine-connector\s*\{[\s\S]*?top:\s*-\d+px;[\s\S]*?right:\s*0;[\s\S]*?z-index:\s*6;[\s\S]*?clip-path:\s*inset\(35% 35% 0 50%\);[\s\S]*?transform:\s*none;/,
  'connector must crop the central photographic stem so both ends overlap the source plants'
);

assert.match(
  css,
  /\.panel\.artists\s*\{[\s\S]*?overflow:\s*visible;/,
  'panel 3 must reveal the connector across the panel boundary'
);

console.log('photo vine connector contract passed');
