# Design System — Manish Gupta Portfolio

> Grounded in `ui-ux-pro-max` (`dark-mode-oled` + `editorial-grid-magazine` + bold typographic variance 8/10, motion 7/10, spacious density 3/10).

## 1. Visual Direction
Deep obsidian near-black editorial aesthetic inspired by award-winning creative studios and precision software engineering portfolios. High-contrast warm bone-white typography, subtle hairline dividers, asymmetrical compositions, oversized editorial type, and selective fiery orange-to-red accents. Zero purple/blue AI gradients, zero glassmorphic bloat, zero repetitive pill clouds.

## 2. Color Tokens
| Token | Hex / Value | Role |
|---|---|---|
| `void` | `#060606` | Deepest canvas (hero accents, footer base) |
| `obsidian` | `#0A0A0A` | Primary page background |
| `charcoal` | `#111111` | Secondary alternating section background |
| `surface` | `#161616` | Elevated card / input surface |
| `surface-hover` | `#1D1D1D` | Active / hovered surface |
| `ink` | `#F4F2ED` | Primary text (~17.5:1 on `#0A0A0A`) |
| `stone` | `#A8A49C` | Secondary body copy (~7.7:1 on `#0A0A0A`) |
| `ash` | `#8F8B84` | Metadata, mono labels (~5.6:1 on `#0A0A0A`) |
| `ember` | `#FF5722` | Primary accent orange |
| `flame` | `#E53017` | Fiery red gradient stop |
| `amber` | `#F5A623` | Subtle warm amber accent |
| `line` | `rgba(255, 255, 255, 0.08)` | Subtle hairline dividers |
| `line-strong` | `rgba(255, 255, 255, 0.16)` | Interactive / focused borders |

Gradient: `linear-gradient(135deg, #FF7A18 0%, #FF5018 52%, #DC2616 100%)`. Used selectively on key headline italics, progress bar, and primary focus accents.

## 3. Typography
- **Display / Headings**: `Space Grotesk` (500–700, tracking `-0.03em` to `-0.04em`)
- **Editorial Accent**: `Instrument Serif` (italic 400 — selective emphasis words & pull quotes)
- **Body**: `Inter` (400–600, line-height `1.65`)
- **Technical / Index / Meta**: `JetBrains Mono` (400–500, uppercase tracking `0.08em–0.14em`, `tabular-nums`)

## 4. Layout & Geometry
- Max content width: `1440px` (`max-w-[1440px]`)
- Gutters: `px-5 sm:px-8 lg:px-12 xl:px-16`
- Sharp architectural radii: `0px` to `4px` on structural containers, cards, media frames, inputs, and buttons. No bloated `rounded-3xl` card grids.
- Hairline horizontal rules (`border-t border-white/[0.08]`) establish rhythm between sections.

## 5. Motion Principles
- Canonical tokens in `src/lib/motion.ts` (`MOTION_EASE`, `MOTION_DURATION`, `MOTION_SPRING`, `VIEWPORT_ONCE`) and CSS variables in `src/index.css`
- Primary easing: `[0.22, 1, 0.36, 1]` (crisp editorial deceleration); GPU-composited `transform` and `opacity` only
- Top viewport scroll progress bar via `useScroll` + `useSpring` (direct `scrollYProgress` under reduced motion)
- Zero scroll event listeners for threshold UI (`IntersectionObserver` sentinels for `Navbar` and `ScrollToTopButton`)
- Scroll-triggered reveals with `viewport={{ once: true, amount: 0.12 }}`
- Respects `prefers-reduced-motion` globally via `<MotionConfig reducedMotion="user">`, CSS `@media (prefers-reduced-motion: reduce)`, and JS guards for parallax, marquee RAF, and smooth scrolling
- Full standards documented in `docs/DESIGN_SYSTEM.md`, `docs/TECHNICAL_REQUIREMENTS.md`, and `docs/WEBSITE_STRATEGY.md`

## 6. Accessibility
- All normal text contrast ≥ 4.5:1 against dark surfaces
- Visible 2px `#FF5722` focus outlines for keyboard users
- Semantic landmarks, single `h1` per route, descriptive `alt` attributes, labeled form controls

## 7. Copywriting Rules
- Do NOT use em-dashes (`—`) or dash separators (` - `) in visible website copy, headlines, descriptions, or metadata. Use commas, periods, colons, or concise rephrasing instead.
- Keep copy direct, human, and grounded in verified project facts.
