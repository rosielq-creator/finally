# Panels 4–6 Glass Plant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recompose homepage panels 04–06 around one continuous user-supplied glass plant while preserving all content, interactions, panel heights, panels 01–03, and the footer.

**Architecture:** Mount one decorative image in panel 04 and let it span the combined desktop height of panels 04–06. Remove the three legacy WebGL scene slots from those panels, then rebalance only panel-local content with scoped CSS so the plant becomes the central visual spine without blocking controls.

**Tech Stack:** Static HTML, CSS, Node static-contract tests, existing browser screenshot workflow.

## Global Constraints

- Modify only panels 04–06 and their scoped styles.
- Preserve copy, video sources, links, form fields/behavior, typography, and existing panel min-heights.
- Keep panels 01–03 and footer unchanged from commit `29f6f4d`.
- Use one continuous static image; decorative, empty alt text, no focus behavior.
- Desktop approval first; do not remove mobile content.

---

### Task 1: Cross-panel contract

**Files:**
- Create: `tests/panels-4-6-continuous-plant.test.mjs`
- Modify: `tests/plant-restore.test.mjs`

- [ ] Add assertions for one shared image, no legacy scene slots in panels 04–06, unchanged panel heights, retained content, and untouched panels 01–03/footer.
- [ ] Run the new test and verify it fails because the shared image is absent.

### Task 2: Continuous plant and layout

**Files:**
- Create: `assets/growth/plant-panels-4-6-glass.png`
- Modify: `index.html`
- Modify: `v2.css`

- [ ] Add the supplied artwork once inside panel 04 with decorative semantics.
- [ ] Remove the three legacy WebGL slots from panels 04–06.
- [ ] Rebalance work cards, brand/service columns, and contact content around the central plant using section-scoped desktop rules.
- [ ] Run all static tests and fix regressions.

### Task 3: Desktop visual QA

**Files:**
- Create: `qa/panels-4-6-glass-plant-desktop-pass1.png`
- Create: `qa/panels-4-6-glass-plant-desktop-final.png`
- Create: `qa/panels-4-6-glass-plant-control.md`

- [ ] Run the site locally and capture panels 04–06 at desktop width.
- [ ] Compare plant continuity, section-boundary alignment, readability, controls, and untouched upstream layout.
- [ ] Complete one correction pass and capture final evidence.
- [ ] Run the full test/build verification, commit, push, and report the cache-busted preview URL.
