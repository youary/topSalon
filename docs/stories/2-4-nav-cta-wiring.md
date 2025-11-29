# Story 2.4: Nav CTA Wiring

Wire BOOK NOW triggers (desktop/mobile) to the booking modal with clean state handling.

## Acceptance Criteria
- BOOK NOW buttons in navbar and mobile overlay open the modal reliably; state resets on close.
- Close behavior via ESC, outside click, and explicit close control; focus returns to trigger.
- Reduced-motion respected for modal transitions; no background scroll when open.
- Hooks/events ready for analytics (stubbed) without side effects.

## Technical Notes
- Reuse modal component; ensure trigger components carry appropriate aria attributes.
- Test sequencing: open from desktop nav, mobile overlay, and from any section scroll state.
