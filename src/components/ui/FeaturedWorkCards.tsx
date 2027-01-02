import { useEffect, useRef, useState, type CSSProperties, type TransitionEvent } from 'react';
import { Link } from 'react-router-dom';
import { prefersReducedMotion } from '@/lib/motion';
import { getHomeFeatured, getStatusLabel, type PortfolioProject } from '@/data/projects';

const STAGGER_DELAY_MS = 110;

export type WorkCardProps = {
  project: PortfolioProject;
  index: number;
  /** When true, omits the homepage odd/even vertical stagger and horizontal-scroll sizing */
  uniform?: boolean;
  /** Show eager loading for above-the-fold/homepage cards, lazy on dense grids */
  lazyImage?: boolean;
  /** Override theme alternation (homepage uses card.theme directly) */
  filledTag?: boolean;
};

export function WorkCard({
  project,
  index,
  uniform = false,
  lazyImage = false,
  filledTag,
}: WorkCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const isLower = !uniform && index % 2 === 1; // cards 2 & 4 shifted down on homepage only
  const isFilledTag = filledTag ?? index % 2 === 1; // alternate outlined / filled
  const isLight = project.card.theme === 'light';

  const statusPill =
    project.status === 'launching-soon' || project.status === 'in-progress'
      ? getStatusLabel(project.status)
      : null;

  const tagClasses = isLight
    ? isFilledTag
      ? 'bg-[#111111] text-[#F4F2ED] border border-transparent'
      : 'border border-black/25 text-[#111111] bg-white/40'
    : isFilledTag
      ? 'bg-ink text-void border border-transparent'
      : 'border border-white/35 text-ink bg-black/25';

  const handleTransitionEnd = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && e.propertyName === 'transform') {
      e.currentTarget.classList.add('is-settled');
    }
  };

  const linkEl = (
    <Link
      to={`/work/${project.slug}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-7 aspect-[3/4.2] lg:aspect-[3/4.5] transition-transform duration-[400ms] ease-[var(--ease-editorial)] hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember motion-reduce:transition-none motion-reduce:transform-none ${
        isLight
          ? 'bg-[#E6E6E4] text-[#111111] border border-black/[0.08]'
          : 'bg-[#090909] text-ink border border-white/[0.08]'
      }`}
    >
      {/* Background image (eagerly decoded on homepage to prevent first-frame reveal jank) */}
      {!imgFailed && project.card.image && (
        <div className="absolute inset-0">
          <img
            src={project.card.image}
            alt={project.card.imageAlt || project.title}
            width={864}
            height={1152}
            loading={lazyImage ? 'lazy' : 'eager'}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-[400ms] ease-[var(--ease-editorial)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
          />
        </div>
      )}

      {/* Bottom gradient fade for readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isLight
            ? 'linear-gradient(to top, rgba(226,225,221,0.98) 0%, rgba(226,225,221,0.88) 32%, rgba(226,225,221,0.22) 60%, rgba(226,225,221,0.04) 100%)'
            : 'linear-gradient(to top, rgba(6,6,6,0.97) 0%, rgba(6,6,6,0.88) 34%, rgba(6,6,6,0.32) 62%, rgba(6,6,6,0.16) 100%)',
        }}
      />

      {/* Top row: category pill + optional status / dev-only draft pill */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full font-body text-[11px] font-medium leading-none tracking-[0.01em] ${tagClasses}`}
        >
          {project.category}
        </span>

        <div className="flex flex-col items-end gap-1.5">
          {statusPill && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] leading-none bg-ember/20 border border-ember/50 text-ember">
              {statusPill}
            </span>
          )}
          {import.meta.env.DEV && project.isDraft && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[9px] font-medium uppercase tracking-[0.1em] leading-none border border-dashed border-ember/60 bg-ember/10 text-ember">
              Draft
            </span>
          )}
        </div>
      </div>

      {/* Bottom pinned stack: orange dot, title + hover arrow, muted description */}
      <div className="relative z-10 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="block w-2 h-2 rounded-full bg-ember" aria-hidden="true" />
          <span
            aria-hidden="true"
            className={`text-sm leading-none opacity-0 -translate-x-1 translate-y-1 transition-[transform,opacity] duration-[260ms] ease-[var(--ease-editorial)] group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 motion-reduce:transition-none ${
              isLight ? 'text-[#111111]' : 'text-ember'
            }`}
          >
            ↗
          </span>
        </div>

        <h3
          className={`font-headline font-semibold text-[1.3rem] xl:text-[1.45rem] leading-[1.15] tracking-[-0.025em] ${
            isLight ? 'text-[#111111]' : 'text-ink'
          }`}
        >
          {project.card.headline}
        </h3>

        <p
          className={`font-body text-[13px] leading-[1.5] ${
            isLight ? 'text-[#111111]/65' : 'text-stone'
          }`}
        >
          {project.card.summary}
        </p>
      </div>
    </Link>
  );

  if (uniform) {
    return linkEl;
  }

  return (
    <div
      data-work-card
      onTransitionEnd={handleTransitionEnd}
      style={{ '--reveal-delay': `${index * STAGGER_DELAY_MS}ms` } as CSSProperties}
      className={`work-card-reveal w-[78vw] max-w-[330px] sm:w-[44vw] lg:w-auto lg:max-w-none shrink-0 lg:shrink snap-start ${
        isLower ? 'lg:mt-16' : 'lg:mt-0'
      }`}
    >
      {linkEl}
    </div>
  );
}

export function FeaturedWorkCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const featured = getHomeFeatured();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const cards = node.querySelectorAll<HTMLElement>('[data-work-card]');
    const revealAll = () => {
      cards.forEach((card) => card.classList.add('is-visible'));
    };

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealAll();
      cards.forEach((card) => card.classList.add('is-settled'));
      return;
    }

    const target = node.closest('section') ?? node;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
        const cannotReachHalf = entry.boundingClientRect.height > viewportHeight * 2;
        const triggersShortViewport = cannotReachHalf && entry.intersectionRatio >= 0.35;

        if (entry.intersectionRatio >= 0.5 || triggersShortViewport) {
          revealAll();
          observer.disconnect();
        }
      },
      { threshold: [0.35, 0.5] },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (featured.length === 0) return null;

  return (
    <div
      ref={containerRef}
      className="-mx-5 sm:-mx-8 px-5 sm:px-8 lg:mx-0 lg:px-0 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pt-3 pb-16 -mb-12 lg:py-4 lg:mb-0"
    >
      <div className="flex lg:grid lg:grid-cols-4 gap-5 lg:gap-6 xl:gap-7 items-start">
        {featured.map((project, index) => (
          <WorkCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
