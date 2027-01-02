import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { smoothScrollToElement } from '@/lib/scroll';
import { SITE_CONFIG } from '@/site.config';

const SITE_LINKS = [
  { label: 'Work', to: '/work', anchorId: null },
  { label: 'Services', to: '/services', anchorId: null },
  { label: 'Blog', to: '/blogs', anchorId: null },
  { label: 'About', to: '/#about', anchorId: 'about' },
  { label: 'FAQ', to: '/#faq', anchorId: 'faq' },
  { label: 'Contact', to: '/#contact', anchorId: 'contact' },
] as const;

const SERVICE_SHORTCUTS = [
  { label: 'SaaS & MVPs', to: '/services#saas' },
  { label: 'Backend & APIs', to: '/services#api' },
  { label: 'AI Automation', to: '/services#ai' },
  { label: 'Websites & Stores', to: '/services#web' },
] as const;

export function Footer() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  const handleAnchorClick = (id: string | null) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!id || pathname !== '/') return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    smoothScrollToElement(target);
    window.history.replaceState(null, '', `/#${id}`);
  };

  return (
    <footer className="relative bg-void border-t border-[var(--gray-dark)] text-[var(--white)] overflow-hidden">
      {/* Subtle top-edge warm accent line echoing the brand ember */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-50"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(232, 80, 2, 0.55) 50%, transparent 100%)',
        }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-16 pb-10 md:pt-20 md:pb-12">
        {/* Balanced multi-column top grid */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12 lg:gap-16">
          {/* Brand column */}
          <div className="lg:max-w-[380px] space-y-5">
            <div>
              <Link
                to="/"
                className="inline-block font-headline font-semibold text-xl tracking-[-0.025em] text-ink hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
              >
                Manish Gupta<span className="text-[var(--orange)]">.</span>
              </Link>
              <p className="font-body text-sm leading-[1.65] text-[var(--gray-light)] mt-3 max-w-[36ch]">
                Full-Stack &amp; SaaS Engineer building web platforms, backends and automation that
                replace manual work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
              <a
                href={SITE_CONFIG.CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--orange)] hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
              >
                <span>Book a free call</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  →
                </span>
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-white/15">
                ·
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-[var(--gray)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--orange)]" aria-hidden="true" />
                <span>Mumbai · IST (UTC+5:30)</span>
              </span>
            </div>
          </div>

          {/* Right navigation columns aligned cleanly to the right edge */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-14 lg:gap-16">
            {/* Site navigation column */}
            <nav aria-label="Footer navigation" className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gray)]">
                Explore
              </p>
              <ul className="space-y-2.5 list-none m-0 p-0">
                {SITE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={handleAnchorClick(item.anchorId)}
                      className="font-body text-sm text-[var(--gray-light)] hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Services shortcuts column */}
            <nav aria-label="Services links" className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gray)]">
                Services
              </p>
              <ul className="space-y-2.5 list-none m-0 p-0">
                {SERVICE_SHORTCUTS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="font-body text-sm text-[var(--gray-light)] hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Connect column */}
            <div className="space-y-4 col-span-2 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gray)]">
                Connect
              </p>
              <ul className="space-y-2.5 list-none m-0 p-0">
                {SITE_CONFIG.LINKEDIN_URL && (
                  <li>
                    <a
                      href={SITE_CONFIG.LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-body text-sm text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                    >
                      <span>LinkedIn</span>
                      <span aria-hidden="true" className="text-[11px] opacity-70">
                        ↗
                      </span>
                    </a>
                  </li>
                )}
                {SITE_CONFIG.GITHUB_URL && (
                  <li>
                    <a
                      href={SITE_CONFIG.GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-body text-sm text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                    >
                      <span>GitHub</span>
                      <span aria-hidden="true" className="text-[11px] opacity-70">
                        ↗
                      </span>
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={SITE_CONFIG.WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-body text-sm text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                  >
                    <span>WhatsApp</span>
                    <span aria-hidden="true" className="text-[11px] opacity-70">
                      ↗
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.EMAIL}`}
                    className="font-body text-sm text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar (keeps legal links clear of the fixed back-to-top button) */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 pr-14">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--gray)]">
            © {year} Manish Gupta
            {SITE_CONFIG.STUDIO_NAME ? ` · ${SITE_CONFIG.STUDIO_NAME}` : ''}
          </p>

          <span aria-hidden="true" className="hidden sm:inline text-white/15">
            |
          </span>

          <div className="flex items-center gap-5 font-mono text-[11px] tracking-[0.06em] text-[var(--gray)]">
            <Link
              to="/terms"
              className="hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
            >
              Terms
            </Link>
            <Link
              to="/privacy"
              className="hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
