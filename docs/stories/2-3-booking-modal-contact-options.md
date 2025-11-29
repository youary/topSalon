# Story 2.3: Booking Modal Contact Options

Implement the booking modal with blurred overlay and three contact cards (phone, Instagram, WhatsApp).

## Acceptance Criteria
- Modal matches spec styling (Asphalt card, border, radius, shadow, padding) and opens from BOOK CTA.
- Cards include icons/labels/values; hover/focus states and Shear Red borders on hover.
- Phone card copies number with toast feedback; Instagram/WhatsApp open external links.
- Accessibility: focus trap, ARIA labels, ESC/outside click to close, tab order matches spec.

## Technical Notes
- Use shadcn Dialog/Toast primitives if available; ensure overlay blur and transitions respect reduced motion.
- Provide stub analytics/event hooks (no-ops ok).
