# Photo Vine Connector Design

## Scope

Add one real-photo vine connector from the upper-right of panel 3 to the lower endpoint of the plant in panel 2.

## Locked constraints

- Keep commit `83d5b77` layout proportions and all six panel heights.
- Do not modify panels 1, 4, 5, or 6.
- Do not move the two main plant photos or the artist cards.
- Use the supplied photo asset; do not introduce Three.js, SVG, or a synthetic white 3D plant.
- The connector must visibly cross the boundary between panels 2 and 3 on desktop.

## Implementation

Place one decorative image inside panel 3. Position it above the panel with negative `top`, allow the panel to show overflow, and crop/rotate the supplied branch photo so a single vine reaches the panel-2 endpoint. Keep the image behind artist cards and above panel backgrounds.

## Acceptance

- A 1440 px desktop screenshot shows an uninterrupted plant path across the panel boundary.
- Existing tests pass.
- The online preview URL includes the new commit hash.
