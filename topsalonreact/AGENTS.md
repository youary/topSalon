Purpose: Be the engineering glue between the repo and DesignInstructions.md.
Source of Truth: All brand, tokens, and visual specs live in DesignInstructions.md. This file only defines build/run conventions, component contracts, quality bars, and conflict resolution.

Color precedence: Shear Red (accent-primary) > Deep Maroon (pressed/shade) > optional Brass (foil only, micro-emboss). Brass must not appear on buttons, links, focus rings, or selected states.

⸻

0) Precedence & DRY Policy
	•	SSOT: DesignInstructions.md owns colors, typography, spacing, components’ visual rules.
	•	This file owns project structure, coding standards, props/interfaces, CI gates, and acceptance criteria.
	•	If conflict:
	1.	Accessibility >
	2.	DesignInstructions.md tokens/spec >
	3.	This file’s engineering defaults >
	4.	Personal preference
	•	No duplication: Never copy tokens/HEX/typography here—import/use them.

⸻

1) Project Skeleton
	•	Framework: Next.js 15 (App Router), TypeScript strict
	•	Directories

src/app/(site)/_components/*     # atoms → organisms
src/app/(site)/_data/*           # JSON mocks: services, team, testimonials, schedule
src/app/(site)/fonts/*           # local subsets via next/font
src/theme/tokens.css             # CSS variables; imported in globals.css
src/app/page.tsx                 # Home (booking-first)
src/app/layout.tsx               # Global chrome, fonts, SEO
public/*                         # crest, textures, favicons


	•	Configs: next.config.ts, tailwind.config.ts, tsconfig.json, postcss.config.mjs, .eslintrc.js, .prettierrc

⸻

2) Commands
	•	npm run dev — Dev server @ http://localhost:3000
	•	npm run build — Production build
	•	npm start — Run production server
	•	npm run lint — ESLint (core-web-vitals)
	•	npm run typecheck — TS --noEmit
	•	npm run test:e2e — Playwright smoke + booking flow
	•	npm run test:a11y — Axe + keyboard nav sweep

⸻

3) Engineering Conventions
	•	TypeScript: strict: true, no any, explicit component props, union types for variants.
	•	Styling: Tailwind + CSS variables from src/theme/tokens.css.
❗️Do not hardcode HEX, sizes, or shadows—use tokens.
	•	Fonts: Load via next/font (local subsets). display: swap.
	•	Motion: Framer Motion; respect prefers-reduced-motion.
	•	Icons: Lucide; 1.75px stroke weight via CSS where needed.
	•	Images: Next/Image; AVIF/WebP; hero < 100KB; lazy-load below the fold.

⸻

4) Component Contracts (unique to this file)

Visual states/behavior come from DesignInstructions.md. Below are interfaces, required props, and behavioral rules so generation is unambiguous.

// Navbar
type NavLink = { label: string; href: string };
export type NavbarProps = {
  links: NavLink[];                 // ≤6 items
  nextOpenSlot?: string;            // "HH:mm" chip; hide if undefined
  onBook?: () => void;              // triggers primary CTA
};

// Button
export type ButtonVariant = 'primary' | 'secondary' | 'text';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  asChild?: boolean;                // Radix-style slot
  onClick?: () => void;
};

// Service Card
export type ServiceCardProps = {
  title: string;
  price: string;                    // formatted (e.g., "€35")
  description?: string;             // ≤120 words
  badge?: string;                   // short ticket text
};

// Price List
export type PriceItem = { name: string; price: string };
export type PriceListProps = { items: PriceItem[] }; // right-aligned prices, dotted leaders

// Before/After Slider
export type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  value?: number;                   // 0–100 initial position
  onChange?: (value: number) => void;
};

// Scheduler
export type SlotState = 'available' | 'unavailable' | 'past';
export type Slot = { time: string; state: SlotState }; // "HH:mm"
export type DaySchedule = { day: string; slots: Slot[] }; // ISO date "YYYY-MM-DD"
export type SchedulerProps = {
  data: DaySchedule[];
  barber?: string;
  onSelect: (isoDateTime: string) => void; // "YYYY-MM-DDTHH:mm"
};

// Testimonial & Team
export type Testimonial = { id: string; name: string; rating: number; quote: string; photo: string };
export type TeamMember = { id: string; name: string; role: string; specialty?: string; photo: string };

Behavioral rules (non-visual)
	•	Navbar: Book CTA visible on desktop; becomes solid on scroll >48px.
	•	Buttons: Only one primary per view.
	•	PriceList: Never wrap price; truncate name before price wraps.
	•	Scheduler: Grid is keyboard-navigable (arrow keys); Enter selects; emits valid ISO.
	•	Before/After: Keyboard-accessible slider; ARIA role="slider".

⸻

5) Page Composition (references, not restating design)

Home / (booking-first)
	1.	Hero (H1 + promise + primary CTA)
	2.	Trust (badges + single before/after slider)
	3.	Services snapshot (4–6 with inline “Book this”)
	4.	Social proof (3 testimonials)
	5.	Team (faces + “Book [Barber]”)
	6.	Scheduler (full module, no scroll jail)
	7.	Location/Hours/Map (Call + Directions)
	8.	Footer (repeat CTA + WhatsApp/Call)

Pull exact copy, spacing, and visual rules from DesignInstructions.md.

⸻

6) Data Mocks (file locations)
	•	src/app/(site)/_data/services.json
	•	src/app/(site)/_data/team.json
	•	src/app/(site)/_data/testimonials.json
	•	src/app/(site)/_data/schedule.json

Rule: Keep mocks small, realistic, and typed. No backend.

⸻

7) Accessibility & Perf Gates (non-redundant)
	•	A11y: Contrast AA, focus ring always visible, tap targets ≥44px.
Scheduler uses role="grid", aria-selected, arrow navigation.
	•	Budgets: LCP ≤2.5s (4G), CLS <0.1, TTI ≤3.5s.
Hero <100KB (AVIF/WebP), fonts subsetted.

⸻

8) Tailwind & Tokens Integration
	•	Map Tailwind theme to src/theme/tokens.css variables.
	•	Tailwind color aliases: accent → var(--shear-red); heritage → var(--deep-maroon); foil → var(--brass) (optional, never interactive).
	•	Never introduce ad-hoc colors; use semantic classes bound to vars.
	•	Use component-level recipes (e.g., btn--primary, card--surface) that read from vars.

⸻

9) Motion Primitives (by name only)
	•	RevealCut (first load only, ≤1.2s)
	•	StripeSheen (button hover sweep)
	•	CoinFlip (slot → CTA confirm)
Respect prefers-reduced-motion globally.

⸻

10) QA, CI & Definition of Done

CI gates
	•	Lint + Typecheck: clean
	•	Playwright: booking flow green
	•	Axe a11y: pass
	•	Lighthouse (CI): Perf ≥90, A11y =100, BP ≥95, SEO ≥95

DoD checklist
	•	Uses tokens (no raw HEX/sizes)
	•	One primary CTA per viewport
	•	All states: hover/active/focus/disabled implemented
	•	prefers-reduced-motion honored
	•	JSON mocks wired
	•	SEO meta + JSON-LD + sitemap live
	•	No console errors; images optimized

⸻

11) Change Management
	•	Any token/design change → update DesignInstructions.md first.
	•	This file changes only for structure, contracts, or CI gates.
	•	PR must include: screenshots (desktop/mobile), a11y report, Lighthouse summary.

⸻

12) Things You Must Not Do
	•	No new colors, shadows, radii, or type scales outside tokens.
	•	No hiding focus outlines.
	•	No red for “unavailable” in scheduler.
	•	No barber-stripe wallpaper; motif only for masks/knobs as per design doc.

⸻

13) Quick Start (for a fresh agent)
	1.	npm i && npm run dev
	2.	Verify tokens load (inspect CSS variables).
	3.	Build primitives: Container, Section, Heading, Button.
	4.	Implement Navbar → Hero → Services → Testimonials → Team → Scheduler → Footer.
	5.	Wire JSON data; add motion primitives; run tests & Lighthouse; commit with Conventional Commits.
