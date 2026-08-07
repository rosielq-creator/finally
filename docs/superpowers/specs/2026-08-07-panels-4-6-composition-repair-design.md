# Panels 4–6 Composition Repair Design

## Goal

Restore sections 4–6 to the approved editorial composition while preserving the glass plant's detail. The current deployed composition is rejected because the flower and leaves dominate the page and do not match the design reference.

## Visual Contract

- Section 4: the flower occupies the right half at roughly 55–60% of the current deployed size. Its center sits right of the page midpoint. The selected-work heading remains dominant and all four work cards remain readable.
- Section 5: a slender stem crosses the section with restrained diamond leaves on the right. The leaves must not compete with either headline or obscure service text.
- Section 6: the stem resolves into a smaller bud in the lower-right quadrant, balancing the contact form instead of overlapping it.
- Continuity must remain believable across both section boundaries without visible seams.
- Desktop and mobile use independently composed assets or independent crop geometry. Mobile is not a scaled copy of desktop.

## Asset Strategy

Create purpose-built continuous compositions at the final 4–6 canvas proportions. Preserve the original glass flower, stem, leaf, and bud appearance, but render them at the approved layout scale. Do not use the damaged `plant-panels-4-6-glass-transparent.png`, automatic background removal, destructive alpha extraction, non-proportional stretching, or CSS `object-fit: fill`.

If a clean final composite cannot be produced without damaging translucent edges, stop and report the limitation rather than shipping another degraded asset.

## Implementation Scope

- Add desktop and mobile composition assets under `assets/growth/`.
- Update only the section 4–6 plant layer, its responsive CSS, and its regression tests.
- Keep sections 1–3, typography, work cards, brand/service content, contact form, and interactions unchanged.
- Replace the current cache-busting identifier when the new assets are integrated.

## QA Contract

- Run all existing regression tests and the production build.
- Capture full-page desktop and mobile screenshots.
- Compare section 4 flower scale, section 5 negative space, section 6 form clearance, and both cross-section joins against this contract.
- Complete at least one screenshot-driven correction pass.
- Do not deploy until planned-versus-implemented review passes.

## Acceptance Criteria

- The flower no longer fills most of section 4 or swallows the work-card composition.
- Section 5 regains clear black negative space and readable copy.
- The section 6 bud is subordinate to the contact call-to-action and form.
- Glass edges, petals, leaves, and translucent details remain clean at normal and high-density displays.
- Desktop and mobile both pass visual QA with no horizontal overflow or damaged imagery.
