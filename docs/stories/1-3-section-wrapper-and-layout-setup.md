# Story 1.3: Section Wrapper and Layout Setup

Create reusable section/container components to enforce max width, gutters, and padding across the site.

## Acceptance Criteria
- Section wrapper provides 1240px max width, responsive gutters (24px mobile/32px desktop), and section padding defaults per spec.
- Anchors/IDs added for Hero, Gallery, Testimonials, Team, Services, Contact to support smooth nav scrolling.
- Background/padding defaults centralized so individual sections stay lean; wrappers support dark theme surfaces.
- Components responsive across breakpoints without breaking existing layouts.

## Technical Notes
- Build lightweight `Section`/`Container` helpers; ensure nav offset accounts for sticky header height.
- Verify wrapping does not regress BentoGrid/testimonials positioning.
