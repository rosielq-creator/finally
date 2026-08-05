# Closed Seed 3D Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic ellipsoid/slit seed with a closed six-lobed metallic-silver Three.js model matching the approved reference.

**Architecture:** Put parametric seed geometry in a focused ES module and consume it from the existing `v2.js` scene factory. Preserve all scene wiring and page content; verify shape invariants in Node and fidelity through desktop/mobile screenshots.

**Tech Stack:** JavaScript ES modules, Three.js 0.170.0, Node assertions, esbuild, Playwright/browser screenshot QA.

## Global Constraints

- Modify only the closed-seed model and its dedicated tests/build artifact.
- Preserve current seed location, float/parallax behavior, and responsive footprint.
- Do not change copy, layout, other plants, media, navigation, animation timing, or section positioning.
- Use six longitudinal lobes, closed tapered ends, and polished metallic silver.

---

### Task 1: Parametric closed-seed geometry

**Files:**
- Create: `seed-geometry.mjs`
- Create: `tests/closed-seed.test.mjs`

**Interfaces:**
- Produces: `createClosedSeedGeometry({ length, radius, lobes, axialSegments, radialSegments }) -> THREE.BufferGeometry`

- [ ] **Step 1: Write the failing test**

Create `tests/closed-seed.test.mjs` that imports `createClosedSeedGeometry`, verifies six lobes, indexed triangles, finite positions/normals, a long-axis aspect ratio above 2, and near-zero tip radii.

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/closed-seed.test.mjs`
Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `seed-geometry.mjs`.

- [ ] **Step 3: Write minimal implementation**

Generate rings along the X axis. Use `sin(pi * t) ^ 0.58` for tapered axial radius and `1 + lobeDepth * cos(6 * theta)` for six inflated longitudinal lobes; cap both ends with single vertices, index all quads/caps, and compute smooth normals.

- [ ] **Step 4: Run test to verify it passes**

Run: `node tests/closed-seed.test.mjs`
Expected: `closed seed geometry contract passed`.

### Task 2: Integrate dedicated silver model

**Files:**
- Modify: `v2.js:1-2,151-161,233-237,273`
- Modify: `tests/plant-restore.test.mjs`
- Regenerate: `app.bundle.js`

**Interfaces:**
- Consumes: `createClosedSeedGeometry()` from Task 1.
- Preserves: `createWorld(materials)` return shape and `sceneFor("seed", ...)` behavior.

- [ ] **Step 1: Write the failing integration assertions**

Assert `v2.js` imports and calls `createClosedSeedGeometry`, defines a `seedSilver` physical material with `metalness:1` and low roughness, and no longer creates the sphere/slit pair.

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/plant-restore.test.mjs`
Expected: FAIL because the new seed geometry/material integration is absent.

- [ ] **Step 3: Write minimal integration**

Import the helper, create one mesh using `seedSilver`, rotate it to the approved diagonal reference angle, keep the existing seed group/scene scale, and dispose the new material on page hide.

- [ ] **Step 4: Build and run all contract tests**

Run: `node tests/closed-seed.test.mjs && node tests/plant-restore.test.mjs && npm run build:three`
Expected: two passing contract messages and esbuild exit 0.

### Task 3: Visual QA and correction pass

**Files:**
- Modify if required by comparison: `seed-geometry.mjs`, `v2.js`
- Create evidence: `/tmp/finally-seed-desktop-before.png`, `/tmp/finally-seed-mobile-before.png`, `/tmp/finally-seed-desktop-final.png`, `/tmp/finally-seed-mobile-final.png`

- [ ] **Step 1: Serve and capture desktop/mobile before-correction screenshots**

Run the local site, capture the seed viewport at 1440x1000 and 390x844, and inspect silhouette, six-lobe readability, silver response, position, and clipping.

- [ ] **Step 2: Perform one evidence-driven correction pass**

Adjust only seed geometry/material/rotation numeric parameters based on observed mismatch.

- [ ] **Step 3: Capture final screenshots and verify scope**

Capture both viewports again, run `git diff --check`, all contract tests, and `npm run build`. Confirm the diff contains no unrelated source changes.

- [ ] **Step 4: Commit and deploy**

Commit only verified seed-related files and push the approved branch to the existing GitHub Pages repository. Confirm the deployed URL serves the new bundle before reporting completion.
