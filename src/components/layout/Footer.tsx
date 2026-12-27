import { Link, useLocation } from 'react-router-dom';
import { smoothScrollToElement } from '@/lib/scroll';
import { SITE_CONFIG } from '@/site.config';

const FOOTER_LINKS = [
  { label: 'Work', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'contact' },
] as const;

export function Footer() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  const handleAnchorClick = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    smoothScrollToElement(target);
    window.history.replaceState(null, '', `/#${id}`);
  };

  return (
    <footer className="bg-void border-t border-[var(--gray-dark)] text-[var(--white)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Left: wordmark + role */}
          <div className="space-y-1.5">
            <Link
              to="/"
              className="inline-block font-headline font-semibold text-[15px] tracking-[-0.02em] text-ink hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
            >
              Manish Gupta<span className="text-[var(--orange)]">.</span>
            </Link>
            <p className="font-body text-sm text-[var(--gray-light)]">
              Full-Stack / SaaS Engineer
            </p>
          </div>

          {/* Center: smooth-scroll section links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                onClick={handleAnchorClick(item.id)}
                className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: social links (rendered only when configured) */}
          {(SITE_CONFIG.LINKEDIN_URL || SITE_CONFIG.GITHUB_URL) && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {SITE_CONFIG.LINKEDIN_URL && (
                <a
                  href={SITE_CONFIG.LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
                >
                  LinkedIn ↗
                </a>
              )}
              {SITE_CONFIG.GITHUB_URL && (
                <a
                  href={SITE_CONFIG.GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          )}
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--gray)]">
            © {year} Manish Gupta
            {SITE_CONFIG.STUDIO_NAME ? ` · ${SITE_CONFIG.STUDIO_NAME}` : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
