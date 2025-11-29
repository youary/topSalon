# Story 1.1: Color and Spacing Tokens

Implement shared tokens for colors and spacing so all sections stay consistent with the UX spec.

## Acceptance Criteria
- Tailwind/custom tokens added for Shear Red (#B4202A), Obsidian (#0B0B0C), Asphalt (#2A2A2C), Bone (#F4F1EA), Fade Gray (#8E8E92), and success/warning/error colors.
- 8pt spacing scale available (4, 8, 12, 16, 24, 32, 40, 48, 64, 80) with section padding defaults (80px desktop, 48px mobile/tablet).
- Tokens documented (short usage notes) so components consume shared values instead of hard-coded colors.
- No regressions to existing styling; palette and spacing usable across light/dark surfaces per spec.

## Technical Notes
- Update Tailwind config (or globals) for palette and spacing scale.
- Keep tokens aligned with `ts-*` custom classes if present; prefer central token definitions.
