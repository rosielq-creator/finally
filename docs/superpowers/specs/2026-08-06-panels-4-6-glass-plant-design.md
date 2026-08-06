# Panels 4–6 Continuous Glass Plant Design

## Scope

- Modify only homepage panels 04 (Work), 05 (Brands & Services), and 06 (Contact).
- Preserve all existing copy, video sources, links, form fields, form behavior, typography system, and panel heights.
- Lock panels 01–03 and the footer against visual or structural changes.

## Visual Contract

- Use the user-provided vertical glass-plant artwork as one continuous visual spanning panels 04–06.
- Do not split, redraw, hard-mask, or reconstruct the plant. The flower, stem, crystal leaves, and seed pod remain one image with their original proportions.
- Align the artwork's three background bands to the existing light/dark/light panel sequence:
  - Panel 04: glass flower on warm white.
  - Panel 05: crystal leaf cluster on near-black.
  - Panel 06: glass seed pod on warm white.
- The plant is the shared compositional spine. Existing content may overlap it at the edges to break the grid, but text, video controls, links, and form controls must remain readable and operable.

## Panel Layout

### 04 — Work

- Retain the heading, paragraph, link, four videos, titles, and play interactions.
- Rebalance the video grid around the flower silhouette without changing the number of cards or their media.
- Keep the section marker and primary copy clear of high-contrast flower details.

### 05 — Brands & Services

- Retain both existing content columns and all brand/service entries.
- Place text to either side of the crystal leaf cluster where possible, using the central plant as the dividing axis.
- Preserve the existing dark background and white text contrast.

### 06 — Contact

- Retain the heading and complete contact form behavior.
- Position the seed pod as a visual anchor adjacent to the form, not behind input labels or interactive controls.
- Preserve keyboard focus visibility and submission status messaging.

## Responsive Contract

- Desktop is the first implementation and approval target.
- Mobile receives a separate layout pass after desktop approval; the initial desktop work must not hide or remove content on mobile.
- No global scaling of the six-panel page and no changes to panel min-heights.

## Motion and Accessibility

- The plant artwork remains static; existing content reveal and video behavior remain intact.
- Respect `prefers-reduced-motion` through the existing implementation.
- Decorative artwork uses empty alternative text and does not enter the focus order.

## Acceptance Criteria

1. Panels 01–03 and footer are visually unchanged from commit `29f6f4d`.
2. Panels 04–06 retain their original heights and all existing content/functions.
3. The supplied plant reads as one uninterrupted artwork across all three panels.
4. The light/dark/light band boundaries align with panel boundaries at desktop QA width.
5. No text or interactive control is obscured by the plant.
6. Desktop screenshot QA and at least one correction pass are completed before delivery.
7. Build/tests pass before push; delivery includes a cache-busted preview URL.
