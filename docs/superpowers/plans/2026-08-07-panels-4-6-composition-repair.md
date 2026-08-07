# Panels 4–6 Composition Repair Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the oversized deployed plant composition in sections 4–6 with desktop and mobile compositions that match the approved editorial scale while preserving glass detail.

**Architecture:** Produce two purpose-built continuous raster compositions, one for desktop and one for mobile, then select them through the existing responsive section 4–6 image layer. Lock the asset names and prohibited rendering rules in a regression test, and validate the result with full-page screenshots before deployment.

**Tech Stack:** Static HTML, CSS media queries, Node.js test runner, esbuild, Next.js static build, GitHub Pages.

## Global Constraints

- Do not use `assets/growth/plant-panels-4-6-glass-transparent.png`.
- Do not use automatic background removal, destructive alpha extraction, non-proportional stretching, or `object-fit: fill`.
- Keep sections 1–3, typography, cards, copy, form, and interactions unchanged.
- Desktop flower target is 55–60% of the current deployed visual size, positioned in the right half.
- Mobile must use its own composition rather than inheriting desktop crop geometry.
- Complete desktop and mobile screenshot QA and at least one correction pass before deployment.

---

### Task 1: Produce Purpose-Built Continuous Assets

**Files:**
- Create: `assets/growth/plant-panels-4-6-composed-desktop.png`
- Create: `assets/growth/plant-panels-4-6-composed-mobile.png`
- Reference: `assets/growth/plant-panels-4-6-glass.png`

**Interfaces:**
- Consumes: the intact plant source and the frozen composition contract.
- Produces: two lossless PNG files whose internal background transitions align with sections 4→5 and 5→6.

- [ ] **Step 1: Send the asset brief to Image Agent**

Brief must specify the two exact output paths, desktop and mobile canvas ratios, 55–60% desktop flower scale, right-side leaf restraint, lower-right bud, no automatic removal, no damaged transparent source, no new flower morphology, and no JPEG compression.

- [ ] **Step 2: Validate asset dimensions and file integrity**

Run:

```bash
file assets/growth/plant-panels-4-6-composed-desktop.png assets/growth/plant-panels-4-6-composed-mobile.png
identify assets/growth/plant-panels-4-6-composed-desktop.png assets/growth/plant-panels-4-6-composed-mobile.png
```

Expected: both files report PNG image data, desktop is at least 1600 px wide, mobile is at least 750 px wide, and neither file is corrupt.

- [ ] **Step 3: Perform asset-only visual QA**

Reject if petals, leaves, glass rims, stem joins, or translucent regions are erased or smeared; reject if the flower remains visually dominant over the section 4 content zone.

### Task 2: Lock the Responsive Asset Contract with a Failing Test

**Files:**
- Modify: `tests/panels-4-6-continuous-plant.test.mjs`

**Interfaces:**
- Consumes: the asset paths from Task 1.
- Produces: regression assertions for desktop/mobile source selection and proportional rendering.

- [ ] **Step 1: Replace the existing source assertion with desktop/mobile assertions**

Add assertions equivalent to:

```js
assert.match(html, /plant-panels-4-6-composed-desktop\.png/);
assert.match(html, /plant-panels-4-6-composed-mobile\.png/);
assert.doesNotMatch(html, /plant-panels-4-6-glass-transparent\.png/);
assert.doesNotMatch(css, /\.scene-plant-panels-4-6[\s\S]*?object-fit:\s*fill/);
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run:

```bash
node --test tests/panels-4-6-continuous-plant.test.mjs
```

Expected: FAIL because `index.html` does not yet reference both composed assets.

### Task 3: Integrate Desktop and Mobile Compositions

**Files:**
- Modify: `index.html`
- Modify: `v2.css`
- Test: `tests/panels-4-6-continuous-plant.test.mjs`

**Interfaces:**
- Consumes: both composed PNGs and the test contract.
- Produces: one responsive `<picture>` plant layer spanning sections 4–6.

- [ ] **Step 1: Replace the image with a responsive picture source**

Use this structure inside section 4:

```html
<picture class="scene-photo scene-plant-panels-4-6" aria-hidden="true">
  <source media="(max-width: 680px)" srcset="assets/growth/plant-panels-4-6-composed-mobile.png">
  <img src="assets/growth/plant-panels-4-6-composed-desktop.png" alt="">
</picture>
```

- [ ] **Step 2: Make the picture layer proportional and boundary-aligned**

Set the wrapper to absolute positioning across the combined section height and use:

```css
.scene-plant-panels-4-6 {
  position: absolute;
  inset: 0 auto auto 50%;
  width: 100vw;
  height: 2730px;
  transform: translateX(-50%);
  pointer-events: none;
}
.scene-plant-panels-4-6 img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
```

Under `@media (max-width: 680px)`, retain the section stack height but use the mobile asset at `left: 50%` and `width: 100vw`; do not add scale transforms.

- [ ] **Step 3: Update the stylesheet cache key**

Change the `v2.css` query identifier in `index.html` to `v=20260807-composed-plant-repair`.

- [ ] **Step 4: Run the focused test and verify it passes**

Run:

```bash
node --test tests/panels-4-6-continuous-plant.test.mjs
```

Expected: 1 test passed, 0 failed.

- [ ] **Step 5: Commit the asset and integration change**

```bash
git add assets/growth/plant-panels-4-6-composed-desktop.png assets/growth/plant-panels-4-6-composed-mobile.png index.html v2.css tests/panels-4-6-continuous-plant.test.mjs
git commit -m "fix: restore editorial scale across panels four through six"
```

### Task 4: Desktop and Mobile Visual QA

**Files:**
- Create: `qa/2026-08-07-composed-plant/desktop-pass-1.png`
- Create: `qa/2026-08-07-composed-plant/mobile-pass-1.png`
- Create: `qa/2026-08-07-composed-plant/desktop-final.png`
- Create: `qa/2026-08-07-composed-plant/mobile-final.png`
- Create: `qa/2026-08-07-composed-plant/control-sheet.md`
- Modify if needed: `v2.css`

**Interfaces:**
- Consumes: the integrated responsive composition.
- Produces: screenshot evidence and an explicit planned-versus-implemented verdict.

- [ ] **Step 1: Start the local site and capture pass-one screenshots**

Run `npm run dev`, capture a 1440 px desktop full page and a 390 px mobile full page, then save them at the pass-one paths above.

- [ ] **Step 2: Record the control-sheet verdict**

The control sheet must list flower scale/position, work-card clearance, section 5 negative space, leaf restraint, section 6 bud/form clearance, both joins, glass detail, and mobile overflow as `matched`, `adjusted`, or `missing`.

- [ ] **Step 3: Complete one correction pass**

Adjust only section 4–6 image positioning or request a corrected asset. Do not alter content layout to accommodate a bad asset.

- [ ] **Step 4: Capture final desktop/mobile evidence**

Reject the implementation if the flower occupies most of section 4, if leaves dominate section 5, if the bud overlaps the form, or if any glass detail is damaged.

### Task 5: Verify, Push, Deploy, and Confirm Live Output

**Files:**
- Verify all scoped source and QA files.

**Interfaces:**
- Consumes: the final accepted implementation.
- Produces: a deployed GitHub Pages URL pinned to the commit SHA.

- [ ] **Step 1: Run all tests and production build**

```bash
node --test tests/*.test.mjs
npm run build
git diff --check
```

Expected: 7 tests pass, production build exits 0, and `git diff --check` prints no errors.

- [ ] **Step 2: Commit the correction and QA evidence**

```bash
git add v2.css qa/2026-08-07-composed-plant
git commit -m "fix: refine panels four through six composition"
```

Skip this commit only if Task 4 produced no file changes beyond already committed assets.

- [ ] **Step 3: Push main and monitor GitHub Pages**

```bash
git push origin main
```

Wait for the Pages workflow for the pushed SHA to report `completed:success`.

- [ ] **Step 4: Verify the live DOM and stylesheet**

Open `https://rosielq-creator.github.io/finally/?v=<short-sha>` and confirm the HTML references both composed asset names and the live stylesheet contains no `object-fit: fill` rule for the plant layer.

- [ ] **Step 5: Report the deployed URL, commit SHA, test/build results, QA evidence, and any remaining gap**

Do not call the work complete if the live screenshot differs materially from the final local screenshot.
