# TopSalonDemo - UX Implementation Epics

**Author:** JJ  
**Date:** 2025-11-28  
**Scope:** Convert UX Design Specification into implementable work units for the redesign.

---

## Epic 1: Foundation & Design System

Establish the design tokens, typography, spacing, and layout primitives that all sections rely on.

### Story 1.1: Color and Spacing Tokens
- Add Tailwind/custom tokens for Shear Red, Obsidian, Asphalt, Bone, Fade Gray, and semantic colors.
- Implement 8pt spacing scale and section padding defaults (80/48px).
- Document usage rules in globals/utilities so components consume shared tokens.

### Story 1.2: Typography and Font Loading
- Load Playfair Display (headings/hero), Montserrat (body/labels), and any hero wordmark font via `next/font`.
- Apply type scale and weights from the spec; set defaults in global styles.
- Ensure fallback stacks and preload critical fonts for hero.

### Story 1.3: Section Wrapper and Layout Setup
- Create reusable section/container components with 1240px max-width and responsive gutters.
- Standardize section ordering anchors for smooth scroll targets.
- Apply background/padding defaults so individual sections stay lean.

---

## Epic 2: Navigation & Booking Access

Deliver the fixed navbar, mobile menu, and booking modal entry point.

### Story 2.1: Sticky Desktop Navbar
- Build 72px navbar with logo, Gallery/Team/Services/Contact links, and outlined BOOK NOW CTA.
- Apply blur backdrop, active/hover states, and Shear Red accent per spec.
- Anchor links smooth-scroll to sections.

### Story 2.2: Mobile Navigation Overlay
- Add hamburger menu with full-screen overlay, stacked links, and compact BOOK CTA.
- Ensure focus trap within menu, ESC/close interactions, and 44px touch targets.
- Animate open/close per spec timing and opacity.

### Story 2.3: Booking Modal Contact Options
- Implement modal with blurred overlay, Asphalt card, and 3 contact option cards (phone, Instagram, WhatsApp).
- Add hover/focus states, copy-to-clipboard toast for phone, and external links for social options.
- Ensure ARIA labels, focus trap, ESC/outside click close, and tab order.

### Story 2.4: Nav CTA Wiring
- Wire BOOK NOW button (desktop + mobile) to open modal; ensure accessible trigger semantics.
- Verify modal state resets on close and respects reduced motion.
- Add analytics hook-ready event names (no-op stub acceptable).

---

## Epic 3: Hero Split Layout

Build the Direction 10 hero with 55/45 split and editorial typography.

### Story 3.1: Desktop Hero Split
- Create left process panel and right result panel with Shear Red background and inset frame.
- Implement TOPSALON wordmark sizing/letter-spacing, vertical “Barbershop” accent, and shadow treatment.
- Layer gradients/bokeh placeholders and responsive aspect ratios.

### Story 3.2: Mobile Hero Stack
- Stack panels vertically with scaled typography and repositioned vertical text.
- Maintain visual hierarchy and spacing; ensure assets lazy-load and respect reduced motion.
- Validate CTA visibility in viewport with sticky navbar.

---

## Epic 4: Gallery Section Refresh

Update the gallery header while keeping BentoGrid layout.

### Story 4.1: Gallery Header Refresh
- Apply new heading/subheading copy and typography (Playfair + Montserrat).
- Update padding, alignment, and spacing per spec.
- Ensure section anchors align with navbar scrolling.

### Story 4.2: Gallery Responsiveness & Performance
- Confirm BentoGrid responsiveness and aspect ratios across breakpoints.
- Add lazy loading where missing and verify hover/animation states respect reduced motion.
- Optimize image loading hints (priority vs. lazy) for hero cells.

---

## Epic 5: Testimonials Placement & Accessibility

Reposition testimonials and ensure marquee behavior matches UX guidance.

### Story 5.1: Reorder Testimonials Section
- Move testimonials to follow Gallery and precede Team; update nav anchors if needed.
- Keep existing styling/content; verify layout within new sequence.
- Ensure smooth scroll and spacing alignment with adjacent sections.

### Story 5.2: Marquee Accessibility and Motion Controls
- Verify marquee timing (48s) and looping; add prefers-reduced-motion guard.
- Ensure focusability/keyboard pause or hover pause behavior as needed.
- Maintain double-row structure with consistent spacing.

---

## Epic 6: Team Section Rebuild

Implement the hierarchical team layout with owner hero card and team grid.

### Story 6.1: Owner Feature Card
- Build full-width owner card with 2-column grid, hover border, and grayscale-to-color image treatment.
- Apply typography for name, role, specialty, and spacing per spec.
- Ensure responsive stacking on mobile/tablet.

### Story 6.2: Team Grid Layout
- Create 3-column grid for team members with hover elevation and consistent card styling.
- Use specified typography, roles, and specialties; stack vertically on mobile.
- Align margins/padding with section wrapper.

---

## Epic 7: Services Section Rebuild

Refactor services into categorized lists with clearer hierarchy.

### Story 7.1: Services Section Header & Categories
- Add section heading/subheading styling and introduce category labels (Herren — Asad, Herren — Standard).
- Include taglines and spacing per spec.
- Ensure anchor compatibility with navbar.

### Story 7.2: Service List Layout
- Implement grid for name/description vs. price with hover highlight and dividers.
- Style typography, price emphasis, and duration metadata.
- Support two category blocks rendered sequentially.

### Story 7.3: Services Mobile Adaptation
- Stack content on mobile; move price below description with left alignment.
- Adjust font sizes and spacing for small screens.
- Verify hover states degrade gracefully to tap interactions.

---

## Epic 8: Contact Section Refresh

Deliver the two-column Visit section with info and map embed.

### Story 8.1: Contact Info Column
- Build Asphalt info card with address, contact, hours blocks, and CTA link.
- Apply typography, labels, and spacing per spec; ensure tel/mailto links.
- Add intro copy and ensure WCAG contrast.

### Story 8.2: Map Embed Container
- Create map container with border, radius, aspect ratio, and grayscale/brightness filters.
- Provide iframe or static placeholder with responsive fit.
- Stack below info on mobile while retaining padding and radius.

---

_Run sprint-planning workflow after story creation to generate tracking and statuses._
