import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { smoothScrollToElement } from '@/lib/scroll';

const HASH_ALIASES: Record<string, string> = {
  saas: 'product-saas',
  ai: 'ai-automation',
  api: 'architecture-cloud',
  web: 'commerce-platforms',
  integ: 'ai-automation',
  cms: 'web-systems',
};

/**
 * Scrolls to top on route changes, or smoothly to the hash target
 * (resolving Services bento aliases and waiting briefly for lazy routes).
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    const rawId = hash.slice(1);
    const targetId = HASH_ALIASES[rawId] ?? rawId;

    let attempts = 0;
    let timer = 0;
    const tryScroll = () => {
      const el = document.getElementById(targetId) ?? document.getElementById(rawId);
      if (el) {
        smoothScrollToElement(el);
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 50);
      }
    };

    timer = window.setTimeout(tryScroll, 20);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
