# Connected About–Artists Plant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Connect the section 02 sprout to a larger section 03 vine without changing the approved `83d5b77` page geometry.

**Architecture:** Preserve the existing page and Three.js pipeline, but add a narrowly scoped 02/03 connection contract and plant geometry/anchor adjustments in `v2.js`. Keep all layout values in `v2.css` unchanged except plant-only selectors, and guard the baseline with source-level regression tests plus desktop/mobile browser geometry checks.

**Tech Stack:** Static HTML/CSS, Three.js 0.170, esbuild, Node test scripts, agent-browser visual QA.

## Global Constraints

- Baseline commit is `83d5b7778cfff7464fed551898c3bb3d924b3e75`.
- Only sections 02 (`#about`) and 03 (`#artists`) plant rendering may change.
- Section 01, sections 04–06, header, footer, typography, document flow, and all six desktop/mobile panel heights remain unchanged.
- New CSS must be scoped to the section 02/03 plant layer.
- Final delivery requires desktop/mobile screenshots, one correction pass, tests, deployed URL, and commit SHA.

---

### Task 1: Baseline Geometry Regression Contract

**Files:**
- Create: `tests/about-artists-scope.test.mjs`
- Read: `index.html`
- Read: `v2.css`

**Interfaces:**
- Consumes: baseline HTML/CSS at commit `83d5b77`.
- Produces: a Node regression test that rejects changes to locked sections and panel heights.

- [ ] **Step 1: Write the failing scope test**

Create a test that uses `git show 83d5b77:index.html` and `git show 83d5b77:v2.css`, extracts the hero/work/brands/contact blocks and every `min-height` declaration for `.hero`, `.about`, `.artists`, `.work`, `.brands`, and `.contact`, then asserts current locked blocks match baseline. It must also assert the current document contains exactly six `<section class="panel` entries.

- [ ] **Step 2: Run the test and verify the new 02/03 connection contract is absent**

Run: `node tests/about-artists-scope.test.mjs`

Expected: FAIL because the new connected plant marker or configuration does not exist yet; locked baseline assertions pass.

- [ ] **Step 3: Add the minimal connected-layer marker to section 02/03 only**

Add `data-growth-connection="start"` to `#about` and `data-growth-connection="continue"` to `#artists`. Do not alter any other HTML.

- [ ] **Step 4: Run the test**

Run: `node tests/about-artists-scope.test.mjs`

Expected: PASS with `about/artists scope contract passed`.

- [ ] **Step 5: Commit**

```bash
git add index.html tests/about-artists-scope.test.mjs
git commit -m "test: lock about artists layout scope"
```

### Task 2: Continuous Plant Geometry and Anchors

**Files:**
- Modify: `v2.js`
- Modify: `v2.css` only if a plant-only selector is required
- Modify: `tests/about-artists-scope.test.mjs`
- Generate: `app.bundle.js`

**Interfaces:**
- Consumes: existing `initPlant()`, `.scene-sprout`, `.scene-branch`, and Three.js scene objects.
- Produces: shared `growthConnection` anchor constants for desktop/mobile and a larger branch group with a left-extending limb.

- [ ] **Step 1: Extend the test with plant-specific failures**

Assert `v2.js` contains a named `growthConnection` configuration with desktop/mobile `sproutExit` and `branchEntry` anchors, a `leftExtension` branch definition, and a shared connection identifier used by both scene render paths. Assert no non-plant selector changed from baseline.

- [ ] **Step 2: Run the focused test**

Run: `node tests/about-artists-scope.test.mjs`

Expected: FAIL on the missing `growthConnection` configuration.

- [ ] **Step 3: Implement the minimal continuous geometry**

In `v2.js`, define desktop/mobile page-relative anchors, adjust only the sprout and branch scene transforms to meet at the section boundary, increase the branch group scale, and add a curved metallic branch extending left. Reuse the existing metallic material and lighting. Preserve all other plant scenes.

- [ ] **Step 4: Build and run all tests**

Run: `npm run build:three && for test_file in tests/*.test.mjs; do node "$test_file"; done`

Expected: build succeeds and every test prints its pass message.

- [ ] **Step 5: Commit**

```bash
git add v2.js v2.css app.bundle.js tests/about-artists-scope.test.mjs
git commit -m "feat: connect about sprout to artists vine"
```

### Task 3: Desktop and Mobile Visual QA

**Files:**
- Create: `qa/connected-about-artists-desktop-pass1.png`
- Create: `qa/connected-about-artists-mobile-pass1.png`
- Create: `qa/connected-about-artists-control-sheet.md`
- Modify: `v2.js` or plant-only `v2.css` during correction
- Generate: `app.bundle.js` after correction

**Interfaces:**
- Consumes: local built site and scope regression test.
- Produces: visual evidence and a planned-vs-implemented control sheet.

- [ ] **Step 1: Start the local site and capture desktop/mobile screenshots**

Use the repository startup command and agent-browser at 1440px desktop and 390px mobile. Capture full pages and focused screenshots around the 02→03 boundary.

- [ ] **Step 2: Compare geometry against the baseline**

In browser evaluation, record `getBoundingClientRect().height` for all six sections on both viewport sizes and compare with a local server running commit `83d5b77`. Expected: exact equality for every section.

- [ ] **Step 3: Review and record pass/fail**

The control sheet must cover: invisible seed image bounds, continuous boundary join, larger branch mass, visible left extension, card/branch layering, readable faces/names, desktop geometry, and mobile geometry.

- [ ] **Step 4: Perform one correction pass**

Change only plant anchor, scale, rotation, or depth/layer values based on screenshot evidence. Rebuild and capture final desktop/mobile screenshots.

- [ ] **Step 5: Re-run tests and commit QA correction**

Run: `npm run build:three && for test_file in tests/*.test.mjs; do node "$test_file"; done`

Expected: all tests pass.

```bash
git add v2.js v2.css app.bundle.js qa/connected-about-artists-*.png qa/connected-about-artists-control-sheet.md
git commit -m "fix: refine connected plant composition"
```

### Task 4: Deploy and Verify Public Preview

**Files:**
- Modify: `index.html` only for asset cache-busting if required

**Interfaces:**
- Consumes: verified main branch and GitHub Pages repository.
- Produces: cache-busted public preview URL and final commit SHA.

- [ ] **Step 1: Run final verification**

Run: `git diff 83d5b77 -- index.html v2.css | git apply --check --reverse` only as a sanity check if applicable, followed by all tests and a production build. Inspect the actual diff and confirm every non-plant change is expected.

- [ ] **Step 2: Push the verified commits**

Run: `git push origin main`

Expected: push succeeds without force.

- [ ] **Step 3: Verify GitHub Pages**

Open `https://rosielq-creator.github.io/finally/?v=<commit>` with agent-browser and confirm the page title, six section heights, and 02→03 connection match local evidence.

- [ ] **Step 4: Deliver**

Report the cache-busted preview URL, commit SHA, tests/build result, desktop/mobile QA evidence, planned-vs-implemented summary, and any remaining visual delta.
