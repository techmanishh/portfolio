# Technical Requirements — Animation & Performance Standards

> Engineering standards for motion, scroll handling, image rendering, accessibility, and verification across the Manish Gupta Portfolio (`React 18` + `Vite` + `Tailwind CSS` + `Framer Motion`).

## 1. Core Stack
- **Framework**: React 18.3, TypeScript, Vite 6, React Router 6
- **Styling**: Tailwind CSS 3.4 + CSS custom properties in [src/index.css](file:///Users/manishgupta/Projects/personal-projects/portfolio/src/index.css)
- **Motion Library**: `framer-motion` v11 wrapped in `<MotionConfig reducedMotion="user">`
- **Build & Prerender**: `node generate-sitemap.js && tsc -b && vite build` (`react-snap` runs in `postbuild` outside Vercel)

## 2. Performance Standards
- **Target frame rate**: Maintain smooth 60 FPS on desktop, tablet, and mobile across all interactive transitions and continuous animations.
- **Compositor-only properties**:
  - Prefer `transform` (`translate3d`, `scale`, `rotate`) and `opacity`.
  - Do **not** animate `letter-spacing`, `height`, `width`, `top`, `left`, `margin`, or `padding` with JavaScript per frame.
  - Do **not** animate CSS `filter: brightness(...)` on image hovers; use a separate scrim overlay transitioning `opacity`.
  - Avoid blanket `transition-all` utility classes. Always list explicit properties (e.g., `transition-colors`, `transition-transform`, `transition-[transform,opacity]`).
- **`will-change` discipline**:
  - Reserve `will-change: transform` strictly for continuously moving tracks (`.hero-marquee-track`).
  - Do not leave permanent `will-change-transform` classes on grids of settled cards; let Framer Motion promote/demote GPU layers dynamically during animation.
- **Scroll listener elimination**:
  - Avoid continuous `window.addEventListener('scroll', ...)` listeners for boolean threshold checks.
  - Use `IntersectionObserver` sentinels rendered in [RootLayout.tsx](file:///Users/manishgupta/Projects/personal-projects/portfolio/src/layout/RootLayout.tsx):
    - `#nav-scroll-sentinel` (`24px`) drives `Navbar` scrolled surface state.
    - `#top-btn-scroll-sentinel` (`520px`) drives `ScrollToTopButton` visibility.
  - Fallback scroll listeners (only when `IntersectionObserver` is unavailable) must be `{ passive: true }` and throttled with `requestAnimationFrame`.
- **Reading progress indicator**:
  - Driven by Framer Motion `useScroll()` + `useSpring()` mapped to GPU `scaleX` (`origin-left`).
  - Under `prefers-reduced-motion: reduce`, bind `scaleX` directly to `scrollYProgress` without spring lag.
- **Animation loop lifecycle**:
  - Continuous `requestAnimationFrame` loops (e.g., `TechMarqueeStrip`) must:
    - Clamp delta time (`Math.min(0.05, ...)`) to prevent jumps after frame drops.
    - Pause completely when offscreen via `IntersectionObserver`.
    - Pause completely when the tab is hidden via `document.visibilitychange`.
    - Reset `lastTime = 0` upon resuming.
    - Update DOM transforms directly via refs (zero React re-renders per frame).
- **Timers & status indicators**:
  - Components with repeating timers or ping animations (e.g., `RotatingBadge`) must pause when hovered, focused, offscreen, or when `document.hidden` is true.

## 3. Image Loading & Layout Stability (CLS Prevention)
- Every `<img>` must include explicit `width` and `height` attributes matching its intrinsic aspect ratio (or be wrapped in a fixed `aspect-*` container alongside intrinsic dimensions) to prevent Cumulative Layout Shift (CLS).
- Above-the-fold LCP images use `loading="eager"`, `decoding="async"`, and `fetchPriority="high"`:
  - `EditorialHero`: `/images/theme/manish-3d-cutout.webp` (`640×1033`)
  - `ProjectsPage` item 0, `ProjectDetailPage` hero, `ServiceDetailPage` hero, `BlogsPage` lead, `BlogDetailPage` hero, `AboutPage` portrait.
- Below-the-fold images use `loading="lazy"` and `decoding="async"`.
- Interactive gallery and preview image swaps use `AnimatePresence mode="wait"` with GPU `opacity` crossfade (`MOTION_DURATION.fast`) to prevent abrupt flicker.
- Fonts load with `display=swap`.

## 4. Accessibility & Reduced Motion
1. Root `<MotionConfig reducedMotion="user">` in `RootLayout.tsx`.
2. Global `@media (prefers-reduced-motion: reduce)` block in `src/index.css`:
   - Resets `html { scroll-behavior: auto; }`.
   - Stops all CSS keyframe animations (`.animate-scroll`, `.animate-scroll-reverse`, `.animate-scroll-slow`, `.animate-pulse-ember`, `.animate-ping`, `.animate-pulse`, `.animate-fade-in`, `.hero-stack-track`, `.hero-marquee-track`, `.hero-badge-caret-blink`, `.page-loader-bar`).
3. Tailwind `motion-reduce:transition-none` and `motion-reduce:transform-none` on interactive transform transitions (cards, buttons, arrow nudges, accordions).
4. Imperative JS motion guards via `useReducedMotion()` / `prefersReducedMotion()` / `getScrollBehavior()`:
   - Pointer-tracked hero parallax disables listeners and transform styles.
   - `TechMarqueeStrip` skips the RAF loop and renders a single scrollable row.
   - `RotatingBadge` displays the static primary message without blinking caret or ping dot.
   - `smoothScrollToElement` and `ScrollToTopButton` use `behavior: 'auto'`.
5. Accordions expose `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`, and `aria-hidden={!isOpen}` on collapsed panels.

## 5. Implementation Guidelines
- Import shared easing, duration, spring, and viewport constants from `@/lib/motion` instead of hardcoding inline magic arrays.
- Use CSS custom properties (`var(--ease-editorial)`) for Tailwind arbitrary easing values.
- Keep `viewport={{ once: true, amount: 0.12 }}` (`VIEWPORT_ONCE`) for below-the-fold reveals so animations never re-trigger erratically.
- Keep route transitions `opacity`-only to prevent breaking `position: sticky` layouts inside pages.

## 6. Verification Checklist
- `npx tsc -b` passes with zero errors.
- `npm run build` succeeds cleanly.
- No console errors or React hydration/prop warnings during navigation.
- Verify on desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`):
  - Zero horizontal overflow or unintended layout shifts.
  - Smooth navbar glass transition, reading progress line, scroll-to-top button visibility.
  - Smooth FAQ expand/collapse, project filter tabs, Editorial/Index view toggle, gallery switching, and mobile menu open/close.
  - Verify `prefers-reduced-motion: reduce` disables parallax, marquee loop, ping dot, caret blink, and smooth scrolling while keeping all content accessible.
