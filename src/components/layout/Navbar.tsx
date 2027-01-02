import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';

const NAV = [
  { label: 'Work', to: '/work', match: (p: string) => p === '/work' || p.startsWith('/work/') },
  { label: 'Services', to: '/services', match: (p: string) => p === '/services' || p.startsWith('/service/') },
  { label: 'Blog', to: '/blogs', match: (p: string) => p === '/blogs' || p.startsWith('/blog/') },
  { label: 'About', to: '/about', match: (p: string) => p === '/about' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById('nav-scroll-sentinel');
    if (sentinel && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => setScrolled(!entry.isIntersecting),
        { threshold: 0 },
      );
      observer.observe(sentinel);
      return () => observer.disconnect();
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transform-gpu transition-[background-color,border-color,box-shadow] duration-[260ms] ease-[var(--ease-editorial)] ${
          scrolled
            ? 'bg-void/65 backdrop-blur-xl backdrop-saturate-150 border-b border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 h-[72px] md:h-[80px] flex items-center justify-between gap-8"
          aria-label="Primary"
        >
          {/* Quiet typographic wordmark */}
          <Link
            to="/"
            className="font-headline font-semibold text-[15px] tracking-[-0.02em] text-ink hover:text-ember transition-colors shrink-0"
          >
            {site.heroName}
            <span className="text-ember">.</span>
          </Link>

          {/* Desktop primary navigation — 4 calm links + Contact */}
          <div className="hidden md:flex items-center gap-9" role="list">
            {NAV.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  role="listitem"
                  aria-current={active ? 'page' : undefined}
                  className={`relative text-[13px] font-body py-1 transition-colors ${
                    active ? 'text-ink' : 'text-ink/75 hover:text-ink'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-ember"
                      transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE.editorial }}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              to="/contact"
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className={`text-[13px] font-body px-4 py-2 border rounded-[2px] transition-colors duration-200 ${
                pathname === '/contact'
                  ? 'border-ember bg-ember text-void font-medium'
                  : 'border-white/25 text-ink hover:border-ember hover:text-ember bg-void/40'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden h-10 px-3 text-[13px] font-body text-ink border border-white/20 rounded-[2px] bg-void/40 hover:border-ember transition-colors duration-200 cursor-pointer"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.editorial }}
            className="fixed inset-0 z-40 md:hidden bg-void flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto"
          >
            <div className="flex flex-col border-t border-white/[0.08]">
              {[
                { label: 'Home', to: '/', match: (p: string) => p === '/' },
                ...NAV,
                { label: 'Contact', to: '/contact', match: (p: string) => p === '/contact' },
              ].map((item, idx) => {
                const isCurrent = item.match(pathname);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: idx * 0.035,
                      duration: MOTION_DURATION.base,
                      ease: MOTION_EASE.editorial,
                    }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-baseline justify-between py-5 border-b border-white/[0.08] ${
                        isCurrent ? 'text-ember' : 'text-ink'
                      }`}
                    >
                      <span className="font-headline text-3xl font-medium tracking-[-0.03em]">
                        {item.label}
                      </span>
                      <span className="text-sm text-ash">→</span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-8 space-y-3">
              <a
                href={`mailto:${site.contact.email}`}
                className="block font-headline text-lg text-ink hover:text-ember transition-colors"
              >
                {site.contact.email}
              </a>
              <p className="text-xs text-ash">
                Mumbai, India · IST (UTC+5:30)
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
