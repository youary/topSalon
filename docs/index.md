# TopSalon - Project Documentation Index

> **Quick Scan Documentation** - Generated on 2025-11-07
> This is a pattern-based analysis. For deeper component/API documentation, run a Deep or Exhaustive scan.

## Project Overview

- **Type:** Monolith (single frontend application)
- **Primary Language:** TypeScript
- **Framework:** Next.js 15 (App Router)
- **Architecture:** Component-Based SPA
- **Purpose:** Barbershop booking landing page

## Quick Reference

**Tech Stack:**
- Next.js 15.5.4 + React 19.1.0
- TypeScript 5.x (strict mode)
- Tailwind CSS 4.x
- Framer Motion 12.23.22 + GSAP 3.13.0

**Entry Point:** `src/app/page.tsx`

**Architecture Pattern:** Component-based with Next.js App Router (RSC + Client Components)

**Design System:** "Gilded Noir" aesthetic with custom utility classes (`.ts-*` prefix)

## Generated Documentation

- [Project Overview](./project-overview.md) - Executive summary, tech stack, and key features
- [Source Tree Analysis](./source-tree-analysis.md) - Annotated directory structure and entry points
- [Component Inventory](./component-inventory.md) _(To be generated)_
- [Development Guide](./development-guide.md) _(To be generated)_

## Existing Documentation

The project has excellent existing documentation:

- **[CLAUDE.md](../topsalonreact/CLAUDE.md)** - Comprehensive AI assistant guidance
  - Project overview and architecture
  - Design system rules and tokens
  - Component contracts and behavioral rules
  - Quality gates and accessibility requirements

- **[DesignIntructions.md](../topsalonreact/DesignIntructions.md)** - Complete visual design system
  - Gilded Noir brand guidelines
  - Color palette, typography, and spacing
  - Animation primitives and motion patterns

- **[AGENTS.md](../topsalonreact/AGENTS.md)** - Engineering conventions
  - Component contracts (TypeScript interfaces)
  - Build and CI rules
  - Code style guidelines

- **[README.md](../topsalonreact/README.md)** - Getting started guide
  - Development commands
  - Next.js resources

## Project Structure at a Glance

```
topsalonreact/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Main landing page
│   │   ├── layout.tsx    # Root layout with fonts
│   │   └── globals.css   # Design tokens (CSS variables)
│   ├── components/       # 7 reusable components
│   │   ├── ui/           # Base UI components
│   │   └── mvpblocks/    # Layout blocks
│   └── lib/              # Utilities
├── public/TopSalonMedia/ # Image assets
├── CLAUDE.md             # ⭐ Start here for architecture
├── DesignIntructions.md  # ⭐ Design system reference
└── AGENTS.md             # ⭐ Component contracts
```

## Getting Started

### For Development

```bash
cd topsalonreact
npm run dev    # Start dev server at localhost:3000
npm run build  # Production build
npm start      # Run production server
```

### For AI-Assisted Development

1. **Read CLAUDE.md first** - Complete context about architecture, design system, and conventions
2. **Reference DesignIntructions.md** - For all visual design decisions (colors, typography, spacing)
3. **Check AGENTS.md** - For component interface contracts and TypeScript types
4. **Use this index** - For quick navigation to project structure

### For Planning New Features (Brownfield PRD)

When creating a PRD for new features:

1. **Primary Reference:** `CLAUDE.md` (comprehensive architecture and design context)
2. **Design Constraints:** `DesignIntructions.md` (Gilded Noir brand guidelines)
3. **Component Contracts:** `AGENTS.md` (existing interfaces and conventions)
4. **Project Structure:** [Source Tree Analysis](./source-tree-analysis.md)
5. **Tech Stack Details:** [Project Overview](./project-overview.md)

## Key Design Principles

From the existing documentation:

✅ **Single source of truth:** `src/app/globals.css` for all design tokens
✅ **No hardcoding:** Always use CSS variables and design tokens
✅ **Accessibility first:** WCAG AA compliance (≥4.5:1 contrast), keyboard nav
✅ **One primary CTA:** Per viewport maximum
✅ **Gilded Noir palette:** Shear Red for interactive, Brass ≤5% usage
✅ **8pt grid:** All spacing from design system
✅ **Motion respect:** Honor `prefers-reduced-motion`

## Component Inventory (Quick Scan)

Discovered 7 main components:

1. **top-salon-navbar** - Main navigation
2. **crest-icon** - Brand logo SVG
3. **flip-words** - Animated hero text
4. **before-after-slider** - Image comparison
5. **testimonials-marquee** - Scrolling reviews
6. **bento-grid-1** - Gallery layout
7. **resizable-navbar** - Responsive navbar variant

_For detailed component documentation with props and usage, run a Deep Scan._

## Quality Standards

- ✅ TypeScript strict mode
- ✅ WCAG AA compliance
- ✅ Focus rings always visible
- ✅ Keyboard navigation
- ✅ Tap targets ≥44px
- ✅ Motion preferences respected

## Limitations of Quick Scan

This quick scan provides:
- ✅ Project structure and classification
- ✅ Technology stack identification
- ✅ File organization and entry points
- ✅ Links to existing documentation

For more detailed analysis, run:
- **Deep Scan** - Component props, API patterns, data models
- **Exhaustive Scan** - Complete codebase analysis with all file contents

## Next Steps

- Review [Project Overview](./project-overview.md) for tech stack details
- Explore [Source Tree Analysis](./source-tree-analysis.md) for file organization
- Read existing docs (CLAUDE.md, DesignIntructions.md) for design system
- Run workflow-init to plan new features with brownfield PRD workflow

---

**Scan Details:**
- Mode: Initial Quick Scan
- Date: 2025-11-07
- Files analyzed: 11 TypeScript files, 4 documentation files
- Components discovered: 7
- Assets found: 20+ images
