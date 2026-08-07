# Plant Uniform Scale Control Sheet

- Planned element: Panel 01 and panels 02–03 remain unchanged.
  - Responsible file: `index.html`, `v2.css`
  - Evidence: `qa/plant-uniform-scale-desktop-final.png`, `qa/plant-uniform-scale-mobile-final.png`, 7 contract tests
  - Status: matched
  - Adjustment: none
- Planned element: Panels 04–06 plant scales uniformly to 50% around the reference center.
  - Responsible file: `v2.css`, `tests/panels-4-6-continuous-plant.test.mjs`
  - Evidence: `qa/plant-uniform-scale-desktop-final.png`, `qa/plant-uniform-scale-mobile-final.png`
  - Status: matched after correction
  - Adjustment: replaced horizontal-only sizing with `scale(.5)` and restored the mobile intrinsic-ratio layout.
- Planned element: Original transparent high-resolution source remains in use.
  - Responsible file: `index.html`, `assets/growth/plant-panels-4-6-glass-transparent.png`
  - Evidence: source assertion in `tests/panels-4-6-continuous-plant.test.mjs`
  - Status: matched
  - Adjustment: none

Visual QA verdict: pass. Risk: low.
