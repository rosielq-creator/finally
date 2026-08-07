# Plant Placement Correction Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct plant placement across panels 02–06 without changing content or source-image quality.

**Architecture:** Retain the existing two shared image layers and alter only their CSS geometry. Contract tests assert the approved offset and 50% horizontal footprint before browser visual QA.

**Tech Stack:** Static HTML/CSS, Node.js assertion tests, Next.js build, browser screenshot QA.

## Global Constraints

- Panel 01 and all non-plant content remain unchanged.
- Panels 02–03 retain their current source and size.
- Panels 04–06 retain their source and full vertical sequence while using 50% of the previous width.
- Desktop and mobile preserve the supplied reference composition.

---

### Task 1: Lock corrected geometry with tests

- [x] Add assertions for the panels 02–03 right offset and panels 04–06 half-width geometry.
- [x] Run the tests and confirm they fail against the previous placement.

### Task 2: Apply desktop and mobile placement

- [x] Move `.scene-plant-unified` right without changing width or height.
- [x] Set `.scene-plant-panels-4-6` to 50vw while retaining the full vertical sequence.
- [x] Apply equivalent 50%-width mobile background sizing and offsets.
- [ ] Run all tests and the production build.

### Task 3: Visual QA, correction, and deployment

- [ ] Capture desktop and mobile full-page screenshots.
- [ ] Compare panels 02–06 to the approved reference and perform one correction pass.
- [ ] Re-run tests/build, commit, deploy to `rosielq-creator/finally`, and stop temporary processes.
