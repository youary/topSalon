1) Brand Foundations

North Star
	•	Emotion: Earned swagger — confidence without arrogance.
	•	Tone: Vintage craftsmanship × modern precision.
	•	Motifs: Straight-razor crest, ticket-stub badges, brass placard, stencil marks, subtle paper grain, asphalt micro-noise.

Theming
	•	Single palette: Gilded Noir (dark-first).
	•	Shear Red leads interaction; Brass is foil only (≤5%).

⸻

2) Color System

# Color System — Noir + Shear Red

Core (HEX / RGB)
- Obsidian — #0B0B0C / rgb(11,11,12)  ← primary background
- Bone — #F4F1EA / rgb(244,241,234)   ← text on dark / light surface
- Asphalt — #2A2A2C / rgb(42,42,44)   ← neutral surfaces/cards
- Shear Red (primary accent) — #B4202A / rgb(180,32,42)  ← CTAs/links/focus
- Deep Maroon (accent shade) — #8F1A22 / rgb(143,26,34)  ← pressed/active, heritage notes
- Fade Gray — #8E8E92 / rgb(142,142,146)                ← subtext/dividers/disabled
- Optional Foil (micro-detail only, ≤5% of pixels): Aged Brass — #C6A15B / rgb(198,161,91)

Usage
- Shear Red is the **only** interactive accent for buttons, links, selected states, and focus rings.
- Deep Maroon is used for pressed/active states and deep heritage accents.
- Brass is optional and extremely restrained (stamps/emboss, 12% opacity max), never for CTAs.

Gradients & Overlays
- Hero depth: linear-gradient(180deg, #0B0B0C 0%, rgba(42,42,44,0.08) 100%)
- Sheen sweep (hover on primary buttons): linear-gradient(100deg, rgba(180,32,42,0) 0%, rgba(180,32,42,0.32) 35%, rgba(180,32,42,0) 70%)
- Noise: monochrome texture at 4–6% opacity on cards/dividers only.

Accessibility
- Maintain ≥4.5:1 contrast for body text & controls.
- Pairings: Bone on Obsidian/Asphalt; Bone on Shear Red for CTA text; Shear Red on Obsidian for links.

Do
- Use Bone text on Obsidian/Asphalt.
- Reserve Shear Red for interactive accents and focus.

Don’t
- Don’t fill buttons or links with Brass.
- Don’t exceed 5% Brass usage per screen; keep it to subtle foil details only.

⸻

3) Typography

3.1 Font Families (with fallbacks)
	•	Display Serif (H1–H2): Cormorant Garamond
Fallback: Cormorant, Garamond, Georgia, serif
	•	Signage Condensed (Labels/Prices/Nav): Oswald (or Bebas Neue)
Fallback: "Oswald","Helvetica Neue Condensed","Arial Narrow",sans-serif
	•	Body Sans (Paragraph/UI): Inter (or Work Sans)
Fallback: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif

3.2 Type Scale (8-pt grid aligned)

Role
Family
Size
Line-height
Letter-spacing
H1
Cormorant Garamond Semibold
72px
76–80
−0.02em
H2
Cormorant Garamond Semibold/Italic
56px
60–64
−0.02em
H3
Cormorant Garamond
40px
44–48
−0.015em
Eyebrow / Section label
Oswald Medium
20px
24–28
0em
Nav link
Oswald Medium
16px
20–24
0em
Body
Inter 400/500
16px
24 (150%)
0em
Small
Inter 400
14px
20–22
0em
Price tag
Oswald Semibold
28px
32–36
0em
Button text
Inter 600
16px
20–22
0.01em
Do
	•	Tighten display tracking slightly; keep body at normal spacing.
	•	Use Oswald for prices/nav to evoke signage.

Don’t
	•	Don’t mix Oswald for paragraphs.
	•	Don’t use italics for body copy other than emphasis.

⸻

4) Layout, Spacing & Grid

4.1 Grid
	•	Container width: 1200–1320px (centered).
	•	Columns: 12; Gutters: 24px; Margins: 32–48px responsive.
	•	Breakpoints:
xs <480, sm 480–767, md 768–1023, lg 1024–1279, xl 1280–1535, 2xl ≥1536.

4.2 Spacing Scale (8-pt base; half steps allowed)

0, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120
	•	Section vertical rhythm: 80–120px
	•	Card padding: 24–32px
	•	Form field padding: 12–16px (vertical), 16–20px (horizontal)
	•	Navbar height: 64px desktop / 56px mobile

4.3 Shape & Elevation
	•	Radius: 6px (cards/inputs), 999px (pills/chips).
	•	Shadows on dark:
	•	Level 1: 0 1px 1px rgba(0,0,0,0.25) + inset 0 1px 0 rgba(255,255,255,0.02)
	•	Level 2: 0 8px 24px rgba(0,0,0,0.35)
	•	Avoid bright glows; prefer subtle inner highlights for “letterpress”.

4.4 Z-Index

base 0, sticky 10, dropdown 100, modal 1000, toast 1100.

Do
	•	Keep spacing multiples of 8; reserve 4px for micro-tuning.
	•	Use Level-2 elevation sparingly (modals/popovers).

Don’t
	•	Don’t stack multiple heavy shadows on dark; creates muddy halos.

⸻

5) Iconography, Patterns & Imagery
	•	Icon style: 1.75px stroke, squared caps; sizes 16/20/24/32.
	•	Crest: Crossed straight-razor × comb within a circle (monochrome or Shear Red halo; Brass emboss ≤12% opacity only).
	•	Badges: Ticket-stub silhouette with perforation dots for key claims (“Walk-ins”, “Skin Fade”).
	•	Patterns: Diagonal barber stripe used only as a hover mask or micro-accent (never as background fill).
	•	Photography: Monochrome portraits, narrow Bone borders, subtle crest stamp at ~12% opacity.

Do
	•	Use icons to reinforce status (booked, available).
	•	Keep imagery high-contrast, low-saturation.

Don’t
	•	Don’t use emoji within core UI controls.
	•	Don’t wallpaper stripes behind content.

⸻

6) Motion System
	•	Durations: 220–300ms (standard), 120ms (tap), 400–600ms (entrances).
	•	Easing: cubic-bezier(0.2, 0.7, 0.2, 1); springs for image reveals (stiffness ≈200).
	•	Reduced motion: Respect prefers-reduced-motion; swap to opacity/transform-free fades.

Micro-patterns (brand):
	•	Cut-to-Reveal (first visit only): single horizontal sweep ≤1.2s, then static.
	•	Barber-Pole Slider: knob rotates stripes while dragging (accessibility-safe).
	•	Crest Coin Confirm (Shear Red ring): crest token flips once into CTA upon booking.

⸻

7) Components — Anatomy, States, Rules

All components ship with anatomy, sizes, states, tokens, Do/Don’t.

7.1 Navbar
	•	Anatomy: container (sticky, blurred Obsidian), crest+wordmark (left), nav links (center), Book Now pill + “Next open slot” chip (right).
	•	Height: 64 (desktop), 56 (mobile); Backdrop blur: 8–12px.
	•	States: Solid Obsidian at scroll > 48px; initial semi-transparent (90%).
	•	Tokens: bg --bg/primary, text --text/primary, CTA --accent/primary.
	•	Do: Keep 4–6 links max.
	•	Don’t: Don’t hide the Book CTA behind a menu on desktop.

7.2 Buttons

Primary (Hero CTA)
	•	Anatomy: pill (999px), Shear Red fill, Bone text (--text-primary), subtle inner-shadow.
	•	Sizes: S (36×12/16), M (44×16/20), L (52×20/24) — height × padding/font.
	•	States:
	•	Hover: micro-lift 2–3px + 1° rotate + Shear Red sheen sweep
	•	Active: translateY(1px), shift fill to Deep Maroon (8% darker)
	•	Focus: 3px Shear Red ring (outside)
	•	Disabled: Shear Red at 40% + text to Fade Gray

Secondary (Ghost)
	•	Anatomy: transparent fill, Shear Red 1px border, Bone text.
	•	Hover: fill rgba(Shear Red, 12%), keep border.
	•	Active: fill rgba(Deep Maroon, 20%).
	•	Focus: Shear Red ring.

Text Link
	•	Color: Shear Red; Hover: underline + 10% brighter.

Do
	•	Use only one Primary per view.
	•	Keep label case in Title Case; max ~22 chars.

Don’t
	•	Don’t stack two Primaries side-by-side.
	•	Don’t convert Deep Maroon into a primary fill; keep it for pressed states only.

7.3 Service Card
	•	Anatomy: Asphalt container (Level-1 shadow), title (Cormorant), price (Oswald right-aligned), description (Inter), optional chip (ticket-stub).
	•	Padding: 24–32; Spacing: 8–12 between text blocks.
	•	States: Hover lift + subtle border highlight (Shear Red @ 30%).
	•	Variants: 3-item, 5-item, full menu.
	•	Do: Right-align prices; use dotted leaders if in list.
	•	Don’t: Don’t exceed 120 words per card.

7.4 Price Row (Menu)
	•	Layout: Two columns; left service name, right price (Oswald 28px).
	•	Leader: dotted ., gap 8px; align on last baseline.
	•	Do: Keep consistent units (€, min).
	•	Don’t: Don’t wrap price to next line.

7.5 Scheduler
	•	Anatomy: week strip (days), time-slot grid (pills), legend.
	•	Slot pill sizes: 36–40px height; 12–16px horizontal padding.
	•	States:
	•	Available: outline (Fade Gray 40%), text Bone
	•	Hover: outline Shear Red 100%
	•	Selected: Shear Red fill, Bone text
	•	Unavailable: Asphalt fill + diagonal hatch @ 12%
	•	Past: Fade Gray 60% text, no hover
	•	Keyboard: arrow keys move; Enter selects; role=“grid” with aria-selected.
	•	Do: Show next open slot chip in navbar and above grid.
	•	Don’t: Don’t use red for “unavailable”.

7.6 Testimonials
	•	Anatomy: B&W portrait (narrow Bone border), quote, name, rating.
	•	Stamp: crest watermark @ 12% bottom-corner.
	•	Carousel: 3 items max, 6–8s auto with pause on hover.
	•	Do: Keep quotes ≤140 chars.
	•	Don’t: Don’t autoplay if prefers-reduced-motion.

7.7 Team Card
	•	Anatomy: Monochrome photo, name (Cormorant), role (Inter), micro-CTA “Ask for me”.
	•	Hover: image contrast lift, underline CTA.
	•	Do: Use consistent crop; include specialty in alt text.
	•	Don’t: Don’t colorize individual photos.

7.8 Form Inputs
	•	Anatomy: label (Inter 14), input (dark surface), help/error text.
	•	Field: 6px radius; 1px border Fade Gray 40%; focus ring Shear Red 3px.
	•	Placeholder: Bone 70%; Text: Bone 100%.
	•	Error: border Deep Maroon 100%; message Inter 14 in Bone 90%.
	•	Do: Left-align labels; keep field groups at 8/16 spacing.
	•	Don’t: Don’t use exclamation icons for errors; rely on copy.

7.9 Toast (Booking)
	•	Anatomy: ticket-stub container (Asphalt), crest coin, copy, close.
	•	Placement: bottom-right; Duration: 3.5–4.5s.
	•	Do: Single action max (e.g., “View details”).
	•	Don’t: Don’t stack more than 2 toasts.

⸻

8) Visual Hierarchy (Booking-first)
	1.	Hero: H1 + single-line promise + Primary CTA above fold.
	2.	Trust: ratings & badges + one before/after slider.
	3.	Services snapshot: 4–6 cards with inline “Book this”.
	4.	Social proof: 3 quick testimonials.
	5.	Team: faces + “Book [Barber]”.
	6.	Scheduler: full module (no scroll jail).
	7.	Location/Hours/Map: call + directions.
	8.	Footer: repeat CTA + WhatsApp/Call.

Rule: every section ends with a micro-CTA.

⸻

9) Content & Microcopy
	•	H1: “Cuts with character.” / “Precision fades. Classic shaves.”
	•	Subhead: “Old-world craft. New-school finish.”
	•	CTAs: “Book your cut”, “See times”, “Ask for [Name]”.
	•	Empty state: “No slots left today — tomorrow’s looking fresh.”

Tone: confident, concise, never macho.

⸻

10) Accessibility & Robustness
	•	Contrast ≥4.5:1 (body & controls).
	•	Tap targets ≥44px.
	•	Always visible focus (Shear Red 3px).
	•	Keyboard-navigable scheduler (aria-* roles).
	•	Alt text for all portraits: “Barber [Name], skin-fade specialist”.

⸻

11) Performance & SEO Imagery
	•	Prefer monochrome imagery with Shear Red or foil micro-accents.
	•	Use AVIF/WebP; hero <100KB target.
	•	Lazy-load below the fold.
	•	Host fonts locally; swap to system fonts if performance critical.

⸻

12) Bias & Brand Guardrails
	•	Avoid hyper-masculine clichés; include diverse hair textures/ages.
	•	Barber pole: motif only, never wallpaper.
	•	Brass is foil only; keep usage ≤5% of pixels.

⸻

13) Implementation Tokens (authoritative)

13.1 CSS Variables (root)
:root {
  /* Color */
  --obsidian:#0B0B0C; --obsidian-rgb:11,11,12;
  --bone:#F4F1EA; --bone-rgb:244,241,234;
  --asphalt:#2A2A2C; --asphalt-rgb:42,42,44;

  --shear-red:#B4202A; --shear-red-rgb:180,32,42;       /* primary accent */
  --deep-maroon:#8F1A22; --deep-maroon-rgb:143,26,34;   /* pressed/shade */
  --fade:#8E8E92; --fade-rgb:142,142,146;

  /* Optional foil for ultra-subtle stamped details only */
  --brass:#C6A15B; --brass-rgb:198,161,91;

  /* Semantic mapping */
  --bg-primary:var(--obsidian);
  --bg-surface:var(--asphalt);
  --bg-elevated:rgba(var(--asphalt-rgb),0.92);

  --text-primary:var(--bone);
  --text-secondary:rgba(var(--fade-rgb),0.9);
  --text-inverse:var(--obsidian);

  --accent-primary:var(--shear-red);
  --accent-heritage:var(--deep-maroon);
  --accent-foil:var(--brass); /* very rare use */

  --border-default:rgba(var(--fade-rgb),0.4);

  --state-hover:rgba(var(--bone-rgb),0.06);
  --state-pressed:rgba(var(--bone-rgb),0.10);
  --state-focus:var(--shear-red);
  --state-disabled:rgba(var(--fade-rgb),0.6);

  /* Type scale */
  --font-display: "Cormorant Garamond", Cormorant, Garamond, Georgia, serif;
  --font-signage: "Oswald","Helvetica Neue Condensed","Arial Narrow",sans-serif;
  --font-body: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;

  --fs-h1: 72px; --lh-h1: 80px; --ls-h1: -0.02em;
  --fs-h2: 56px; --lh-h2: 64px; --ls-h2: -0.02em;
  --fs-h3: 40px; --lh-h3: 48px; --ls-h3: -0.015em;
  --fs-body: 16px; --lh-body: 24px; --ls-body: 0em;
  --fs-small: 14px; --lh-small: 20px;

  /* Spacing (8pt grid) */
  --space-0: 0; --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 40px; --space-8: 48px;
  --space-9: 64px; --space-10: 80px; --space-11: 96px; --space-12: 120px;

  /* Shape & Elevation */
  --radius: 6px; --radius-pill: 999px;
  --shadow-1: 0 1px 1px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.02);
  --shadow-2: 0 8px 24px rgba(0,0,0,0.35);

  /* Motion */
  --ease-standard: cubic-bezier(0.2, 0.7, 0.2, 1);
  --dur-fast: 120ms; --dur-std: 240ms; --dur-slow: 400ms;
}13.2 Tailwind-style Design Tokens (mapping reference)
	•	Colors:
bg-primary = #0B0B0C · surface = #2A2A2C · text = #F4F1EA · muted = #8E8E92 · accent = #C6A15B · heritage = #6F1D1B
	•	Radii: rounded-md = 6px, rounded-full = 999px
	•	Shadows: shadow-sm = var(--shadow-1) · shadow-lg = var(--shadow-2)
	•	Spacing: map 1:1 to --space-*
	•	Font families: display, signage, body as above.

⸻

14) Usage Checklists (quick QA for the AI)

Screen
	•	Hero shows H1 + promise + single Primary CTA.
	•	Shear Red appears on interactive items only (≤ 10% of pixels).
	•	Section ends with micro-CTA.
	•	Contrast passes AA.

Component
	•	Uses semantic tokens, not raw HEX.
	•	Spacing aligns to 8-pt scale.
	•	Focus ring visible on keyboard tab.
	•	Motion respects reduced-motion.

⸻

15) Do / Don’t Summary by Area

Color
	•	Do: Bone on Obsidian; Shear Red for CTAs/focus.
	•	Don’t: Deep Maroon as default fill; Brass for paragraphs.

Type
	•	Do: Cormorant for H1–H2; Oswald for labels/prices; Inter for body.
	•	Don’t: Oswald for body; excessive italics.

Layout
	•	Do: 12-col grid, 24px gutters; sections 80–120px.
	•	Don’t: Random spacing outside 8-pt multiples.

Motion
	•	Do: 220–300ms ease; tasteful micro-lift.
	•	Don’t: Infinite loops; parallax nausea.

Components
	•	Do: One Primary CTA per view; clear states.
	•	Don’t: Dual primaries; hidden focus; red “unavailable”.
