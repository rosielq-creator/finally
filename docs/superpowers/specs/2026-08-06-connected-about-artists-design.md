# Connected About–Artists Plant Design

## Approved baseline

- Repository: `website-finally`
- Immutable baseline commit: `83d5b7778cfff7464fed551898c3bb3d924b3e75`
- Public baseline: `https://rosielq-creator.github.io/finally/?v=83d5b77`
- Scope is limited to sections 02 (`#about`) and 03 (`#artists`).

## Design intent

Sections 02 and 03 form one continuous visual composition. The sprouting seed in section 02 and the larger branching vine in section 03 must read as one connected plant crossing the section boundary. The vine extends toward the left and threads around the artist cards so the plant breaks the grid rather than sitting behind a regular card layout.

## Section 02 — About

- Preserve the baseline section height, typography, text position, spacing, and responsive behavior.
- Preserve the existing sprouting-seed subject and placement unless a small plant-only anchor adjustment is required for the cross-section join.
- Remove any visible rectangular image background. The source-image background must visually match the section's exact warm-light background at the join and throughout the image bounds.
- The bottom growth point of the sprout is the connection anchor for section 03.

## Section 03 — Artists

- Preserve the baseline section height, copy, five cards, card content, and established asymmetric card layout.
- Use a visibly larger, heavier branching vine than the rejected version.
- Include the missing leftward-extending branch shown by the reference direction.
- Align the vine's upper connection point to the sprout's bottom anchor across the section boundary.
- Layer branches in front of and behind selected artist cards to break the grid while keeping names and essential faces readable.
- On mobile, retain the continuous connection and asymmetric composition without converting the cards into a uniform grid.

## Locked invariants

The following must remain pixel-equivalent to commit `83d5b77`, except where section 02/03 plant overlap physically crosses their shared boundary:

- Section 01 hero: all markup, assets, typography, spacing, height, and positioning.
- Sections 04, 05, and 06: all markup, assets, typography, spacing, heights, and positioning.
- Header and footer.
- All six section heights at desktop and mobile breakpoints.
- Global width, gutters, font system, navigation, animation behavior, and document flow.

No global layout rule may be changed to achieve the plant connection. New styling must be scoped to the section 02/03 plant layer.

## Approved unified-image approach

- Generate one tall transparent PNG that contains the complete plant across sections 02 and 03.
- Preserve the supplied section-02 seedling and section-03 vine in shape, color, photographic texture, and visual identity.
- Regenerate only the growth structure between them so the seedling and vine read as one naturally grown plant. Do not add a separate connector line, SVG branch, CSS stem, or detached patch asset.
- Position the PNG once in a page-coordinate overlay spanning both sections. The section boundary passes through the continuous plant rather than dividing two plant assets.
- Preserve the established card composition and use layer ordering so selected leaves and branches pass in front of or behind cards without hiding faces or names.
- Desktop generation, integration, screenshot QA, correction, and deployment are the current delivery scope. Mobile adaptation is explicitly deferred to a later pass.
- Keep the unified plant asset and its positioning isolated from all global layout rules and locked sections.

## Verification and acceptance

1. Add regression checks that compare locked HTML/CSS geometry against the `83d5b77` baseline, especially all six panel heights and sections 01/04/05/06.
2. Run the project locally and capture a full-page desktop screenshot plus a focused section-02/03 boundary screenshot. Mobile QA is deferred.
3. Review the 02→03 boundary at full size: no gap, discontinuity, rectangular background, or accidental clipping.
4. Confirm the section 03 vine is larger and includes the left branch.
5. Confirm branch/card layering breaks the grid without hiding critical content.
6. Confirm there is exactly one unified plant image in the section-02/03 overlay and no legacy connector element remains.
7. Perform at least one correction pass after screenshot review.
8. Deploy only after tests and visual QA pass, then provide a cache-busted public preview URL and commit SHA.

## Explicit non-goals

- No redesign of the hero or other sections.
- No changes to panel heights or overall page proportions.
- No replacement of the five artist cards or copy.
- No unrelated cleanup, refactor, or animation redesign.
