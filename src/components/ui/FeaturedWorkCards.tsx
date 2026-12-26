import { useEffect, useRef, useState, type CSSProperties, type TransitionEvent } from 'react';
import { Link } from 'react-router-dom';
import { prefersReducedMotion } from '@/lib/motion';

export type FeaturedProject = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  href: string;
  status?: string;
};

export const PROJECTS: FeaturedProject[] = [
  {
    slug: 'urban-logic',
    tag: 'SaaS',
    title: 'Property management, powered by AI',
    description:
      '65% faster APIs and 40% better process efficiency for a US real estate platform.',
    href: '/project/urbanlogic-cms',
  },
  {
    slug: 'manakflow',
    tag: 'Automation',
    title: 'Delivery vouchers on autopilot',
    description:
      'A desktop app that reads Fire Assay reports and fills Manak portal vouchers. Only the CAPTCHA is manual.',
    // TODO: Point to dedicated case study route once authored
    href: '/projects',
  },
  {
    slug: 'lakshmi-novelty-wholesale',
    tag: 'B2B',
    title: 'Bulk ordering for schools and firms',
    description:
      'GST invoicing, Razorpay payments and 15-day or monthly payment cycles for a stationery wholesaler.',
    // TODO: Point to dedicated case study route once authored
    href: '/projects',
    status: 'Launching soon',
  },
  {
    slug: 'rajhans-hub',
    tag: 'Platform',
    title: 'From paper orders to one platform',
    description:
      'My first SaaS, built solo to replace phone-gallery orders with an in-stock ordering link and an admin CMS.',
    // TODO: Point to dedicated case study route once authored
    href: '/projects',
  },
];

const STAGGER_DELAY_MS = 110;

function WorkCard({ project, index }: { project: FeaturedProject; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  const isLower = index % 2 === 1; // cards 2 & 4 shifted down; all 4 cards share the same height
  const isFilledTag = index % 2 === 1; // alternate outlined / filled
  const isLight = index === 3; // card 4 light gray variant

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

  return (
    <div
      data-work-card
      onTransitionEnd={handleTransitionEnd}
      style={{ '--reveal-delay': `${index * STAGGER_DELAY_MS}ms` } as CSSProperties}
      className={`work-card-reveal w-[78vw] max-w-[330px] sm:w-[44vw] lg:w-auto lg:max-w-none shrink-0 lg:shrink snap-start ${
        isLower ? 'lg:mt-16' : 'lg:mt-0'
      }`}
    >
      <Link
        to={project.href}
        className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-7 aspect-[3/4.2] lg:aspect-[3/4.5] transition-transform duration-[400ms] ease-[var(--ease-editorial)] hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember motion-reduce:transition-none motion-reduce:transform-none ${
          isLight
            ? 'bg-[#E6E6E4] text-[#111111] border border-black/[0.08]'
            : 'bg-[#090909] text-ink border border-white/[0.08]'
        }`}
      >
        {/* Background image (eagerly decoded to prevent first-frame reveal jank) */}
        {!imgFailed && (
          <div className="absolute inset-0">
            <img
              src={`/images/work/${project.slug}.webp`}
              alt={project.title}
              width={864}
              height={1152}
              loading="eager"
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

        {/* Top row: category pill + optional status pill */}
        <div className="relative z-10 flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full font-body text-[11px] font-medium leading-none tracking-[0.01em] ${tagClasses}`}
          >
            {project.tag}
          </span>

          {project.status && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] leading-none bg-ember/20 border border-ember/50 text-ember">
              {project.status}
            </span>
          )}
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
            {project.title}
          </h3>

          <p
            className={`font-body text-[13px] leading-[1.5] ${
              isLight ? 'text-[#111111]/65' : 'text-stone'
            }`}
          >
            {project.description}
          </p>
        </div>
      </Link>
    </div>
  );
}

export function FeaturedWorkCards() {
  const containerRef = useRef<HTMLDivElement>(null);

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

  return (
    <div
      ref={containerRef}
      className="-mx-5 sm:-mx-8 px-5 sm:px-8 lg:mx-0 lg:px-0 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pt-3 pb-16 -mb-12 lg:py-4 lg:mb-0"
    >
      <div className="flex lg:grid lg:grid-cols-4 gap-5 lg:gap-6 xl:gap-7 items-start">
        {PROJECTS.map((project, index) => (
          <WorkCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
