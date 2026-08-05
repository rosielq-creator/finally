# Hero Typography Reference Match Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Match the hero title and white statement typography and placement to the supplied reference without changing the seed or any other page content.

**Architecture:** Keep the existing HTML and static seed asset. Add narrowly scoped CSS declarations to the hero title and statement, with one mobile override, and extend the existing static-hero contract test.

**Tech Stack:** Static HTML, CSS, Node.js assertion tests, Next.js production build, agent-browser screenshot QA.

## Global Constraints

- Do not change `.hero-seed`, its asset, or its position.
- Do not change any section outside the two hero text blocks.
- Keep the statement copy and its explicit two-line break unchanged.
- Complete desktop and mobile screenshot QA plus one correction pass.

---

### Task 1: Lock the hero typography contract

**Files:**
- Modify: `tests/static-hero.test.mjs`
- Modify: `v2.css`

**Interfaces:**
- Consumes: existing `.hero h1`, `.hero h1 strong`, and `.hero-statement` selectors.
- Produces: regression assertions for the dedicated font stack, statement size, and title positioning.

- [ ] **Step 1: Write the failing test**

Add assertions requiring the title and statement to use `Arial, Helvetica, sans-serif`, requiring desktop statement `font-size: 16px`, and requiring reference-aligned title placement.

- [ ] **Step 2: Run test to verify it fails**

Run: `node tests/static-hero.test.mjs`
Expected: FAIL because the typography-specific CSS is absent.

- [ ] **Step 3: Write minimal implementation**

Update only the hero title/copy/statement declarations in `v2.css`. Use the dedicated grotesk font stack, match title scale/overlap, and set the statement to `16px`, `1.22` line height, and medium weight. Add the mobile values inside the existing media query.

- [ ] **Step 4: Run test to verify it passes**

Run: `node tests/static-hero.test.mjs`
Expected: `static hero reference contract passed`.

### Task 2: Visual QA and correction

**Files:**
- Modify if required: `v2.css`
- Create: `qa/hero-type-desktop-pass1.png`
- Create: `qa/hero-type-mobile-pass1.png`
- Create: `qa/hero-type-desktop-pass2.png`
- Create: `qa/hero-type-mobile-pass2.png`

**Interfaces:**
- Consumes: the Task 1 CSS and supplied reference image.
- Produces: desktop/mobile visual evidence and corrected final CSS.

- [ ] **Step 1: Build and serve locally**

Run: `npm run build && npm run dev`
Expected: successful build and local page available.

- [ ] **Step 2: Capture pass 1**

Capture the hero at 1440×900 and 390×844. Compare title cap-height/overlap, statement width/scale, and position relative to the seed.

- [ ] **Step 3: Apply one correction pass**

Adjust only title and statement CSS values supported by the screenshot comparison.

- [ ] **Step 4: Capture pass 2 and verify**

Capture the same viewports and re-run `node tests/static-hero.test.mjs` plus `npm run build`.

- [ ] **Step 5: Commit and deploy**

Commit the scoped files, push the current branch, wait for GitHub Pages, and verify the live stylesheet and HTTP 200 response.
