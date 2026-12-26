# Design System — Manish Gupta Portfolio

> Canonical reference for visual tokens, typography, layout geometry, and standardized motion rules. Aligned with [MASTER.md](file:///Users/manishgupta/Projects/personal-projects/portfolio/design-system/manish-gupta-portfolio/MASTER.md), [src/index.css](file:///Users/manishgupta/Projects/personal-projects/portfolio/src/index.css), [tailwind.config.js](file:///Users/manishgupta/Projects/personal-projects/portfolio/tailwind.config.js), and [src/lib/motion.ts](file:///Users/manishgupta/Projects/personal-projects/portfolio/src/lib/motion.ts).

## 1. Visual Direction
Deep obsidian near-black editorial aesthetic with high-contrast warm bone-white typography, subtle hairline dividers, asymmetrical compositions, oversized editorial type, and selective fiery orange-to-red accents. Avoid decorative glassmorphism bloat, repetitive pill clouds, and unrelated neon gradients.

## 2. Color Tokens
| Token | Hex / Value | Role |
|---|---|---|
| `void` | `#060606` (CSS var `#040404`) | Deepest canvas (hero, footer base) |
| `obsidian` | `#0A0A0A` (CSS var `#080808`) | Primary page background |
| `charcoal` | `#111111` (CSS var `#101010`) | Alternating section background |
| `surface` | `#161616` | Elevated card / input surface |
| `surface-hover` | `#1D1D1D` (CSS var `#1e1e1e`) | Hovered surface |
| `ink` | `#F4F2ED` | Primary text |
| `stone` | `#A8A49C` | Secondary body copy |
| `ash` | `#8F8B84` | Metadata, mono labels |
| `ember` | `#FF5722` | Primary accent orange |
| `flame` | `#E53017` (CSS var `#d92b12`) | Fiery red gradient stop |
| `amber` | `#F5A623` (CSS var `#f59e0b`) | Warm amber accent |
| `--border-hairline` | `rgba(255, 255, 255, 0.1)` | Hairline dividers |
| `--border-strong` | `rgba(255, 255, 255, 0.2)` | Interactive / focused borders |

Gradient: `linear-gradient(135deg, #ff7e21 0%, #f74b16 50%, #c8220d 100%)`.

## 3. Typography
- **Display / Headings**: `Space Grotesk` (`500–700`, tight tracking `-0.03em` to `-0.04em`)
- **Poster Wordmark**: `Barlow Condensed` (`700–800`)
- **Editorial Accent**: `Instrument Serif` (italic `400`, selective emphasis)
- **Body**: `Inter` (`400–600`, line-height `1.65`)
- **Technical / Meta / Index**: `JetBrains Mono` (`400–500`, uppercase tracking `0.08em–0.14em`, `tabular-nums`)

All Google Fonts load with `display=swap` to avoid invisible text flashes (FOIT).

## 4. Layout & Geometry
- Max content width: `1440px` (`max-w-[1440px]`)
- Gutters: `px-5 sm:px-8 lg:px-12 xl:px-16`
- Architectural radii (`0px–4px`) on core containers, buttons, and inputs; rounded-2xl / rounded-[24px] reserved for showcase feature cards and media plates.
- Horizontal hairline dividers (`border-white/[0.08]`) define section rhythm.

## 5. Motion Principles
1. **Purposeful over decorative**: Motion communicates hierarchy, continuity, and feedback (state change, navigation position, card focus). Do not animate static text blocks merely for spectacle.
2. **GPU-first compositing**: Animate `transform` and `opacity` wherever possible. Avoid animating layout properties (`height`, `width`, `top`, `left`, `letter-spacing`, `margin`, `padding`) and avoid expensive CSS `filter` transitions (`brightness`, `blur`) on hover.
3. **Calm editorial pacing**: Entrances decelerate smoothly without bounce or overshoot. Exits are faster than entrances.
4. **One-shot scroll reveals**: Scroll-triggered reveals trigger once (`viewport={{ once: true, amount: 0.12 }}`) so scrolling back up never causes distracting re-animation.
5. **Respect user motion preferences**: Every animation, transition, parallax offset, typing indicator, marquee loop, and smooth scroll respects `prefers-reduced-motion: reduce`.

## 6. Standardized Motion Tokens
Source of truth: [src/lib/motion.ts](file:///Users/manishgupta/Projects/personal-projects/portfolio/src/lib/motion.ts) and CSS variables in [src/index.css](file:///Users/manishgupta/Projects/personal-projects/portfolio/src/index.css).

### Easing Curves
| Token (JS / CSS) | Value | Usage |
|---|---|---|
| `MOTION_EASE.editorial` / `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary entrances, route fades, reveals, accordions, hover transforms |
| `MOTION_EASE.exit` / `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Fast dismissals and exits |

### Durations
| Token | JS (s) | CSS (ms) | Usage |
|---|---|---|---|
| `instant` | `0.15` | `150ms` | Micro feedback, button press states |
| `fast` | `0.2` | `180ms–200ms` | Filter underlines, gallery crossfades, scroll-to-top button, icon nudges |
| `base` | `0.26` | `260ms` | Route opacity fade, navbar surface transition, tab/view switches, mobile menu stagger |
| `slow` | `0.38` | `400ms` | Card hover lift/zoom, 404 hero reveal |
| `reveal` | `0.52` | `520ms` | Below-the-fold scroll reveals, hero side wings |
| `hero` | `0.68` | `680ms` | Above-the-fold hero portrait, glow, and wordmark entrance |

### Springs
| Token | Config | Usage |
|---|---|---|
| `MOTION_SPRING.progress` | `{ stiffness: 260, damping: 36, restDelta: 0.001 }` | Top reading progress line (`scaleX`) |
| `MOTION_SPRING.parallax` | `{ stiffness: 90, damping: 24, mass: 0.5 }` | Desktop mouse-tracked hero depth (disabled for reduced motion) |

## 7. Interaction Patterns
- **Route transitions**: `opacity` only (`0 → 1`, `260ms`, `editorial`). Avoid transforming `<main>` so nested `position: sticky` previews never shift containing blocks.
- **Navigation active indicator**: Framer `layoutId="nav-active-underline"` (`260ms`, `editorial`).
- **Filter tabs**: Framer `layoutId` underline (`200ms`, `editorial`) with `AnimatePresence mode="wait"` on view switches.
- **Image hover overlays**: Scale image with `transform: scale(1.03)` (`500ms`) and fade a lightweight dark scrim overlay (`opacity` `300ms`) instead of animating `filter: brightness(...)`.
- **Accordions (FAQ)**: CSS Grid row collapse (`grid-rows-[0fr]` ↔ `grid-rows-[1fr]`) combined with `opacity` (`280ms`, `editorial`), avoiding JS height measurement.
- **Hero marquee**: Single `requestAnimationFrame` loop with exponential hover deceleration, paused automatically offscreen (`IntersectionObserver`) and when the tab is hidden (`visibilitychange`). Under reduced motion, collapses to a horizontally scrollable single row without clones.
- **Loading state**: GPU `translate3d` sliding ember bar (`.page-loader-bar`), replaced by a static bar under reduced motion.

## 8. Accessibility Requirements
- Contrast ratio ≥ 4.5:1 for normal text on dark surfaces.
- Global `2px solid #FF5722` `:focus-visible` outlines.
- `<MotionConfig reducedMotion="user">` wraps the root app in `RootLayout`.
- CSS `@media (prefers-reduced-motion: reduce)` disables keyframe loops (`.animate-*`, `.hero-marquee-track`, `.hero-badge-caret-blink`, `.page-loader-bar`) and resets `scroll-behavior: auto`.
- Imperative animations (hero pointer parallax, marquee RAF, `window.scrollTo`) check `useReducedMotion()` / `getScrollBehavior()`.
