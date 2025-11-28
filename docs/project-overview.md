# TopSalon - Project Overview

## Executive Summary

TopSalon is a barbershop booking website featuring a single-page landing experience. Built with Next.js 15 and React 19, the site showcases a "Gilded Noir" aesthetic with precise brand guidelines and a booking-first user flow.

**Project Type:** Frontend Web Application (Landing Page)
**Architecture:** Single Page Application (SPA)
**Repository Structure:** Monolith
**Primary Purpose:** Barbershop service showcase and booking interface

## Technology Stack

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Framework** | Next.js | 15.5.4 | React framework with App Router |
| **UI Library** | React | 19.1.0 | Component-based UI |
| **Language** | TypeScript | 5.x | Type-safe development |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS framework |
| **Animation** | Framer Motion | 12.23.22 | Declarative animations |
| **Animation** | GSAP | 3.13.0 | Timeline-based animations |
| **Icons** | Tabler Icons React | 3.35.0 | Icon library |
| **Icons** | Lucide React | 0.544.0 | Additional icon set |
| **Utilities** | clsx, tailwind-merge | Latest | Class name utilities |
| **Build Tool** | Turbopack | (bundled) | Fast bundler via Next.js |

## Architecture Classification

**Pattern:** Component-Based Architecture with Next.js App Router

- **Routing:** File-system based routing (`src/app/`)
- **Rendering:** React Server Components (RSC) with client components for interactivity
- **Styling:** CSS-in-JS via Tailwind with custom utility classes (ts-* prefix)
- **State:** Local component state (no global state management)
- **Data:** Static mock data (no backend/database)

## Project Structure

```
topsalonreact/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Main landing page
│   │   ├── layout.tsx    # Root layout with fonts
│   │   ├── globals.css   # Design tokens and utility classes
│   │   └── demo/         # Demo page
│   ├── components/       # Reusable React components
│   │   ├── ui/           # Base UI components
│   │   ├── mvpblocks/    # Layout blocks (BentoGrid)
│   │   └── blocks/       # Feature blocks
│   └── lib/              # Utility functions
├── public/
│   └── TopSalonMedia/    # Images and media assets
├── CLAUDE.md             # AI assistant guidance
├── AGENTS.md             # Engineering conventions
├── DesignIntructions.md  # Visual design system
└── package.json          # Dependencies
```

## Design System

**Brand:** Gilded Noir Aesthetic

**Color Palette:**
- **Shear Red** (`#B4202A`) - Primary accent for CTAs and interactive elements
- **Deep Maroon** (`#8F1A22`) - Pressed/active states
- **Brass** (`#C6A15B`) - Optional foil details (≤5% usage)
- **Obsidian** (`#0B0B0C`) - Primary background
- **Asphalt** (`#2A2A2C`) - Surface background
- **Bone** (`#F4F1EA`) - Primary text
- **Fade Gray** (`#8E8E92`) - Secondary text

**Typography:**
- Display (H1-H2): Cormorant Garamond
- Signage (labels/nav): Oswald
- Body: Inter
- All fonts loaded via `next/font` with `display: swap`

**Spacing:** 8pt grid system (4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120)

## Key Features

1. **Hero Section** - FlipWords animation with primary CTA
2. **Trust Signals** - Before/after comparison sliders
3. **Gallery** - BentoGrid with images and video
4. **Services** - 4 service cards with pricing and booking CTAs
5. **Testimonials** - 3-column customer reviews
6. **Team** - Barber profiles
7. **Scheduler** - Keyboard-accessible booking grid
8. **Visit** - Location, hours, and map

## Development

**Prerequisites:**
- Node.js 20+
- npm/yarn/pnpm

**Commands:**
```bash
npm run dev    # Development server (localhost:3000)
npm run build  # Production build
npm start      # Run production server
```

**Path Aliases:**
- `@/*` maps to `./src/*`

## Quality Standards

- TypeScript strict mode enabled
- WCAG AA compliance (≥4.5:1 contrast)
- Tap targets ≥44px
- Keyboard navigation support
- `prefers-reduced-motion` respected
- Focus rings always visible (3px Shear Red)

## Links to Detailed Documentation

- [Source Tree Analysis](./source-tree-analysis.md)
- [Component Inventory](./component-inventory.md) _(To be generated)_
- [Development Guide](./development-guide.md) _(To be generated)_

## Existing Documentation

- [CLAUDE.md](../topsalonreact/CLAUDE.md) - AI assistant guidance with architecture and conventions
- [AGENTS.md](../topsalonreact/AGENTS.md) - Engineering conventions and component contracts
- [DesignIntructions.md](../topsalonreact/DesignIntructions.md) - Complete visual design system
- [README.md](../topsalonreact/README.md) - Getting started guide
