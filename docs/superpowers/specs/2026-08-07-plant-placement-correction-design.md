# Plant Placement Correction Design

## Approved scope

- Keep panel 01 and all non-plant content unchanged.
- Move the single panels 02–03 plant layer right without resizing or replacing its approved source asset.
- Keep the reference composition: the plant begins on the right side of panel 02 and its stem continues through panel 03.
- Reduce the entire panels 04–06 plant uniformly to 50% in both dimensions. Preserve its original width-to-height ratio so the plant never appears flattened.
- Render from the original source file so browser scaling does not reduce source quality.

## Implementation

The existing plant artwork is preserved at full resolution in a derived transparent PNG so its opaque rectangular background does not show after scaling. `v2.css` applies one uniform `scale(.5)` around the reference placement center; HTML structure remains untouched. Mobile restores the approved intrinsic-ratio `width: auto` / `object-fit: contain` layout before scaling, so it cannot become a narrow stretched strip.

## Acceptance

- Panels 02–03 begin at the approved right-side position and remain continuous.
- Panels 04–06 are half their former visual width and height, sharp, and retain the source aspect ratio.
- Desktop and mobile screenshots show no clipping, seams, overlap regression, or changes to panel 01.
