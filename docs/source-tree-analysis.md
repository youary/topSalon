# TopSalon - Source Tree Analysis

## Directory Structure

```
topsalonreact/
├── src/                          # Application source code
│   ├── app/                      # Next.js App Router (pages and layouts)
│   │   ├── page.tsx              # 🎯 Main landing page entry point
│   │   ├── layout.tsx            # Root layout with font configuration
│   │   ├── globals.css           # 🎨 Design tokens, CSS variables, utility classes
│   │   ├── favicon.ico           # Site favicon
│   │   └── demo/                 # Demo/testing page
│   │       └── page.tsx          # Demo page component
│   │
│   ├── components/               # Reusable React components
│   │   ├── top-salon-navbar.tsx  # Main navigation component
│   │   ├── crest-icon.tsx        # Brand logo/crest SVG component
│   │   ├── flip-words.tsx        # Animated word rotation effect
│   │   ├── before-after-slider.tsx # Image comparison slider
│   │   ├── testimonials-marquee.tsx # Scrolling testimonials
│   │   │
│   │   ├── ui/                   # Base UI components
│   │   │   └── resizable-navbar.tsx # Responsive navbar variant
│   │   │
│   │   ├── mvpblocks/            # Layout block components
│   │   │   └── bento-grid-1.tsx  # Gallery grid layout
│   │   │
│   │   └── blocks/               # Feature block components (empty)
│   │
│   └── lib/                      # Utility functions and helpers
│       └── utils.ts              # Class name utilities (cn helper)
│
├── public/                       # Static assets (served at root)
│   ├── TopSalonMedia/            # Media assets directory
│   │   ├── TopSalonPics/         # Image gallery (barber work photos)
│   │   └── [videos/other media]  # Additional media files
│   └── [other static files]
│
├── node_modules/                 # Dependencies (managed by npm)
│
├── .next/                        # Next.js build output (generated)
│
├── .git/                         # Git repository
│
├── .claude/                      # Claude Code configuration
│
├── Configuration Files:
├── package.json                  # Dependencies and scripts
├── package-lock.json             # Dependency lock file
├── next.config.ts                # Next.js configuration (image domains)
├── tsconfig.json                 # TypeScript configuration (strict mode, paths)
├── postcss.config.mjs            # PostCSS configuration
├── components.json               # Component configuration
├── next-env.d.ts                 # Next.js TypeScript definitions
├── tsconfig.tsbuildinfo          # TypeScript incremental build cache
│
├── Documentation:
├── README.md                     # Getting started guide
├── CLAUDE.md                     # AI assistant guidance and conventions
├── AGENTS.md                     # Engineering conventions
└── DesignIntructions.md          # Visual design system and brand guidelines
```

## Critical Directories Explained

### `/src/app/` - Application Pages

**Purpose:** Next.js App Router pages and layouts

- **`page.tsx`** - Main entry point, contains entire landing page with all sections
- **`layout.tsx`** - Root layout that loads fonts (Cormorant Garamond, Oswald, Inter)
- **`globals.css`** - Single source of truth for design tokens:
  - CSS variables for colors, spacing, shadows, borders
  - Custom utility classes (`.ts-*` prefix)
  - Tailwind base styles

### `/src/components/` - React Components

**Purpose:** Reusable UI components organized by type

**Top-level Components:**
- `top-salon-navbar.tsx` - Main navigation with links and branding
- `crest-icon.tsx` - SVG brand logo component
- `flip-words.tsx` - Hero section animated text effect
- `before-after-slider.tsx` - Interactive image comparison with drag handle
- `testimonials-marquee.tsx` - Auto-scrolling customer reviews

**Subdirectories:**
- `ui/` - Base UI components (navbar variants)
- `mvpblocks/` - Layout components (BentoGrid for gallery)
- `blocks/` - Empty (reserved for feature blocks)

### `/src/lib/` - Utilities

**Purpose:** Helper functions and shared utilities

- `utils.ts` - Class name utility functions (uses `clsx` and `tailwind-merge`)

### `/public/TopSalonMedia/` - Media Assets

**Purpose:** Static image and video assets

- **TopSalonPics/** - Before/after photos, gallery images, barber work showcase
- Served directly at `/TopSalonMedia/TopSalonPics/[filename]`
- Remote images also allowed from `images.unsplash.com` (see `next.config.ts`)

## Entry Points

**Main Application Entry:**
- `/src/app/page.tsx` - Landing page (default route `/`)

**Layout Entry:**
- `/src/app/layout.tsx` - Root layout wrapping all pages

**Demo Entry:**
- `/src/app/demo/page.tsx` - Demo/testing page (route `/demo`)

## Component Dependencies

```
page.tsx (Landing Page)
├── TopSalonNavbar (from components/)
├── FlipWords (from components/)
├── BeforeAfterSlider (from components/)
├── BentoGrid1 (from components/mvpblocks/)
├── TestimonialsMarquee (from components/)
└── CrestIcon (from components/)

layout.tsx (Root Layout)
├── Cormorant_Garamond (next/font/google)
├── Oswald (next/font/google)
└── Inter (next/font/google)
```

## File Count Summary

- **TypeScript/React files:** 11 (`.tsx`, `.ts`)
- **Components:** 7 main components
- **Pages:** 2 (main + demo)
- **Configuration files:** 8+
- **Documentation files:** 4 (README, CLAUDE, AGENTS, DesignIntructions)
- **Media assets:** 20+ images in public/

## Integration Points

**External Services:**
- **Unsplash Images** - Remote image CDN (configured in `next.config.ts`)

**Internal Integration:**
- All components import from `@/*` (path alias to `src/`)
- Styling via Tailwind + custom `.ts-*` classes from `globals.css`
- Font loading centralized in `layout.tsx`

## Build Artifacts (Generated)

- `.next/` - Next.js build output and cache
- `tsconfig.tsbuildinfo` - TypeScript incremental build info
- `node_modules/` - Installed dependencies

## Notes for AI Development

- **Single source of truth:** `src/app/globals.css` for all design tokens
- **No backend:** All data is static/mocked in `page.tsx`
- **No API routes:** Pure frontend application
- **No database:** No data persistence layer
- **Component prefix:** Custom utility classes use `ts-*` prefix
- **Strict TypeScript:** All files use strict mode
- **Font optimization:** All fonts loaded via `next/font` for performance
