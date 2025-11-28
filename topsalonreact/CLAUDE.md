# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Development:**
- `npm run dev` — Start dev server (http://localhost:3000) with Turbopack
- `npm run build` — Production build with Turbopack
- `npm start` — Run production server

**Note:** This project does not currently have test, lint, or typecheck scripts configured. Testing is planned with Playwright (smoke + booking flow) and axe (a11y).

## Project Overview

TopSalon is a barbershop booking website built with Next.js 15 (App Router), TypeScript, and Tailwind CSS. The design follows a "Gilded Noir" aesthetic with precise brand guidelines documented in `DesignIntructions.md` and engineering conventions in `AGENTS.md`.

## Architecture

**Framework & Tech Stack:**
- Next.js 15 with App Router and TypeScript strict mode
- Tailwind CSS 4 with CSS variables for theming
- Framer Motion for animations
- Custom component system with "ts-" prefixed utility classes
- No backend — uses JSON data mocks

**Key Directories:**
- `src/app/` — Next.js app router pages (page.tsx, layout.tsx)
- `src/components/` — Reusable components (navbar, sliders, grids)
- `src/lib/` — Utility functions
- `src/app/globals.css` — CSS variables and utility classes (single source of truth for design tokens)
- `public/TopSalonMedia/` — Images and videos

## Design System

**Critical Design Rules:**

1. **Source of Truth Hierarchy:**
   - Accessibility requirements (highest priority)
   - `DesignIntructions.md` for all visual specs, colors, typography, spacing
   - `AGENTS.md` for engineering conventions and component contracts
   - Personal preference (lowest priority)

2. **Color System (Gilded Noir):**
   - Primary accent: Shear Red (`#B4202A`) — ONLY for interactive elements (buttons, links, focus rings)
   - Deep Maroon (`#8F1A22`) — pressed/active states only
   - Brass (`#C6A15B`) — optional foil detail, ≤5% of pixels, NEVER for CTAs or interactive elements
   - Background: Obsidian (`#0B0B0C`), Asphalt (`#2A2A2C`)
   - Text: Bone (`#F4F1EA`), Fade Gray (`#8E8E92`)

3. **Typography:**
   - Display (H1-H2): Cormorant Garamond
   - Signage (labels/prices/nav): Oswald
   - Body: Inter
   - All fonts loaded via `next/font` with display: swap

4. **Spacing:**
   - 8pt grid base (4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120)
   - Use CSS variables: `var(--space-*)` from globals.css

5. **Never Hardcode:**
   - No raw HEX colors — use CSS variables (`var(--accent-primary)`, etc.)
   - No raw pixel sizes — use design tokens from globals.css
   - No ad-hoc shadows or radii — use `var(--shadow-1)`, `var(--radius-sm)`, etc.

## Component System

**Utility Classes (prefix: ts-):**
All custom classes defined in `src/app/globals.css`:
- Layout: `.ts-container`, `.ts-section`, `.ts-grid-auto`
- CTAs: `.ts-cta-primary`, `.ts-cta-secondary`, `.ts-link`
- Typography: `.ts-eyebrow`, `.ts-label`, `.ts-price`
- Elements: `.ts-card`, `.ts-badge`, `.ts-slot`, `.ts-portrait`
- Dividers: `.ts-divider-chip`

**Component Contracts (from AGENTS.md):**
Key TypeScript interfaces define component props:
- `NavbarProps` — ≤6 links, optional next slot chip
- `ButtonProps` — variant (primary/secondary/text), size (sm/md/lg)
- `ServiceCardProps` — title, price, description (≤120 words), badge
- `SchedulerProps` — grid data with slot states (available/unavailable/past/selected)
- `BeforeAfterSliderProps` — comparison slider with accessibility

**Behavioral Rules:**
- Only ONE primary CTA per viewport
- All interactive states must implement: hover, active, focus, disabled
- Scheduler grid is keyboard-navigable (arrow keys + Enter)
- All motion respects `prefers-reduced-motion`

## Page Structure

The main landing page (`src/app/page.tsx`) follows a booking-first hierarchy:
1. Hero with H1, FlipWords animation, primary CTA
2. Trust badges + before/after sliders
3. Gallery (BentoGrid with images/video)
4. Services snapshot (4 cards with inline booking CTAs)
5. Testimonials (3-column grid)
6. Team (barber cards)
7. Scheduler (full keyboard-accessible grid)
8. Visit (location/hours/map)
9. Footer (repeat CTA + contact)

Every section ends with a micro-CTA linking to the next logical step.

## Data Mocks

Static data is inline in `page.tsx` (no separate JSON files yet). Includes:
- `services` — name, description, price, duration, heritage badge
- `testimonials` — quote, name, detail, rating
- `team` — name, role, specialty
- `scheduler` — days with time slots and states
- `hours` — operating hours
- `galleryMedia` — BentoGrid items (images/video)

## Accessibility Requirements

- **Contrast:** ≥4.5:1 for all text and controls (WCAG AA)
- **Tap targets:** ≥44px
- **Focus rings:** Always visible (3px Shear Red ring with 4px offset)
- **Keyboard nav:** Scheduler uses `role="grid"`, `aria-selected`, arrow key support
- **Motion:** Respect `prefers-reduced-motion` globally

## Image Configuration

`next.config.ts` allows remote images from `images.unsplash.com`. Local images stored in `public/TopSalonMedia/`.

## Path Aliases

`tsconfig.json` maps `@/*` to `./src/*` for imports.

## Design Token Integration

All Tailwind colors map to CSS variables defined in `globals.css`:
- `--accent-primary` → Shear Red
- `--accent-heritage` → Deep Maroon
- `--accent-foil` → Brass (optional, minimal use)
- `--bg-primary`, `--bg-surface`, `--bg-elevated`
- `--text-primary`, `--text-secondary`, `--text-inverse`
- `--state-hover`, `--state-pressed`, `--state-focus`, `--state-disabled`

Use semantic classes and CSS variables, not raw colors.

## Motion Primitives

Named animations (implement with Framer Motion):
- **RevealCut** — first-load horizontal sweep (≤1.2s, once only)
- **StripeSheen** — button hover sweep (`.ts-cta-primary::after` gradient)
- **CoinFlip** — booking confirmation animation (Shear Red ring, crest flip)

Duration tokens: `--dur-fast` (120ms), `--dur-std` (240ms), `--dur-slow` (420ms)
Easing: `--ease-standard` (cubic-bezier(0.2, 0.7, 0.2, 1))

## Things You Must NOT Do

1. Don't add new colors, shadows, radii, or type scales outside CSS variables
2. Don't hide focus outlines
3. Don't use red for "unavailable" in scheduler (use diagonal hatch pattern)
4. Don't use barber-stripe pattern as background fill (only as hover masks/micro-accents)
5. Don't exceed 5% Brass usage per screen
6. Don't use Brass for buttons, links, focus rings, or any interactive state
7. Don't create more than one primary CTA per viewport
8. Don't hardcode HEX values or pixel sizes — always use tokens
9. Don't mix Oswald for paragraph text — only for labels, prices, eyebrows, nav

## Quality Gates

Before considering work complete:
- [ ] Uses tokens (no raw HEX/sizes)
- [ ] One primary CTA per viewport
- [ ] All states implemented (hover/active/focus/disabled)
- [ ] `prefers-reduced-motion` honored
- [ ] No console errors
- [ ] Contrast passes AA (≥4.5:1)
- [ ] Tap targets ≥44px
- [ ] Focus rings visible

## Related Documentation

- `DesignIntructions.md` — Complete visual design system and brand guidelines
- `AGENTS.md` — Engineering conventions, component contracts, and build/CI rules
