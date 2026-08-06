# Unified Cross-Panel Plant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the separate section-02 plant, section-03 vine, and artificial connector with one photographic transparent plant image that naturally spans both sections.

**Architecture:** A single `scene-plant-unified` image is mounted in the existing section-02/03 scene layer and positioned across the shared boundary. The original supplied plant assets are used as visual references when creating the unified asset; all connector markup and connector-specific CSS are deleted. Regression tests lock the single-image contract and the unchanged page geometry.

**Tech Stack:** Static HTML/CSS, PNG with alpha, Node.js contract tests, agent-browser screenshot QA, GitHub Pages.

## Global Constraints

- Baseline repository is `website-finally`; locked visual baseline is `83d5b77`.
- Modify only the plant layer spanning sections 02 and 03.
- Preserve sections 01, 04, 05, 06 and all six section heights.
- Desktop generation, integration, QA, and deployment are in scope; mobile adaptation is deferred.
- The final composition must use exactly one unified plant image and no connector element.

---

### Task 1: Create the unified photographic plant asset

**Files:**
- Consume: `assets/growth/sprout-alpha.png`
- Consume: `assets/growth/branches-alpha.png`
- Create: `assets/growth/plant-panels-2-3-unified.png`

**Interfaces:**
- Consumes: the approved supplied seedling and vine appearance.
- Produces: a tall RGBA PNG containing one continuous plant with transparent surroundings.

- [ ] **Step 1: Inspect both source assets at original resolution**

Run: `file assets/growth/sprout-alpha.png assets/growth/branches-alpha.png`

Expected: both inputs are readable PNG images.

- [ ] **Step 2: Generate the unified asset**

Use both source images as references. Preserve their photographic silver-white material and characteristic shapes; regenerate only the middle growth structure so the seedling and lower vine form one continuous plant. Output a tall transparent PNG with no background rectangle, no detached connector, no text, and no people.

- [ ] **Step 3: Inspect the generated asset**

Run: `file assets/growth/plant-panels-2-3-unified.png`

Expected: a readable PNG with alpha-capable RGBA color.

### Task 2: Replace the three-piece DOM/CSS composition

**Files:**
- Modify: `tests/photo-plant-source.test.mjs`
- Modify: `tests/photo-vine-connector.test.mjs`
- Modify: `tests/plant-restore.test.mjs`
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `public/site/index.html`
- Modify: `public/site/styles.css`
- Create: `public/site/assets/growth/plant-panels-2-3-unified.png`

**Interfaces:**
- Consumes: `assets/growth/plant-panels-2-3-unified.png`.
- Produces: `.scene-plant-unified`, the sole section-02/03 plant image.

- [ ] **Step 1: Write the failing single-image contract**

Assert that HTML contains exactly one `scene-plant-unified`, references `assets/growth/plant-panels-2-3-unified.png`, and contains none of `scene-sprout-photo`, `scene-branch-photo`, or `scene-vine-connector`. Assert that CSS defines `.scene-plant-unified` and no connector-specific rule.

- [ ] **Step 2: Run the focused tests and verify failure**

Run: `node tests/photo-plant-source.test.mjs && node tests/photo-vine-connector.test.mjs && node tests/plant-restore.test.mjs`

Expected: FAIL because the current DOM still uses three plant image elements.

- [ ] **Step 3: Implement the minimal unified layer**

Replace the three current plant `<img>` elements with:

```html
<img class="scene-photo scene-plant-unified" src="assets/growth/plant-panels-2-3-unified.png" alt="" aria-hidden="true">
```

Define only scoped desktop positioning:

```css
.scene-plant-unified {
  position: absolute;
  right: 0;
  top: 0;
  width: min(72vw, 1040px);
  height: auto;
  z-index: 4;
  pointer-events: none;
}
```

Tune `top`, `right`, and `width` from the screenshot pass without changing panel height or document flow. Remove legacy photo-connector selectors and copy the generated asset into `public/site/assets/growth/`.

- [ ] **Step 4: Synchronize the static deployment copy**

Run: `./scripts/sync-site.sh`

Expected: root and `public/site` HTML/CSS/assets match.

- [ ] **Step 5: Run all tests**

Run: `npm test`

Expected: all contract tests PASS.

### Task 3: Desktop visual QA, correction, and deployment

**Files:**
- Create: `qa/panels-2-3-unified-desktop-pass1.png`
- Create: `qa/panels-2-3-unified-desktop-final.png`
- Create: `qa/panels-2-3-unified-control.md`

**Interfaces:**
- Consumes: the completed local unified composition.
- Produces: visual evidence, a correction pass, a commit SHA, and a cache-busted public URL.

- [ ] **Step 1: Run locally and capture desktop pass 1**

Open the site at 1440px desktop width and capture the full section-02/03 composition and their boundary.

- [ ] **Step 2: Compare against the approved contract**

Verify one continuous plant, natural growth through the boundary, preserved photo appearance, leftward vine extension, card/leaf layering, no image rectangle, and unchanged locked panels/heights.

- [ ] **Step 3: Perform one correction pass**

Adjust only `.scene-plant-unified` placement/scale and, if essential, regenerate the unified asset. Do not change global layout.

- [ ] **Step 4: Capture final desktop evidence and complete the control sheet**

Record planned element, responsible file, evidence path, status, adjustment reason, and remaining correction.

- [ ] **Step 5: Verify, commit, and push**

Run: `npm test && git diff --check && git status --short`

Expected: tests pass, no whitespace errors, and only scoped intended changes are present. Commit and push `main`, then verify GitHub Pages and provide `https://rosielq-creator.github.io/finally/?v=<short-sha>`.
