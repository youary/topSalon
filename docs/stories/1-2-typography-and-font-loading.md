# Story 1.2: Typography and Font Loading

Load and apply Playfair Display and Montserrat (plus hero wordmark font if separate) with the UX-defined type scale.

## Acceptance Criteria
- Fonts loaded via `next/font` with `display: swap` and fallbacks (system sans).
- Type scale/weights applied: Playfair for headings (H1/H2), Montserrat for body/labels, uppercase CTAs per spec.
- Critical fonts preloaded for hero; non-critical fonts lazy-loaded where appropriate.
- Global styles set defaults for headings, body, links, buttons; hero wordmark styling ready for split layout.

## Technical Notes
- Configure font usage in layout root; ensure Tailwind classes map cleanly to loaded fonts.
- Respect prefers-reduced-motion in hero treatments; validate CLS is minimal with preload.
