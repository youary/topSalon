# Story 2.1: Sticky Desktop Navbar

Implement the fixed 72px desktop navbar with logo, section links, and outlined BOOK NOW CTA.

## Acceptance Criteria
- Navbar fixed with blur backdrop, 1px Asphalt bottom border, and specified spacing/hover/active states.
- Logo uses Playfair, links use Montserrat; link order Gallery | Team | Services | Contact with smooth scroll anchors.
- BOOK NOW CTA outlined in Shear Red with hover fill; stays visible with sticky positioning.
- Works on desktop viewports without layout shift; respects 44px min target height.

## Technical Notes
- Use shadcn/ui primitives where helpful; ensure aria-labels and focus rings are present.
- Account for sticky header offset when scrolling to anchors.
