import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { getScrollBehavior, prefersReducedMotion } from '@/lib/motion';

type ResultItem = {
  value: string;
  suffix: string;
  label: string;
  caption: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  project?: string;
  projectHref?: string;
  avatar?: string;
  isPlaceholder: boolean;
};

export const RESULTS: ResultItem[] = [
  {
    value: '65',
    suffix: '%',
    label: 'faster API response times',
    caption: 'Urban Logic · US real estate SaaS',
  },
  {
    value: '60',
    suffix: '+',
    label: 'orders in the first 2 months',
    caption: 'Shopify store · pharma client',
  },
  {
    value: '150',
    suffix: '+',
    label: 'products across 20+ vendors',
    caption: 'Rajhans Hub · built solo',
  },
  {
    value: '40',
    suffix: '%',
    label: 'better process efficiency',
    caption: 'Urban Logic · workflow automation',
  },
];

// Paste verified client reviews here and set isPlaceholder: false to display in production.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Client testimonial goes here. Two or three sentences about the project and what changed for the business afterward.',
    name: 'Client name',
    role: 'Role',
    company: 'Company',
    project: 'Urban Logic',
    isPlaceholder: true,
  },
  {
    quote:
      'Client testimonial goes here. Two or three sentences about the project and what changed for the business afterward.',
    name: 'Client name',
    role: 'Role',
    company: 'Company',
    project: 'Rajhans Hub',
    isPlaceholder: true,
  },
  {
    quote:
      'Client testimonial goes here. Two or three sentences about the project and what changed for the business afterward.',
    name: 'Client name',
    role: 'Role',
    company: 'Company',
    project: 'Shopify store',
    isPlaceholder: true,
  },
  {
    quote:
      'Client testimonial goes here. Two or three sentences about the project and what changed for the business afterward.',
    name: 'Client name',
    role: 'Role',
    company: 'Company',
    project: 'API Optimization',
    isPlaceholder: true,
  },
  {
    quote:
      'Client testimonial goes here. Two or three sentences about the project and what changed for the business afterward.',
    name: 'Client name',
    role: 'Role',
    company: 'Company',
    project: 'AI Automation',
    isPlaceholder: true,
  },
  {
    quote:
      'Client testimonial goes here. Two or three sentences about the project and what changed for the business afterward.',
    name: 'Client name',
    role: 'Role',
    company: 'Company',
    project: 'Admin CMS',
    isPlaceholder: true,
  },
];

const TRACK_GAP_PX = 24;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const visibleIndicesRef = useRef<Set<number>>(new Set());

  const [isOverflowing, setIsOverflowing] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Placeholder safety: show placeholders ONLY in dev builds; hide them completely in production
  const visibleTestimonials = import.meta.env.DEV
    ? TESTIMONIALS
    : TESTIMONIALS.filter((item) => !item.isPlaceholder);

  const count = visibleTestimonials.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      section.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          section.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Carousel observers: ResizeObserver (overflow) + Edge IO (disabled/fades) + Counter IO (0.6 threshold)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || count === 0) return;

    const cards = cardRefs.current.slice(0, count).filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0) return;

    visibleIndicesRef.current = new Set([0]);

    const checkOverflow = () => {
      setIsOverflowing(track.scrollWidth > track.clientWidth + 2);
    };
    checkOverflow();

    const ro = 'ResizeObserver' in window ? new ResizeObserver(checkOverflow) : null;
    ro?.observe(track);

    if (!('IntersectionObserver' in window)) {
      return () => ro?.disconnect();
    }

    // Observer 1: Watch first and last cards for disabled state & edge fades
    const firstCard = cards[0];
    const lastCard = cards[cards.length - 1];
    const edgeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === firstCard) {
            setAtStart(entry.intersectionRatio >= 0.95);
          }
          if (entry.target === lastCard) {
            setAtEnd(entry.intersectionRatio >= 0.95);
          }
        }
      },
      { root: track, threshold: [0, 0.95] },
    );
    edgeObserver.observe(firstCard);
    if (lastCard !== firstCard) {
      edgeObserver.observe(lastCard);
    }

    // Observer 2: Track first card at least 60% visible for the mono counter
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isNaN(idx)) continue;
          if (entry.intersectionRatio >= 0.6) {
            visibleIndicesRef.current.add(idx);
          } else {
            visibleIndicesRef.current.delete(idx);
          }
        }
        if (visibleIndicesRef.current.size > 0) {
          setActiveIndex(Math.min(...visibleIndicesRef.current));
        }
      },
      { root: track, threshold: [0, 0.6] },
    );
    cards.forEach((card) => counterObserver.observe(card));

    return () => {
      ro?.disconnect();
      edgeObserver.disconnect();
      counterObserver.disconnect();
    };
  }, [count]);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstCard = cardRefs.current[0];
    if (!track || !firstCard) return;
    const step = firstCard.offsetWidth + TRACK_GAP_PX;
    track.scrollBy({ left: direction * step, behavior: getScrollBehavior() });
  };

  return (
    <section
      ref={sectionRef}
      id="results"
      className="results-section relative bg-void py-20 md:py-28 border-b border-white/[0.08] overflow-hidden"
    >
      <div className="absolute inset-0 results-side-glow pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header matching Selected Work, Services, and How I Work */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
              Results
            </p>
            <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[var(--white)]">
              Outcomes, not just deliverables.
            </h2>
          </div>
        </div>

        {/* 4-stat results strip (desktop 1x4 with vertical hairlines, mobile 2x2 with horizontal hairlines) */}
        <div className="results-strip">
          {RESULTS.map((item, index) => (
            <div
              key={`${item.value}${item.suffix}-${index}`}
              className="results-stat"
              style={{ '--i': index } as CSSProperties}
            >
              <span aria-hidden="true" className="results-top-line" />

              <div className="results-stat-body">
                <p className="results-number font-headline font-semibold tracking-[-0.04em] leading-none tabular-nums">
                  <span>{item.value}</span>
                  <span className="text-[var(--orange)]">{item.suffix}</span>
                </p>
                <p className="font-body text-sm sm:text-[15px] leading-[1.45] text-[var(--gray-light)] mt-4">
                  {item.label}
                </p>
                <p className="font-mono text-[11px] tracking-[0.04em] text-[var(--gray)] mt-2.5">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Config-driven Testimonials carousel (completely omitted when no items remain) */}
        {count > 0 && (
          <div className="mt-16 md:mt-20 pt-10 border-t border-[var(--gray-dark)]">
            <div className="flex items-center justify-between gap-4 mb-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gray)]">
                What clients say
              </p>

              {isOverflowing && (
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[var(--gray-light)] tabular-nums">
                    {pad2(activeIndex + 1)} / {pad2(count)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollByCard(-1)}
                      disabled={atStart}
                      aria-label="Previous testimonials"
                      className="testimonial-nav-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M10 3.5L5.5 8L10 12.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollByCard(1)}
                      disabled={atEnd}
                      aria-label="Next testimonials"
                      className="testimonial-nav-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M6 3.5L10.5 8L6 12.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div
              data-fade-left={isOverflowing && !atStart ? 'true' : 'false'}
              data-fade-right={isOverflowing && !atEnd ? 'true' : 'false'}
              className="testimonial-track-wrap"
            >
              <div
                ref={trackRef}
                role="region"
                aria-label="Client testimonials"
                tabIndex={0}
                className={`testimonial-track focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-lg ${
                  count === 1 ? 'testimonial-track-single' : ''
                }`}
              >
              {visibleTestimonials.map((item, index) => (
                <div
                  key={`${item.name}-${item.project ?? index}-${index}`}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  data-index={index}
                  className="testimonial-slide testimonial-reveal"
                  style={{ '--i': Math.min(index, 2) } as CSSProperties}
                >
                  <article className="testimonial-card">
                    {import.meta.env.DEV && item.isPlaceholder && (
                      <span className="testimonial-placeholder-badge font-mono text-[9px] uppercase tracking-[0.12em]">
                        Placeholder
                      </span>
                    )}

                    <div>
                      <span
                        aria-hidden="true"
                        className="block font-headline text-5xl leading-[0.8] text-[var(--orange)] mb-4 select-none"
                      >
                        &ldquo;
                      </span>
                      <blockquote className="font-body text-[18px] sm:text-[19px] leading-[1.55] text-[var(--white)]">
                        {item.quote}
                      </blockquote>
                    </div>

                    <div className="mt-7 pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.avatar ? (
                          <img
                            src={item.avatar}
                            alt={item.name}
                            width={40}
                            height={40}
                            loading="lazy"
                            decoding="async"
                            className="w-10 h-10 rounded-full object-cover border border-[var(--gray-dark)] shrink-0"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[var(--gray-dark)] text-[var(--white)] font-mono text-xs font-medium flex items-center justify-center shrink-0"
                          >
                            {getInitials(item.name)}
                          </span>
                        )}

                        <div className="min-w-0">
                          <p className="font-body text-sm font-medium text-[var(--white)] truncate">
                            {item.name}
                          </p>
                          <p className="font-body text-xs text-[var(--gray-light)] truncate">
                            {item.role}
                            {item.company ? ` · ${item.company}` : ''}
                          </p>
                        </div>
                      </div>

                      {item.project &&
                        (item.projectHref ? (
                          <Link
                            to={item.projectHref}
                            className="inline-flex items-center px-2.5 py-1 rounded-full border border-[var(--gray-dark)] bg-white/[0.02] font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--gray-light)] hover:border-[var(--orange)] hover:text-[var(--white)] transition-colors whitespace-nowrap"
                          >
                            {item.project}
                          </Link>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-[var(--gray-dark)] bg-white/[0.02] font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--gray-light)] whitespace-nowrap">
                            {item.project}
                          </span>
                        ))}
                    </div>
                  </article>
                </div>
              ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
