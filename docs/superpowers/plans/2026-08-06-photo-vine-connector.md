# Photo Vine Connector Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Connect the supplied panel-3 vine photograph to the panel-2 plant endpoint without changing layout or panel heights.

**Architecture:** Add one decorative photo element owned by panel 3 and position it across the panel boundary. A source-contract test locks the element, asset, stacking, and cross-boundary geometry.

**Tech Stack:** Static HTML, CSS, Node.js test runner, agent-browser screenshot QA.

## Global Constraints

- Only the panel-2/panel-3 plant layer may change.
- Use supplied photographic assets only.
- Preserve panel heights, copy, cards, and all other screens.

---

### Task 1: Cross-panel photo connector

**Files:**
- Modify: `index.html`
- Modify: `v2.css`
- Create: `tests/photo-vine-connector.test.mjs`

**Interfaces:**
- Consumes: `assets/growth/branches-alpha.png`
- Produces: `.scene-vine-connector` decorative image and its cross-boundary CSS.

- [ ] **Step 1: Write the failing test**

Assert that panel 3 contains `.scene-vine-connector`, that it uses `branches-alpha.png`, and that CSS positions it above panel 3 with a negative top value and the correct z-index.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/photo-vine-connector.test.mjs`
Expected: FAIL because `.scene-vine-connector` does not exist.

- [ ] **Step 3: Write minimal implementation**

Add the decorative image to panel 3 and style it to cross the boundary behind the artist cards.

- [ ] **Step 4: Run automated tests**

Run: `node --test tests/*.test.mjs`
Expected: all tests PASS.

- [ ] **Step 5: Capture desktop boundary screenshot**

Run the site at 1440 px width and capture the panel-2/panel-3 boundary. Adjust only connector position, rotation, and scale until the plant path is uninterrupted.

- [ ] **Step 6: Commit and deploy**

Commit only the connector files, push `main`, and verify the GitHub Pages URL returns HTTP 200.
