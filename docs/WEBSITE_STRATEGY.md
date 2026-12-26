# Website Strategy — Motion, UX & Conversion

> Strategic guidelines explaining how visual hierarchy, motion restraint, and responsive performance support clarity, trust, and conversions across the Manish Gupta Portfolio. Grounded in [IA.md](file:///Users/manishgupta/Projects/personal-projects/portfolio/design-system/manish-gupta-portfolio/IA.md) and [MASTER.md](file:///Users/manishgupta/Projects/personal-projects/portfolio/design-system/manish-gupta-portfolio/MASTER.md).

## 1. Strategic Objective
Convert qualified visitors (startup founders, hiring managers, and SMB decision-makers) into inquiries by demonstrating senior engineering taste through clarity, speed, and restraint—never through flashy, heavy gimmicks.

## 2. Role of Motion in Brand Positioning
- **Feels engineered, not noisy**: Every movement follows a single editorial deceleration curve (`cubic-bezier(0.22, 1, 0.36, 1)`) so the entire site feels cohesive and intentionally crafted.
- **Supports scanning**: Subtle card hover lifts, active underline indicators, and instant opacity fades guide attention to interactive states (projects, filters, CTAs, FAQ answers) without blocking content.
- **Protects perceived speed**:
  - Above-the-fold hero content settles within `~0.75s` without layout-thrashing animations (no `letter-spacing` animations on load).
  - Below-the-fold copy remains immediately readable rather than gated behind long, sluggish scroll choreography.
  - Featured work cards stagger briskly (`80ms` apart, `28px` vertical rise) so mobile users swiping horizontally never encounter invisible cards.
- **Conserves device battery & CPU**: Background tabs and offscreen hero components stop all animation loops automatically via `IntersectionObserver` and `visibilitychange`.

## 3. Core User Flows & Motion Roles
| Route / Flow | Primary Goal | Motion Role |
|---|---|---|
| `/` Hero | Establish identity, services, and CTA immediately | Fast GPU entrance (`opacity` + `transform`), subtle desktop-only mouse parallax, calm continuous tool marquee paused on hover/offscreen |
| `/` Selected Work | Showcase 4 featured builds cleanly | One-shot staggered settle (`y: 28 → 0`, `scale: 1.04 → 1`), crisp hover lift and arrow reveal |
| `/` & `/services` FAQ | Resolve pricing/timeline/process objections | Instant-feeling CSS Grid row expand/collapse (`280ms`, zero layout jitter) |
| `/projects` Archive | Browse editorial spreads or tabular index | Shared `layoutId` filter underline, quick `opacity` switch between Editorial and Index views, smooth desktop preview crossfade |
| `/project/:id` Case Study | Deep technical evaluation | Zero-flicker `opacity` gallery switching, immediate scannable typography |
| `/blogs` & `/blog/:id` | Demonstrate practical engineering judgment | Minimal distraction, calm hover scrim fade on lead image, clean reading progress bar |
| `/contact` | Convert inquiry smoothly | Zero distracting movement around form inputs; clear inline validation and accessible error summary |

## 4. Accessibility & Device Consistency
- Desktop, tablet, and mobile receive the same visual quality while respecting hardware realities:
  - Pointer parallax only runs on desktop mouse pointers (`pointerType === 'mouse'`).
  - Horizontal snap scrolling on mobile work cards avoids cramping 4 columns on narrow viewports.
  - Reduced-motion users get instant transitions, static hero framing, static availability badge, and a manually scrollable tool strip.

## 5. Known Content / Routing Follow-Ups
- `FeaturedWorkCards.tsx`: `urban-logic` links to `/project/urbanlogic-cms`, while `manakflow`, `lakshmi-novelty-wholesale`, and `rajhans-hub` link to `/projects` until dedicated case-study entries are authored.
