# TopSalon UX Design Specification

_Created on 2025-11-16 by JJ_
_Generated using BMad Method - Create UX Design Workflow v1.0_

---

## Executive Summary

TopSalon is a barbershop website that lets quality craftsmanship speak for itself. The site serves customers seeking a trustworthy barber with proven skill, enabling them to see quality work, feel confident in the expertise, and easily contact the shop through multiple channels (phone, Instagram DM, WhatsApp).

**Core Experience:** Quality work stands out - let the craftsmanship be the hero
**Primary Action:** Easy, always-visible contact options for booking
**Desired Emotions:** Welcomed, at ease, confident in expertise, excited to visit, respected and valued
**Design Philosophy:** Confident minimalism - professional quality that doesn't need to shout

**Key Issues with Current Design:**
- Typography (ornate Cormorant Garamond) feels decorative/theatrical rather than professional
- Colors are fine but utilization is cluttered rather than clean
- Hero section doesn't create immediate welcoming feel
- Too much visual noise competing for attention

**Inspiration:** FreshCut Barbershop's clean typography, spacious layout, and welcoming hero section

---

## 1. Design System Foundation

### 1.1 Design System Choice

**Selected System:** shadcn/ui

**Rationale:**
- Modern, Tailwind-based components align perfectly with existing Next.js 15 + Tailwind CSS 4 stack
- Clean, minimal aesthetic matches the FreshCut-inspired direction
- Highly customizable - easy to swap typography and adjust color utilization
- ~50+ accessible components (buttons, forms, cards, dialogs, navigation)
- WCAG AA compliant out of the box
- Full control over styling while maintaining consistency

**What shadcn/ui Provides:**
- Pre-built accessible components (Button, Card, Dialog, Form, Input, Navigation, etc.)
- Consistent interaction patterns (hover states, focus rings, transitions)
- Responsive behavior built-in
- Dark mode support (relevant since we're keeping dark palette)
- Copy-paste component model (components live in your codebase, not node_modules)

**Customization Needed:**
- Typography: Replace default fonts with clean sans-serif system (Open Sans/Montserrat style)
- Color tokens: Refine how Shear Red and dark palette are applied (cleaner utilization)
- Spacing: Maintain 8pt grid but with more breathing room
- Custom components: Hero section, Before/After slider, Gallery grid (these are unique to TopSalon)

---

## 2. Core User Experience

### 2.1 Defining Experience

{{core_experience}}

### 2.2 Novel UX Patterns

{{novel_ux_patterns}}

---

## 3. Visual Foundation

### 3.1 Color System - Clean Utilization

**Philosophy:** Same sophisticated dark palette, cleaner application. Less visual noise, let quality work speak.

**Primary Palette:**
- **Shear Red** (#B4202A) - Primary accent for CTAs, links, hover states. Use sparingly for maximum impact.
- **Obsidian** (#0B0B0C) - Primary background. Creates sophisticated, confident base.
- **Asphalt** (#2A2A2C) - Cards, panels, elevated surfaces. Subtle depth without harsh contrast.
- **Bone** (#F4F1EA) - Headings, important text. Warm white, easier on eyes than pure white.
- **Fade Gray** (#8E8E92) - Body text, descriptions. Readable without competing.

**Removed from Active Use:**
- **Brass** (#C6A15B) - Dropped. Too decorative, added visual noise. Red accent is sufficient.

**Semantic Colors:**
- Success: #22C55E (confirmations, availability)
- Warning: #F59E0B (limited availability alerts)
- Error: #EF4444 (form validation errors)

**Key Changes from Current:**
- Single accent color (Red only, not Red + Brass)
- More generous use of Asphalt for surface elevation
- Fade Gray for body text (not Bone everywhere)
- High contrast maintained for accessibility (WCAG AA: ≥4.5:1)

### 3.2 Typography System - Clean Modern

**Philosophy:** Bold, modern, welcoming. Professional without being theatrical.

**Font Families:**
- **Display (H1):** Open Sans - Bold (700), Uppercase, tight letter spacing
- **Headings (H2-H4):** Montserrat - Semibold (600), sentence case
- **Body Text:** Montserrat - Regular (400) / Medium (500)
- **Buttons/Labels:** Montserrat - Semibold (600), Uppercase, letter spacing
- **Monospace (if needed):** 'Courier New', monospace

**Type Scale:**
- H1: 48px (mobile: 32px)
- H2: 32px (mobile: 24px)
- H3: 24px (mobile: 20px)
- H4: 20px (mobile: 18px)
- Body: 16px
- Small: 14px
- Tiny: 12px

**Line Heights:**
- Headings: 1.1 - 1.2 (tight for impact)
- Body: 1.6 - 1.7 (comfortable reading)

**Font Weights:**
- Regular: 400 (body text)
- Medium: 500 (emphasis)
- Semibold: 600 (subheadings, buttons)
- Bold: 700 (H1, strong emphasis)

**Loading Strategy:**
- Google Fonts via next/font with display: swap
- Preload critical fonts for hero section
- Fallback: system-ui, sans-serif

**Why This Works:**
- Open Sans uppercase H1s create bold, confident hero sections (like FreshCut)
- Montserrat provides clean readability for all other content
- No decorative serifs competing for attention
- Professional without being cold

### 3.3 Spacing & Layout

**8pt Grid System:** 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120

**Key Principle:** More breathing room than current site
- Section padding: 80px (desktop) / 48px (mobile)
- Component spacing: 32px between major elements
- Card padding: 32px (current is too tight)
- Button padding: 12px vertical / 24px horizontal

**Layout Containers:**
- Max width: 1240px (FreshCut standard)
- Gutter: 24px (mobile) / 32px (desktop)

**Interactive Visualizations:**

- Color Theme Explorer: [ux-color-themes.html](./ux-color-themes.html)

---

## 4. Design Direction

### 4.1 Chosen Design Approach

**Selected Direction:** Direction 10 - TopSalon Hero (FreshCut-Inspired)

**Design Philosophy:**
- Confident, welcoming, editorial impact
- Quality craftsmanship speaks through bold typography and visual storytelling
- Minimal chrome - no visual clutter competing for attention
- Clean, modern aesthetic that lets the work quality shine

**Layout Structure:**
- **55/45 Split Canvas:** Left panel (55%) shows barbershop action/process, right panel (45%) features bold Shear Red (#cc2d30) background
- **Hero Typography:** "TOPSALON" set in ultra-condensed Didone serif (Playfair Display/Didot/Bodoni MT), spanning entire canvas width, crossing panel boundary
  - Font size: clamp(96px, 15vw, 220px)
  - Letter spacing: -0.045em (tight tracking)
  - Color: Bone (#f4f1ea)
  - Weight: 600
  - Text shadow for depth and legibility
- **Vertical Accent Text:** "Barbershop" rotated 90° along the terminal edge of the wordmark
  - Font size: clamp(12px, 1.2vw, 18px)
  - Letter spacing: 3px
  - Same serif family
  - Positioned right: -1.28em from main text

**Visual Elements:**
- **Left Panel:** Warm, skin-tone gradients with bokeh light effects (top-left) simulating shallow depth-of-field photography of barber at work
- **Right Panel:** Flat Shear Red background with centered inset frame (72% width, 4:3 aspect ratio) showcasing finished cut result
- **Inset Frame:** Gradient background suggesting tiled wall + dark cabinetry, subtle inner border detail

**Key Design Principles:**
- **High Contrast:** Didone serif provides dramatic thin/thick stroke contrast
- **Heroic Scale:** Typography commands attention, establishes brand confidence
- **Visual Storytelling:** Left (process) + Right (result) = complete narrative
- **Editorial Feel:** Magazine-quality layout, sophisticated and modern
- **Breathing Room:** Minimal elements allow hero to make maximum impact

**Why This Works for TopSalon:**
- Matches FreshCut's welcoming, professional aesthetic that inspired this redesign
- Bold typography (not ornate) conveys confidence without theatrics
- Clean utilization of colors - single accent (red), no visual noise
- Quality work is the hero - typography frames it, doesn't compete with it
- Modern editorial feel appeals to style-conscious customers
- Responsive: Adapts to vertical stack on mobile while maintaining impact

**Rationale:**
After exploring 10 design directions, Direction 10 best captures the desired emotional response: welcomed, at ease, confident in expertise, excited to visit. The FreshCut-inspired approach uses clean modern typography, generous whitespace, and visual storytelling to let TopSalon's quality craftsmanship speak for itself.

**Interactive Mockups:**

- Design Direction Showcase: [ux-design-directions.html](./ux-design-directions.html) (see Direction 10)

---

## 5. User Journey Flows

### 5.1 Navigation Structure

**Primary Navigation Bar**

**Position:** Fixed top, always visible, z-index: 1000
**Background:** rgba(11, 11, 12, 0.95) with backdrop-filter: blur(10px)
**Border Bottom:** 1px solid Asphalt (#2A2A2C)
**Height:** 72px (desktop), 64px (mobile)

**Layout (Desktop):**
```
[TOPSALON Logo]          [Gallery] [Team] [Services] [Contact]          [📞 BOOK NOW]
```

**Components:**

1. **Logo (Left):**
   - Text: "TOPSALON"
   - Font: Playfair Display, 600 weight
   - Size: 22px
   - Color: Bone (#F4F1EA)
   - Clickable: Returns to top of page

2. **Navigation Links (Center-Right):**
   - Links: Gallery | Team | Services | Contact (in that order)
   - Font: Montserrat, 500 weight
   - Size: 14px
   - Color: Fade Gray (#8E8E92)
   - Hover: Shear Red (#B4202A) with 0.2s transition
   - Text Transform: Uppercase
   - Letter Spacing: 0.5px
   - Gap: 32px between links
   - Active State: Shear Red color + 2px bottom border

3. **Book Now Button (Far Right):**
   - Text: "BOOK NOW"
   - Icon: 📞 (phone emoji or icon) positioned left of text
   - Background: Transparent
   - Border: 2px solid Shear Red (#B4202A)
   - Padding: 10px 24px
   - Font: Montserrat, 600 weight, 14px, uppercase
   - Color: Bone (#F4F1EA)
   - Border Radius: 6px
   - Hover State: Background fills with Shear Red, text becomes white
   - Transition: all 0.2s ease
   - Action: Opens booking modal (see below)

**Mobile Adaptation:**
- Logo remains visible (18px size)
- Nav links collapse into hamburger menu
- Book Now button remains visible (compact: just "BOOK" + icon)
- Hamburger menu: Dark overlay with full-screen menu
  - Links stacked vertically
  - Large touch targets (min 44px height)
  - Book Now CTA at bottom of menu

---

### 5.2 Booking Modal

**Trigger:** Click "BOOK NOW" button in navbar

**Modal Specifications:**

**Overlay:**
- Background: rgba(11, 11, 12, 0.85)
- Backdrop blur: 8px
- Click outside to close
- ESC key to close
- Fade in: 0.3s ease

**Modal Card:**
- Background: Asphalt (#2A2A2C)
- Border: 1px solid Fade Gray (#8E8E92) with 20% opacity
- Border Radius: 16px
- Max Width: 480px
- Padding: 40px
- Box Shadow: 0 24px 60px rgba(0,0,0,0.4)
- Centered vertically and horizontally

**Content Structure:**

1. **Header:**
   - Title: "Book Your Appointment"
   - Font: Montserrat, 600 weight, 24px
   - Color: Bone (#F4F1EA)
   - Margin Bottom: 12px

2. **Subtitle:**
   - Text: "Choose your preferred contact method"
   - Font: Montserrat, 400 weight, 16px
   - Color: Fade Gray (#8E8E92)
   - Margin Bottom: 32px

3. **Contact Options (3 Cards):**

   **Card Layout:** Stacked vertically, gap: 16px

   **Each Card:**
   - Background: Obsidian (#0B0B0C)
   - Border: 1px solid transparent
   - Border Radius: 12px
   - Padding: 24px
   - Cursor: pointer
   - Transition: all 0.2s ease
   - Hover: Border becomes Shear Red, transform: translateY(-2px)

   **Card A - Phone:**
   - Icon: 📞 (32px, Shear Red)
   - Label: "Call Us"
   - Value: "(555) 555-0100"
   - Font: Montserrat
   - Label: 12px uppercase, letter-spacing 1px, Fade Gray
   - Value: 18px, 600 weight, Bone
   - Action: tel: link or copy number to clipboard

   **Card B - Instagram:**
   - Icon: 📸 (32px, Shear Red)
   - Label: "Instagram DM"
   - Value: "@topsalon"
   - Action: Opens Instagram in new tab

   **Card C - WhatsApp:**
   - Icon: 💬 (32px, Shear Red)
   - Label: "WhatsApp"
   - Value: "Message Us"
   - Action: Opens WhatsApp chat in new tab

4. **Close Button:**
   - Position: Absolute top-right (16px, 16px)
   - Icon: × (close symbol)
   - Size: 32px × 32px
   - Color: Fade Gray, hover: Bone
   - Background: transparent
   - No border

**Accessibility:**
- Focus trap within modal when open
- Tab order: Close button → Phone → Instagram → WhatsApp → Close
- ARIA labels: "Booking options dialog"
- Screen reader announces modal opening
- All cards keyboard accessible (Enter/Space to activate)

**Copy-to-Clipboard Feedback:**
- When phone number clicked: Brief toast notification
- Toast: "Phone number copied!"
- Position: Bottom center of modal
- Duration: 2 seconds
- Background: Success green (#22C55E)

---

### 5.3 Critical User Paths

**Primary User Journey: Discover → Engage → Book**

**Path 1: Homepage Visitor → Booking**
1. User lands on hero section (sees "TOPSALON" wordmark, quality imagery)
2. User scrolls through gallery (impressed by work quality)
3. User clicks "BOOK NOW" in sticky navbar (always accessible)
4. Modal opens with 3 contact options
5. User selects preferred method (phone/Instagram/WhatsApp)
6. User initiates contact to book appointment

**Path 2: Returning Customer → Quick Book**
1. User arrives (knows TopSalon already)
2. User clicks "BOOK NOW" immediately from navbar
3. User selects familiar contact method
4. Appointment booked

**Path 3: Mobile Visitor → Browse → Book**
1. User lands on mobile hero (vertical stack, impactful)
2. User taps hamburger menu to explore
3. User browses Gallery/Services
4. User taps "BOOK" button (visible in header and menu)
5. Modal opens (mobile-optimized, full contact options)
6. User contacts via preferred method

---

## 6. Component Library

### 6.1 Page Sections

**Section Order:**
1. Hero (TOPSALON wordmark, 55/45 split)
2. Gallery (BentoGrid showcase)
3. Testimonials (Social proof marquee)
4. Team (Barber profiles)
5. Services (Offerings + pricing)
6. Contact (Location, hours, social)

---

#### 6.1.1 Gallery Section

**Structure:** Keep existing BentoGrid layout as-is (images/video in varied grid pattern)

**Section Header Update:**

**Container:**
- Max width: 1240px
- Padding: 80px 24px 64px (desktop), 64px 24px 48px (mobile)
- Text align: Center
- Background: Obsidian (#0B0B0C)

**Heading:**
- Text: "Our Work"
- Font: Playfair Display, 600 weight
- Size: 48px (desktop), 36px (mobile)
- Color: Bone (#F4F1EA)
- Letter spacing: -0.5px
- Margin bottom: 16px

**Subheading:**
- Text: "Quality speaks for itself"
- Font: Montserrat, 400 weight
- Size: 18px (desktop), 16px (mobile)
- Color: Fade Gray (#8E8E92)
- Margin bottom: 48px

**Selected Option:**
- Heading: "Our Work"
- Subheading: "Quality speaks for itself"
- Both centered with generous spacing

**Rationale:**
- Simple, confident heading matching hero's editorial tone
- "Our Work" is direct and unpretentious
- "Quality speaks for itself" reinforces the core brand promise without overselling
- Generous spacing lets the work be the focus
- Maintains existing BentoGrid functionality (no changes to grid/images)

---

#### 6.1.2 Testimonials Section

**Structure:** Keep current implementation as-is (TestimonialsMarquee component)

**Section Header:**
- Eyebrow: "Social proof"
- Heading: "Regulars keep us honest."
- Link: "Meet the barbers behind the hype →"

**Layout:**
- Horizontal scrolling marquee
- Two rows of testimonials
- Infinite loop animation
- Duration: 48 seconds per cycle

**Testimonial Cards:**
- Name + Quote + Star rating + Source (Google Reviews)
- Current styling maintained

**Positioning:**
- **Moved from:** After Services section
- **New position:** After Gallery section (before Team)

**Rationale for Move:**
- Gallery shows the work → Testimonials validate the quality
- Creates stronger narrative flow: See the cuts → Read the reactions → Meet the team → Choose your service
- Social proof immediately after visual proof reinforces trust
- Positions testimonials higher on page (better visibility)

**Note:** All current styling, animations, and content remain unchanged. Only the section order in the page has been adjusted.

---

#### 6.1.3 Team Section

**Section Header:**
- Heading: "Meet the Team"
- Subheading: "Master barbers bringing years of expertise"
- Styling: Same as Gallery section (Playfair Display heading, Montserrat subheading, centered)

**Layout Structure: Hierarchical Grid**

```
[      Owner Card (Asad) - Full Width      ]

[  Amelia  ] [  Mateo  ] [  Noor  ]
```

**Owner Profile Card (Top, Full Width):**

**Container:**
- Background: Asphalt (#2A2A2C)
- Border: 1px solid rgba(244,241,234,0.08)
- Border Radius: 16px
- Padding: 48px
- Max Width: 900px
- Margin: 0 auto 48px
- Display: Grid, 2 columns (40% image / 60% content) on desktop
- Hover: Border becomes Shear Red with 0.3s transition

**Image Section:**
- Image: /TopSalonMedia/TopSalonPics/profile_asad.png
- Aspect Ratio: 3/4
- Border Radius: 12px
- Object Fit: Cover
- Grayscale filter: 20% (subtle, maintains editorial feel)
- Hover: Grayscale 0% (full color on hover)

**Content Section:**
- **Name:** "Asad A."
  - Font: Playfair Display, 700 weight
  - Size: 32px
  - Color: Bone (#F4F1EA)
  - Margin bottom: 8px
- **Role:** "Founder · Master barber"
  - Font: Montserrat, 500 weight
  - Size: 14px
  - Color: Shear Red (#B4202A)
  - Text Transform: Uppercase
  - Letter Spacing: 1px
  - Margin bottom: 16px
- **Specialty:** "Leads advanced fade training and signature wet shaves."
  - Font: Montserrat, 400 weight
  - Size: 16px
  - Color: Fade Gray (#8E8E92)
  - Line Height: 1.6
  - Max Width: 400px

**Team Profile Cards (Bottom, 3 Columns):**

**Grid:**
- Display: Grid, 3 columns
- Gap: 24px
- Each card equal width
- Mobile: Stack vertically

**Each Card:**
- Background: Asphalt (#2A2A2C)
- Border: 1px solid transparent
- Border Radius: 12px
- Padding: 32px
- Text Align: Center
- Hover: Border becomes Shear Red, transform: translateY(-4px)
- Transition: all 0.2s ease

**Card Content:**
- **Name:** "Amelia Scott" / "Mateo Rivas" / "Noor Alvi"
  - Font: Playfair Display, 600 weight
  - Size: 24px
  - Color: Bone (#F4F1EA)
  - Margin bottom: 8px
- **Role:** "Master barber" / "Razor artist" / "Texture lead"
  - Font: Montserrat, 500 weight
  - Size: 12px
  - Color: Shear Red (#B4202A)
  - Text Transform: Uppercase
  - Letter Spacing: 1px
  - Margin bottom: 12px
- **Specialty:** "skin fade specialist" / "straight-razor virtuoso" / "curl pattern expert"
  - Font: Montserrat, 400 weight
  - Size: 14px
  - Color: Fade Gray (#8E8E92)
  - Line Height: 1.5

**Note:** Team member cards don't have images to maintain simplicity. Owner's photo is the hero element that establishes trust.

---

#### 6.1.4 Services Section

**Section Header:**
- Heading: "Services & Pricing"
- Subheading: "Choose your barber, find your service"
- Styling: Same as Gallery section (centered, Playfair + Montserrat)

**Layout Structure: Categorized Lists**

Two categories displayed sequentially:
1. Herren — Asad (owner's premium services)
2. Herren — Standard (team services)

**Category Container:**
- Max Width: 900px
- Margin: 0 auto 64px
- Padding: 0 24px

**Category Header:**
- **Label:** "Herren — Asad" or "Herren — Standard"
  - Font: Playfair Display, 600 weight
  - Size: 28px
  - Color: Bone (#F4F1EA)
  - Margin bottom: 8px
- **Tagline:**
  - Asad: "Founder-led sessions with elevated detailing and limited seats."
  - Standard: "Core services from the wider crew with the same sharp standards."
  - Font: Montserrat, 400 weight
  - Size: 16px
  - Color: Fade Gray (#8E8E92)
  - Margin bottom: 32px

**Service List:**
- Display: Flex column
- Gap: 16px between services
- Border Top: 1px solid Asphalt (#2A2A2C)
- Padding Top: 24px

**Each Service Item:**
- Display: Grid
- Grid Template Columns: 1fr auto
- Padding: 24px 0
- Border Bottom: 1px solid rgba(42,42,44,0.5)
- Align Items: Start
- Hover: Background rgba(42,42,44,0.3) with -8px margin, 8px padding (subtle highlight)
- Transition: all 0.2s ease

**Service Left (Name + Description):**
- **Name:**
  - Font: Montserrat, 600 weight
  - Size: 18px
  - Color: Bone (#F4F1EA)
  - Margin bottom: 8px
- **Description:**
  - Font: Montserrat, 400 weight
  - Size: 14px
  - Color: Fade Gray (#8E8E92)
  - Line Height: 1.6
  - Max Width: 600px
- **Duration** (if provided):
  - Font: Montserrat, 400 weight
  - Size: 12px
  - Color: Fade Gray (#8E8E92) with 60% opacity
  - Margin top: 4px

**Service Right (Price):**
- Font: Montserrat, 700 weight
- Size: 24px
- Color: Shear Red (#B4202A)
- Text Align: Right
- White Space: Nowrap

**Mobile Adaptation:**
- Service items stack vertically
- Price moves below description
- Text Align: Left for price
- Font Size: 20px for price

**Rationale:**
- Clean list layout emphasizes service details over visual decoration
- Two-column grid (service info / price) is scannable and clear
- Category separation makes it obvious which barber provides which service
- Hover states provide interactivity without clutter
- Generous spacing maintains editorial feel
- Shear Red prices draw attention without being aggressive

---

#### 6.1.5 Contact Section (Visit)

**Content to Keep:**
- Address: 142 Kingsley Yard, Old Market, Dublin 8
- Contact: Phone (+353 1 800 1234) + Email (hello@topsalon.ie)
- Hours: Mon-Sat schedule
- Map embed

**Section Header:**
- Heading: "Visit Us"
- Subheading: "Where blades meet brass" (keep this tagline, it's great)
- Styling: Same as other sections (Playfair + Montserrat, centered)

**Layout Structure: Two-Column Grid**

```
[   Left: Info   ]  [   Right: Map   ]
     40%                   60%
```

**Left Column (Info):**

**Container:**
- Padding: 48px 32px
- Background: Asphalt (#2A2A2C)
- Border Radius: 16px
- Display: Flex column
- Gap: 32px

**Intro Text:**
- Text: "Drop by our warehouse loft in the Old Market District. Parking is on-site, and we keep fresh espresso on tap."
- Font: Montserrat, 400 weight
- Size: 16px
- Color: Fade Gray (#8E8E92)
- Line Height: 1.6
- Margin bottom: 24px

**Info Sections:**

**Address Block:**
- **Label:** "Address"
  - Font: Montserrat, 600 weight
  - Size: 12px
  - Color: Shear Red (#B4202A)
  - Text Transform: Uppercase
  - Letter Spacing: 1px
  - Margin bottom: 8px
- **Value:** "142 Kingsley Yard, Old Market, Dublin 8"
  - Font: Montserrat, 400 weight
  - Size: 16px
  - Color: Bone (#F4F1EA)
  - Line Height: 1.5

**Contact Block:**
- **Label:** "Contact" (same styling as Address label)
- **Values:**
  - Phone: "+353 1 800 1234" (clickable tel: link)
  - Email: "hello@topsalon.ie" (clickable mailto: link)
  - Font: Montserrat, 400 weight
  - Size: 16px
  - Color: Bone (#F4F1EA)
  - Link Hover: Shear Red
  - Separator: " · " in Fade Gray

**Hours Block:**
- **Label:** "Hours" (same styling as Address label)
- **List:**
  - Each day/time pair on separate line
  - Display: Grid, 2 columns (day | time)
  - Gap: 12px between rows
  - Font: Montserrat, 400 weight
  - Size: 14px
  - Color: Fade Gray (#8E8E92)
  - Day: Left aligned
  - Time: Right aligned

**CTA:**
- Text: "Book before you arrive →"
- Styled as link (Shear Red, hover underline)
- Font: Montserrat, 500 weight, 14px

**Right Column (Map):**

**Container:**
- Border Radius: 16px
- Overflow: hidden
- Border: 1px solid rgba(244,241,234,0.08)
- Aspect Ratio: 4/3
- Background: Asphalt (#2A2A2C) (fallback while map loads)

**Map Embed:**
- Google Maps iframe or static image
- Width: 100%
- Height: 100%
- Object Fit: Cover
- Filter: Grayscale(30%) Brightness(0.9) (to match dark theme)

**Mobile Adaptation:**
- Stack vertically (info on top, map below)
- Info: Full width, maintain 32px padding
- Map: Full width, maintain 4/3 aspect ratio
- Both maintain border radius and styling

**Rationale:**
- Two-column layout balances info density with visual interest (map)
- Grouped information blocks (Address, Contact, Hours) are scannable
- Shear Red labels create visual hierarchy without clutter
- Map provides spatial context and confidence
- CTA reinforces booking action
- Clean Montserrat typography maintains editorial feel
- Generous spacing and padding match overall aesthetic

---

### 6.2 Component Strategy

**Design System:** shadcn/ui (Tailwind-based, accessible components)

**Core Components Needed:**

1. **Navigation Components:**
   - Navbar (fixed, transparent background with blur)
   - Modal (booking options dialog)
   - Mobile Menu (hamburger, full-screen overlay)

2. **UI Components (from shadcn/ui):**
   - Button (primary, outline, ghost variants)
   - Card (service cards, team cards, contact cards)
   - Dialog (booking modal)
   - Input (if adding forms later)
   - Link (styled with Shear Red hover)

3. **Custom Components (existing, keep as-is):**
   - BentoGrid (gallery layout)
   - TestimonialsMarquee (scrolling reviews)
   - Hero wordmark overlay (custom CSS)

4. **Layout Components:**
   - Section wrapper (consistent padding, max-width)
   - Container (1240px max-width, responsive padding)
   - Grid utilities (2-column, 3-column responsive)

**Component Principles:**
- **Consistency:** All buttons use same padding, border radius, hover states
- **Accessibility:** Focus states visible, keyboard navigation, ARIA labels
- **Responsiveness:** Mobile-first approach, stacks on small screens
- **Performance:** Lazy load images, optimize animations
- **Maintainability:** shadcn components live in codebase for easy customization

---

## 7. UX Pattern Decisions

### 7.1 Consistency Rules

**Typography Hierarchy:**
- H1: Playfair Display, 48px desktop / 36px mobile (section headings)
- H2: Playfair Display, 32px desktop / 24px mobile (subsection headings)
- H3: Montserrat, 24px (card titles)
- Body: Montserrat, 16px (all body text)
- Small: Montserrat, 14px (labels, captions)
- Tiny: Montserrat, 12px (metadata, durations)

**Color Usage Rules:**
- **Shear Red (#B4202A):** CTAs, prices, hover states, active links, labels
- **Bone (#F4F1EA):** Primary text, headings
- **Fade Gray (#8E8E92):** Body text, descriptions, secondary info
- **Obsidian (#0B0B0C):** Primary background
- **Asphalt (#2A2A2C):** Card backgrounds, elevated surfaces
- **Never use Brass** - removed from active palette (too decorative)

**Spacing System (8pt grid):**
- **4px:** Micro spacing (icon gaps)
- **8px:** Tight spacing (within components)
- **12px:** Compact spacing (list items)
- **16px:** Default spacing (between elements)
- **24px:** Comfortable spacing (card padding, gaps)
- **32px:** Section element spacing
- **48px:** Inter-section spacing (mobile)
- **64px:** Inter-section spacing (tablet)
- **80px:** Section padding (desktop)

**Interaction Patterns:**
- **Hover States:** All interactive elements have visible hover (color change or underline)
- **Focus States:** 3px Shear Red outline for keyboard navigation
- **Active States:** Slightly darker shade or transform
- **Transitions:** 0.2s ease for most interactions, 0.3s for modals
- **Loading States:** Skeleton screens or spinners in Shear Red

**Button Patterns:**
- **Primary CTA:** Solid Shear Red background, white text
- **Secondary CTA:** Outlined Shear Red border, transparent background
- **Text Link:** Bone color, Shear Red on hover, arrow icon →
- **Min Touch Target:** 44px height (accessibility)

**Card Patterns:**
- **Background:** Asphalt (#2A2A2C)
- **Border:** 1px solid rgba(244,241,234,0.08) default
- **Hover Border:** Shear Red
- **Border Radius:** 12-16px (consistent across all cards)
- **Padding:** 24-32px (depends on card size)
- **Shadow:** Subtle, 0 2px 8px rgba(0,0,0,0.2)

**Navigation Patterns:**
- **Fixed Position:** Always visible at top
- **Scroll Behavior:** Smooth scroll to anchors
- **Active State:** Current section highlighted in nav
- **Mobile:** Hamburger menu, full-screen overlay

---

## 8. Responsive Design & Accessibility

### 8.1 Responsive Strategy

**Breakpoints:**
- **Mobile:** 0-767px (single column, stacked layout)
- **Tablet:** 768-1023px (2 columns where appropriate)
- **Desktop:** 1024px+ (full multi-column layouts)
- **Large Desktop:** 1440px+ (max-width containers centered)

**Mobile-Specific Adaptations:**

**Navigation (Mobile):**
- Logo + Hamburger + BOOK button (compact)
- Full-screen menu overlay when opened
- Nav links stack vertically
- Touch-friendly targets (min 44px)

**Hero (Mobile):**
- 55/45 split becomes vertical stack
- Typography scales down (96px → 72px)
- Vertical text repositions to right edge
- Full-bleed on mobile (no side padding)

**Gallery (Mobile):**
- BentoGrid adapts to single column
- Maintains image aspect ratios
- Stacks all items vertically

**Testimonials (Mobile):**
- Marquee continues to scroll horizontally
- Cards remain same size for readability

**Team (Mobile):**
- Owner card switches to vertical layout (image on top, info below)
- 3 team cards stack vertically (1 column)

**Services (Mobile):**
- Service items stack (name/description/price all left-aligned)
- Price moves below description
- Categories maintain separation

**Contact (Mobile):**
- Info/Map stack vertically
- Info card full width
- Map maintains 4/3 aspect ratio

**General Mobile Rules:**
- Section padding: 48px top/bottom, 24px sides
- Headings scale down proportionally
- Touch targets minimum 44px
- Horizontal scrolling only for marquee
- No hover states (tap-based interactions)

### 8.2 Accessibility Strategy

**WCAG AA Compliance:**
- **Color Contrast:** ≥4.5:1 for normal text, ≥3:1 for large text
  - Bone on Obsidian: ✅ Pass
  - Shear Red on Obsidian: ✅ Pass (for large text/buttons)
  - Fade Gray on Obsidian: ✅ Pass
- **Focus Indicators:** 3px Shear Red outline, always visible
- **Keyboard Navigation:** All interactive elements accessible via Tab
- **Touch Targets:** Minimum 44x44px for all tappable elements

**Screen Reader Support:**
- **Semantic HTML:** Proper heading hierarchy (h1, h2, h3)
- **ARIA Labels:** All interactive elements labeled
- **Alt Text:** All images have descriptive alt attributes
- **Landmark Roles:** nav, main, section properly marked
- **Modal Accessibility:** Focus trap, ESC to close, announce on open

**Motion & Animation:**
- **Respect prefers-reduced-motion:** Disable animations for users who request it
- **No auto-play video with sound:** Videos muted by default
- **Pausable Animations:** Marquee can be paused (if user hovers)

**Form Accessibility (Booking Modal):**
- **Labels:** All form elements have visible labels
- **Error States:** Clear error messages with color + icon + text
- **Focus Management:** Tab order logical, focus returns after modal close
- **Screen Reader Announcements:** Modal state changes announced

**Content Accessibility:**
- **Clear Language:** Simple, direct copy (no jargon)
- **Readable Font Sizes:** Minimum 14px for body text
- **Line Height:** 1.5-1.7 for body text (comfortable reading)
- **Link Clarity:** Link text describes destination ("Book Now" not "Click Here")

---

## 9. Implementation Guidance

### 9.1 Completion Summary

**UX Design Specification Complete**

This document provides comprehensive guidance for implementing TopSalon's redesigned website with a FreshCut-inspired aesthetic. The design prioritizes:

1. **Confident Minimalism** - Quality speaks through clean typography and generous whitespace
2. **Welcoming Professionalism** - Modern editorial feel without being cold or theatrical
3. **Easy Booking Access** - Contact options always visible (phone, Instagram, WhatsApp)
4. **Visual Storytelling** - Hero → Gallery → Testimonials → Team → Services flow
5. **Accessibility First** - WCAG AA compliant, keyboard navigable, screen reader friendly

**Key Deliverables:**
- ✅ Design system choice (shadcn/ui)
- ✅ Visual foundation (Clean Modern typography, refined color utilization)
- ✅ Hero design (Direction 10 - TOPSALON wordmark)
- ✅ Navigation + booking modal specifications
- ✅ All 6 page sections designed with detailed specifications
- ✅ Component library strategy
- ✅ UX pattern consistency rules
- ✅ Responsive breakpoints and mobile adaptations
- ✅ Accessibility guidelines (WCAG AA)

**Next Steps:**
1. **Implementation:** Build with Next.js 15 + React 19 + Tailwind CSS 4 + shadcn/ui
2. **Content:** Replace placeholder images with actual TopSalon photos
3. **Testing:** Verify WCAG AA compliance, test keyboard navigation
4. **Launch:** Deploy and gather user feedback

**Design Philosophy Achieved:**
> "Quality speaks for itself - let the craftsmanship be the hero through bold typography and clean utilization of colors. Welcome customers with confidence, not decoration."

---

### 9.2 Design Handoff Checklist

**For Developers:**
- [ ] Install shadcn/ui components needed
- [ ] Set up Playfair Display + Montserrat fonts via next/font
- [ ] Configure Tailwind with custom color tokens
- [ ] Implement 8pt spacing system
- [ ] Build booking modal with focus trap
- [ ] Ensure all touch targets ≥44px
- [ ] Test keyboard navigation flow
- [ ] Run accessibility audit (axe DevTools)
- [ ] Verify WCAG AA contrast ratios
- [ ] Test responsive breakpoints
- [ ] Implement prefers-reduced-motion
- [ ] Optimize images (lazy loading, webp format)

**For Content Team:**
- [ ] Professional barbershop photos for hero panels
- [ ] High-quality gallery images (before/after shots)
- [ ] Owner (Asad) profile photo
- [ ] Update services/pricing if needed
- [ ] Verify contact information accuracy
- [ ] Collect additional testimonials if desired

**For QA:**
- [ ] Cross-browser testing (Chrome, Safari, Firefox, Edge)
- [ ] Mobile device testing (iOS Safari, Android Chrome)
- [ ] Keyboard-only navigation test
- [ ] Screen reader test (NVDA, JAWS, VoiceOver)
- [ ] Color contrast verification
- [ ] Performance audit (Lighthouse score)
- [ ] Booking modal functionality
- [ ] All links/CTAs working correctly

---

## Appendix

### Related Documents

- Product Requirements: `N/A (skipped)`
- Product Brief: `N/A`
- Brainstorming: `N/A`

### Core Interactive Deliverables

This UX Design Specification was created through visual collaboration:

- **Color Theme Visualizer**: docs/ux-color-themes.html
  - Interactive HTML showing all color theme options explored
  - Live UI component examples in each theme
  - Side-by-side comparison and semantic color usage

- **Design Direction Mockups**: docs/ux-design-directions.html
  - Interactive HTML with 6-8 complete design approaches
  - Full-screen mockups of key screens
  - Design philosophy and rationale for each direction

### Optional Enhancement Deliverables

_This section will be populated if additional UX artifacts are generated through follow-up workflows._

<!-- Additional deliverables added here by other workflows -->

### Next Steps & Follow-Up Workflows

This UX Design Specification can serve as input to:

- **Wireframe Generation Workflow** - Create detailed wireframes from user flows
- **Figma Design Workflow** - Generate Figma files via MCP integration
- **Interactive Prototype Workflow** - Build clickable HTML prototypes
- **Component Showcase Workflow** - Create interactive component library
- **AI Frontend Prompt Workflow** - Generate prompts for v0, Lovable, Bolt, etc.
- **Solution Architecture Workflow** - Define technical architecture with UX context

### Version History

| Date     | Version | Changes                         | Author        |
| -------- | ------- | ------------------------------- | ------------- |
| 2025-11-16 | 1.0     | Initial UX Design Specification | JJ |

---

_This UX Design Specification was created through collaborative design facilitation, not template generation. All decisions were made with user input and are documented with rationale._
