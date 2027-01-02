import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  getServiceGroups,
  getServicePageMeta,
  type HomeServiceTileId,
} from '@/data/services';
import { getProject } from '@/data/projects';
import { prefersReducedMotion } from '@/lib/motion';
import { smoothScrollToElement } from '@/lib/scroll';
import { SITE_CONFIG } from '@/site.config';

function GroupIcon({ tile }: { tile: HomeServiceTileId }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (tile) {
    case 'saas':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="14" rx="2.5" />
          <path d="M3 9h18" />
          <path d="M8 14l2.5-2.5L13 14l3-3" />
        </svg>
      );
    case 'api':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="7" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="7" cy="17" r="0.7" fill="currentColor" stroke="none" />
          <path d="M11 7h6M11 17h6" />
        </svg>
      );
    case 'ai':
      return (
        <svg {...common}>
          <path d="M12 3l2.1 5.6L20 11l-5.9 2.4L12 19l-2.1-5.6L4 11l5.9-2.4L12 3z" />
          <path d="M19 4v3M17.5 5.5h3" />
        </svg>
      );
    case 'integ':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <circle cx="5" cy="7" r="2" />
          <circle cx="19" cy="7" r="2" />
          <circle cx="5" cy="17" r="2" />
          <circle cx="19" cy="17" r="2" />
          <path d="M6.8 8.2L9.6 10.2M17.2 8.2l-2.8 2M6.8 15.8l2.8-2M17.2 15.8l-2.8-2" />
        </svg>
      );
    case 'web':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18" />
          <rect x="7" y="12.5" width="4.5" height="4" rx="0.8" />
          <path d="M14 13h3.5M14 16h2.5" />
        </svg>
      );
    case 'cms':
    default:
      return (
        <svg {...common}>
          <path d="M4 19h16" />
          <rect x="6" y="12" width="3" height="7" rx="0.8" />
          <rect x="11" y="8" width="3" height="11" rx="0.8" />
          <rect x="16" y="5" width="3" height="14" rx="0.8" />
        </svg>
      );
  }
}

type ServicesViewMode = 'cards' | 'editorial';

function ViewModeToggle({
  mode,
  onChange,
  className = '',
}: {
  mode: ServicesViewMode;
  onChange: (next: ServicesViewMode) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Services layout view"
      className={`inline-flex items-center p-0.5 rounded-full border border-white/[0.12] bg-[#0a0a0a]/90 ${className}`}
    >
      <button
        type="button"
        onClick={() => onChange('cards')}
        aria-pressed={mode === 'cards'}
        aria-label="Cards view"
        title="Cards view"
        className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] ${
          mode === 'cards'
            ? 'bg-white/[0.14] text-[var(--white)]'
            : 'text-[var(--gray-light)] hover:text-[var(--white)]'
        }`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="5" height="5" rx="1" />
          <rect x="9" y="2" width="5" height="5" rx="1" />
          <rect x="2" y="9" width="5" height="5" rx="1" />
          <rect x="9" y="9" width="5" height="5" rx="1" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => onChange('editorial')}
        aria-pressed={mode === 'editorial'}
        aria-label="Editorial view"
        title="Editorial view"
        className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] ${
          mode === 'editorial'
            ? 'bg-[var(--orange)] text-[#060606]'
            : 'text-[var(--gray-light)] hover:text-[var(--white)]'
        }`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2 3.5h12M2 8h12M2 12.5h8" />
        </svg>
      </button>
    </div>
  );
}

export default function ServicesPage() {
  const page = getServicePageMeta();
  const groups = getServiceGroups();
  const [activeGroup, setActiveGroup] = useState<string>(groups[0]?.homeTile ?? '');
  const [tabsStuck, setTabsStuck] = useState(false);
  const [viewMode, setViewMode] = useState<ServicesViewMode>(() => {
    if (typeof window === 'undefined') return 'cards';
    const param = new URLSearchParams(window.location.search).get('view');
    return param === 'editorial' ? 'editorial' : 'cards';
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsSentinelRef = useRef<HTMLDivElement>(null);

  const handleViewChange = (next: ServicesViewMode) => {
    setViewMode(next);
    const params = new URLSearchParams(window.location.search);
    if (next === 'editorial') {
      params.set('view', 'editorial');
    } else {
      params.delete('view');
    }
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  };

  useEffect(() => {
    document.title = 'Services | Manish Gupta';
  }, []);

  // Reveal animations via single IntersectionObserver per group block
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reveals = root.querySelectorAll<HTMLElement>('.svc-page-reveal');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px -32px 0px' },
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll-spy for sticky category bar (zero scroll listeners)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const targets = groups
      .map((g) => document.getElementById(g.homeTile))
      .filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveGroup(visible[0].target.id);
        }
      },
      { rootMargin: '-172px 0px -55% 0px', threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [groups]);

  // Zero-listener sentinel: apply subtle frosted background ONLY when tab bar is stuck below Navbar
  useEffect(() => {
    const sentinel = tabsSentinelRef.current;
    if (!sentinel || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setTabsStuck(!entry.isIntersecting),
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setActiveGroup(id);
    smoothScrollToElement(target);
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${id}`);
  };

  return (
    <div ref={rootRef} className="bg-void text-[var(--white)]">
      {/* 1. Atmospheric Hero (glow spans seamlessly behind the tab bar below — no top line, no black strip) */}
      <div className="relative bg-void">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="svc-hero-glow" />
        </div>

        <section className="relative z-10 pt-28 md:pt-36 pb-[88px] md:pb-[100px]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-4xl">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] mb-4"
              >
                <Link
                  to="/"
                  className="text-[var(--gray-light)] hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
                >
                  Home
                </Link>
                <span aria-hidden="true" className="text-[var(--gray)]">
                  /
                </span>
                <span aria-current="page" className="text-[var(--orange)]">
                  {page.eyebrow}
                </span>
              </nav>

              <h1 className="font-headline font-semibold text-4xl sm:text-5xl lg:text-[4rem] leading-[1.02] tracking-[-0.035em] text-[var(--white)] max-w-[22ch]">
                {page.heading}
              </h1>
              <p className="font-body text-base sm:text-lg text-[var(--gray-light)] leading-[1.65] max-w-[58ch] mt-6">
                {page.intro}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Zero-height sentinel positioned at the exact line where the tab bar docks under the Navbar */}
      <div ref={tabsSentinelRef} aria-hidden="true" className="relative -top-[53px] h-px w-full pointer-events-none" />

      {/* Sticky underline tab bar with compact icon-only layout toggle pinned right */}
      <div
        className={`sticky top-[72px] md:top-[80px] z-30 -mt-[54px] border-b border-white/[0.08] transition-[background-color,backdrop-filter] duration-200 ${
          tabsStuck ? 'bg-void/85 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-4">
          <nav
            aria-label="Service categories"
            className="flex items-stretch gap-6 lg:gap-7 overflow-x-auto svc-jump-scroll min-w-0"
          >
            {groups.map((group, idx) => {
              const isActive = activeGroup === group.homeTile;
              return (
                <a
                  key={group.id}
                  href={`#${group.homeTile}`}
                  onClick={handleJump(group.homeTile)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative inline-flex items-center gap-2 h-[52px] font-body text-[13px] whitespace-nowrap shrink-0 border-b-2 -mb-px transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--orange)] ${
                    isActive
                      ? 'border-[var(--orange)] text-[var(--white)] font-medium'
                      : 'border-transparent text-[var(--gray-light)] hover:text-[var(--white)] hover:border-white/20'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-colors ${
                      isActive ? 'text-[var(--orange)]' : 'text-[var(--gray)]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{group.title}</span>
                </a>
              );
            })}
          </nav>

          <div className="shrink-0 pl-3 border-l border-white/[0.08] flex items-center">
            <ViewModeToggle mode={viewMode} onChange={handleViewChange} />
          </div>
        </div>
      </div>

      {/* 2. Grouped Capabilities — Cards view (default) or Editorial index view */}
      <section className="bg-obsidian py-16 md:py-24 border-b border-white/[0.08]">
        <div
          className={`max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 ${
            viewMode === 'editorial' ? 'space-y-24 md:space-y-32' : 'space-y-24 md:space-y-32'
          }`}
        >
          {groups.map((group, idx) => {
            const isOddCount = group.services.length % 2 === 1;
            const groupNum = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={group.id}
                id={group.homeTile}
                className={`svc-page-reveal ${idx === 0 ? 'is-visible' : ''} scroll-mt-[168px] ${
                  viewMode === 'editorial'
                    ? 'pt-4 first:pt-0'
                    : 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 border-t border-white/[0.08] first:border-t-0 first:pt-0'
                }`}
              >
                {viewMode === 'editorial' ? (
                  <>
                    <span id={group.id} className="block -mt-[168px] pt-[168px] sr-only" aria-hidden="true" />

                    {/* Editorial Group Masthead */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.16]">
                      <div className="space-y-4 max-w-3xl">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] tabular-nums">
                            {groupNum}
                          </span>
                          <span aria-hidden="true" className="w-6 h-px bg-[var(--orange)]/60" />
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gray)] tabular-nums">
                            {group.services.length} services
                          </span>
                        </div>

                        <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.03em] text-[var(--white)]">
                          {group.title}
                        </h2>

                        <p className="font-body text-base text-[var(--gray-light)] leading-[1.6] max-w-[56ch]">
                          {group.tagline}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <Link
                          to="/#contact"
                          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--white)] border-b border-white/25 hover:border-[var(--orange)] hover:text-[var(--orange)] pb-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
                        >
                          <span>Discuss {group.contactOption}</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </div>

                    {/* Editorial Sub-Service Ledger Rows */}
                    <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                      {group.services.map((service, sIdx) => {
                        const proofProjects = (service.proof ?? [])
                          .map((slug) => getProject(slug))
                          .filter((p): p is NonNullable<typeof p> => Boolean(p));

                        return (
                          <article
                            key={service.id}
                            id={service.id}
                            className="group scroll-mt-[168px] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 md:py-8 px-2 -mx-2 rounded-lg transition-colors duration-200 hover:bg-white/[0.02]"
                          >
                            <div className="md:col-span-1 pt-1">
                              <span className="font-mono text-[11px] tracking-[0.1em] text-[var(--orange)] tabular-nums">
                                {groupNum}.{sIdx + 1}
                              </span>
                            </div>

                            <div className="md:col-span-4">
                              <h3 className="font-headline font-medium text-xl sm:text-[22px] leading-[1.22] tracking-[-0.02em] text-[var(--white)] transition-colors duration-200 group-hover:text-[var(--orange)]">
                                {service.title}
                              </h3>
                            </div>

                            <div className="md:col-span-5">
                              <p className="font-body text-[15px] leading-[1.65] text-[var(--gray-light)] max-w-[54ch]">
                                {service.description}
                              </p>
                            </div>

                            <div className="md:col-span-2 flex flex-wrap md:flex-col md:items-end justify-start md:justify-start gap-x-4 gap-y-2 pt-1 md:pt-0.5">
                              {proofProjects.length > 0 && (
                                <>
                                  <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--gray)] md:mb-0.5 w-full md:w-auto md:text-right">
                                    Seen in
                                  </span>
                                  {proofProjects.map((proj) => (
                                    <Link
                                      key={proj.slug}
                                      to={`/work/${proj.slug}`}
                                      className="group/proof inline-flex items-center gap-1 font-mono text-[11px] text-[var(--gray-light)] border-b border-white/20 hover:border-[var(--orange)] hover:text-[var(--orange)] pb-0.5 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[1px]"
                                    >
                                      <span>{proj.title}</span>
                                      <span
                                        aria-hidden="true"
                                        className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover/proof:translate-x-0.5 group-hover/proof:-translate-y-0.5 motion-reduce:transition-none"
                                      >
                                        ↗
                                      </span>
                                    </Link>
                                  ))}
                                </>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Left sticky group intro */}
                    <div className="lg:col-span-4 lg:sticky lg:top-[168px] self-start space-y-5">
                      <span id={group.id} className="block -mt-[168px] pt-[168px] sr-only" aria-hidden="true" />

                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#0e0e0e] border border-[rgba(51,51,51,0.75)] text-[var(--orange)] inline-flex items-center justify-center shrink-0">
                          <GroupIcon tile={group.homeTile} />
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gray)] tabular-nums">
                          {groupNum} · {group.services.length} services
                        </span>
                      </div>

                      <div>
                        <h2 className="font-headline font-semibold text-2xl sm:text-3xl lg:text-[2rem] leading-[1.12] tracking-[-0.025em] text-[var(--white)]">
                          {group.title}
                        </h2>
                        <p className="font-body text-[15px] text-[var(--gray-light)] leading-[1.6] mt-3 max-w-[36ch]">
                          {group.tagline}
                        </p>
                      </div>

                      <div className="pt-1">
                        <Link
                          to="/#contact"
                          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--white)] border-b border-white/25 hover:border-[var(--orange)] hover:text-[var(--orange)] pb-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
                        >
                          <span>Discuss {group.contactOption}</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </div>

                    {/* Right 2-column service card grid (last odd card spans full width for balanced geometry) */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                      {group.services.map((service, sIdx) => {
                        const proofProjects = (service.proof ?? [])
                          .map((slug) => getProject(slug))
                          .filter((p): p is NonNullable<typeof p> => Boolean(p));
                        const spanFull = isOddCount && sIdx === group.services.length - 1;

                        return (
                          <article
                            key={service.id}
                            id={service.id}
                            style={{ '--i': Math.min(sIdx, 3) } as CSSProperties}
                            className={`svc-detail-card scroll-mt-[168px] ${
                              spanFull ? 'md:col-span-2' : ''
                            }`}
                          >
                            <div className="flex flex-col h-full justify-between gap-6">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between gap-3">
                                  <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--orange)] tabular-nums">
                                    {groupNum}.{sIdx + 1}
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[var(--gray-dark)] svc-detail-dot"
                                  />
                                </div>

                                <h3 className="font-headline font-medium text-[19px] sm:text-[20px] leading-[1.25] tracking-[-0.02em] text-[var(--white)]">
                                  {service.title}
                                </h3>

                                <p className="font-body text-sm leading-[1.65] text-[var(--gray-light)] max-w-[60ch]">
                                  {service.description}
                                </p>
                              </div>

                              {proofProjects.length > 0 && (
                                <div className="pt-4 border-t border-white/[0.06]">
                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                                    <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--gray)]">
                                      Seen in
                                    </span>
                                    {proofProjects.map((proj) => (
                                      <Link
                                        key={proj.slug}
                                        to={`/work/${proj.slug}`}
                                        className="group/proof inline-flex items-center gap-1 font-mono text-[11px] text-[var(--gray-light)] border-b border-white/20 hover:border-[var(--orange)] hover:text-[var(--orange)] pb-0.5 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[1px]"
                                      >
                                        <span>{proj.title}</span>
                                        <span
                                          aria-hidden="true"
                                          className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover/proof:translate-x-0.5 group-hover/proof:-translate-y-0.5 motion-reduce:transition-none"
                                        >
                                          ↗
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Signature Ember Closing CTA Card */}
      <section className="bg-void py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="svc-closing-cta rounded-[28px] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                Free 30-Minute Call
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] text-white">
                {page.closingHeading}
              </h2>
              <p className="font-body text-base text-white/85 leading-relaxed max-w-[54ch]">
                {page.closingText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <a
                href={SITE_CONFIG.CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#060606] text-white font-body text-sm font-semibold rounded-[2px] hover:bg-white hover:text-[#060606] transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Book a free call</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  →
                </span>
              </a>

              <a
                href={SITE_CONFIG.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm font-medium text-white border-b border-white/45 hover:border-white pb-0.5 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-[2px]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
