import { getScrollBehavior } from '@/lib/motion';

const DEFAULT_HEADER_OFFSET = 104;

/**
 * Walks offsetParent to get the element's layout Y position without CSS transform offsets
 * (so entrance animations like translateY(26px) never cause hash jumps to overshoot).
 */
function getLayoutOffsetTop(el: HTMLElement): number {
  let top = 0;
  let cur: HTMLElement | null = el;
  while (cur) {
    top += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * Scrolls smoothly to an element while respecting its CSS scroll-margin-top
 * (so pages with a secondary sticky sub-nav never clip section tops).
 */
export function smoothScrollToElement(el: HTMLElement | null): void {
  if (!el) return;
  const computedMargin = parseFloat(window.getComputedStyle(el).scrollMarginTop);
  const offset =
    Number.isFinite(computedMargin) && computedMargin > 0
      ? computedMargin
      : DEFAULT_HEADER_OFFSET;
  const top = Math.max(0, getLayoutOffsetTop(el) - offset);
  window.scrollTo({ top, behavior: getScrollBehavior() });
}

export function scrollToHash(hash: string): void {
  if (!hash.startsWith('#')) return;
  const id = hash.slice(1);
  const el = document.getElementById(id);
  smoothScrollToElement(el);
}
