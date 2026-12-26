/**
 * Shared motion tokens and accessibility helpers for the portfolio.
 * All animation durations are in seconds for Framer Motion compatibility.
 */

export const MOTION_EASE = {
  /** Primary editorial deceleration curve for entrances, route transitions, and reveals. */
  editorial: [0.22, 1, 0.36, 1] as const,
  /** Crisp acceleration curve for exits and dismissals. */
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const MOTION_DURATION = {
  instant: 0.15,
  fast: 0.2,
  base: 0.26,
  slow: 0.38,
  reveal: 0.52,
  hero: 0.68,
} as const;

export const MOTION_SPRING = {
  progress: { stiffness: 260, damping: 36, restDelta: 0.001 },
  parallax: { stiffness: 90, damping: 24, mass: 0.5 },
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getScrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}
