# Plant Placement Correction Design

## Approved scope

- Keep panel 01 and all non-plant content unchanged.
- Move the single panels 02–03 plant layer right without resizing or replacing its approved source asset.
- Keep the reference composition: the plant begins on the right side of panel 02 and its stem continues through panel 03.
- Reduce the panels 04–06 plant's horizontal footprint by 50% while retaining the full vertical mapping needed to keep the flower in panel 04, leaves/stem in panel 05, and bud in panel 06.
- Render from the original source file so browser scaling does not reduce source quality.

## Implementation

The existing plant artwork is preserved at full resolution in a derived transparent PNG so its opaque rectangular background does not show after scaling. `v2.css` geometry and the stylesheet cache key change; HTML structure remains untouched. Desktop and mobile use the same 50%-width shared layer and preserve the vertical sequence.

## Acceptance

- Panels 02–03 begin at the approved right-side position and remain continuous.
- Panels 04–06 are half their former visual width, sharp, and vertically continuous.
- Desktop and mobile screenshots show no clipping, seams, overlap regression, or changes to panel 01.
