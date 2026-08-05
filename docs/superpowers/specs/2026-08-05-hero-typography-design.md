# Hero Typography Reference Match

## Scope

Match the first-screen `Green Tomato` title and white statement to the supplied reference image. Preserve the approved static seed image exactly as-is. Do not alter any other plant, section, copy, interaction, or animation.

## Typography

- Render the title with a Helvetica/Arial-style neo-grotesk stack, heavy `Green`, outlined `Tomato`, with the two lines overlapping as in the reference.
- Render the white statement with the same Helvetica/Arial-style stack at a visibly larger size and firmer weight than the current 12px DM Sans treatment.
- Keep the statement on exactly two lines using the existing `<br>`.

## Layout

- Desktop: title begins near the left 9.5% guide; statement aligns near the left 58.5% guide and sits beneath the seed in the lower-right content zone.
- Mobile: title remains left-aligned below the section label; statement remains left-aligned in the lower content zone with safe 18px gutters.
- Seed position, dimensions, blend mode, and static behavior are immutable.

## Acceptance

- Desktop and mobile screenshots visibly track the reference hierarchy, title overlap, and statement scale.
- A correction pass follows the first screenshot review.
- Automated tests lock the dedicated title/statement font stack and responsive sizing.
- Production build succeeds and the deployed page serves the updated stylesheet.
