# Story 2.2: Mobile Navigation Overlay

Add hamburger-triggered full-screen overlay menu with stacked links and compact BOOK CTA.

## Acceptance Criteria
- Hamburger opens overlay with dark backdrop; links stack vertically with 44px+ targets.
- BOOK CTA remains visible in overlay; matching Shear Red styling.
- Focus trap active while menu open; ESC and close affordance work; overlay animates per spec.
- Smooth scroll to anchors; no background scroll when open.

## Technical Notes
- Reuse desktop nav structure where possible; ensure aria-expanded/controls on trigger.
- Reduce motion for prefers-reduced-motion users; test on mobile widths.
