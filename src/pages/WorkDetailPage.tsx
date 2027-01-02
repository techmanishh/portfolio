import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  getAdjacent,
  getProject,
  getStatusLabel,
  useProjectsSync,
  type PortfolioProject,
  type ProjectGalleryItem,
} from '@/data/projects';
import { prefersReducedMotion } from '@/lib/motion';
import { SITE_CONFIG } from '@/site.config';

function splitStatValue(raw: string): { num: string; suffix: string } {
  const match = raw.trim().match(/^([0-9.,]+)(.*)$/);
  if (!match) return { num: raw, suffix: '' };
  return { num: match[1], suffix: match[2] };
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function ProjectThumb({
  project,
  className,
}: {
  project: PortfolioProject;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed || !project.card.image) {
    return (
      <div
        aria-hidden="true"
        className={`bg-[#141414] border border-white/[0.06] ${className ?? ''}`}
      />
    );
  }
  return (
    <img
      src={project.card.image}
      alt={project.card.imageAlt || project.title}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className ?? ''}`}
    />
  );
}

function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: ProjectGalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const current = items[activeIndex];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt || 'Project gallery image'}
      className="fixed inset-0 z-[90] bg-black/92 flex items-center justify-center p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 right-5 w-11 h-11 rounded-full border border-[var(--gray-dark)] bg-[#0e0e0e] text-[var(--white)] hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
      >
        ✕
      </button>

      {items.length > 1 && (
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          aria-label="Previous image"
          className="absolute left-4 sm:left-8 w-11 h-11 rounded-full border border-[var(--gray-dark)] bg-[#0e0e0e] text-[var(--white)] hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
        >
          ←
        </button>
      )}

      <figure className="max-w-5xl w-full flex flex-col items-center gap-4">
        <img
          src={current.src}
          alt={current.alt || current.caption || 'Project image'}
          className="max-h-[78vh] w-auto rounded-2xl border border-white/10 object-contain"
        />
        {current.caption && (
          <figcaption className="font-body text-sm text-[var(--gray-light)] text-center max-w-[60ch]">
            {current.caption}
          </figcaption>
        )}
      </figure>

      {items.length > 1 && (
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          aria-label="Next image"
          className="absolute right-4 sm:right-8 w-11 h-11 rounded-full border border-[var(--gray-dark)] bg-[#0e0e0e] text-[var(--white)] hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
        >
          →
        </button>
      )}
    </div>
  );
}

function NotFoundProject() {
  useEffect(() => {
    document.title = 'Project Not Found | Manish Gupta';
  }, []);

  return (
    <section className="bg-void pt-32 pb-28 min-h-[75vh] flex items-center">
      <div className="max-w-[720px] mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)]">
          404
        </p>
        <h1 className="font-headline font-semibold text-4xl sm:text-5xl tracking-[-0.03em] text-[var(--white)]">
          Project not found.
        </h1>
        <p className="font-body text-base text-[var(--gray-light)] leading-relaxed">
          This project may have been moved or is not published yet.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-[var(--orange)] text-void font-body text-sm font-semibold rounded-[2px] hover:bg-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to all work</span>
        </Link>
      </div>
    </section>
  );
}

export default function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const ready = useProjectsSync();
  const pageRef = useRef<HTMLDivElement>(null);
  const [coverFailed, setCoverFailed] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const lastGalleryTriggerRef = useRef<HTMLButtonElement | null>(null);

  const project = getProject(slug);

  useEffect(() => {
    setCoverFailed(false);
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Manish Gupta`;
    }
  }, [project]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || !project) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      root.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          root.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [project, slug]);

  if (!ready) {
    return <div className="bg-void min-h-[80vh]" />;
  }

  if (!project) {
    return <NotFoundProject />;
  }

  const statusLabel = getStatusLabel(project.status);
  const showStatusBadge =
    project.status === 'launching-soon' || project.status === 'in-progress';

  const metaRows = [
    project.year ? { label: 'Year', value: project.year } : null,
    project.role ? { label: 'Role', value: project.role } : null,
    project.industry ? { label: 'Industry', value: project.industry } : null,
    statusLabel ? { label: 'Status', value: statusLabel } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  const hasLiveLink = Boolean(project.links?.live);
  const hasCaseStudyLink = Boolean(project.links?.caseStudy);
  const results = (project.results ?? []).filter((r) => r.value && r.label);
  const solution = (project.solution ?? []).filter(Boolean);
  const stack = (project.stack ?? []).filter(Boolean);
  const gallery = (project.gallery ?? []).filter((g) => g.src);
  const { prev, next } = getAdjacent(project.slug);

  const handleCloseLightbox = () => {
    setLightboxIdx(null);
    lastGalleryTriggerRef.current?.focus();
  };

  return (
    <div ref={pageRef} className="project-detail-page bg-void text-[var(--white)]">
      {/* 1. Calm Typographic Header (matches /work & /services) */}
      <header className="relative bg-void pt-28 md:pt-36 pb-12 md:pb-16 border-b border-white/[0.08] overflow-hidden">
        <div aria-hidden="true" className="svc-hero-glow pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="pd-reveal max-w-4xl space-y-5" style={{ '--i': 0 } as CSSProperties}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]"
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
              <Link
                to="/work"
                className="text-[var(--gray-light)] hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
              >
                Work
              </Link>
              <span aria-hidden="true" className="text-[var(--gray)]">
                /
              </span>
              <span
                aria-current="page"
                className="text-[var(--orange)] truncate max-w-[220px] sm:max-w-none"
              >
                {project.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-headline font-semibold text-4xl sm:text-5xl lg:text-[3.75rem] tracking-[-0.035em] leading-[1.03] text-[var(--white)]">
                {project.title}
              </h1>
              {showStatusBadge && statusLabel && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[10px] font-medium uppercase tracking-[0.06em] bg-ember/20 border border-ember/50 text-ember">
                  {statusLabel}
                </span>
              )}
              {import.meta.env.DEV && project.isDraft && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[10px] font-medium uppercase tracking-[0.1em] border border-dashed border-ember/60 bg-ember/10 text-ember">
                  Draft
                </span>
              )}
            </div>

            {project.overview && (
              <p className="font-body text-base sm:text-xl leading-[1.6] text-[var(--gray-light)] max-w-[60ch]">
                {project.overview}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* 2. Unified 8 / 4 Case Study Body (single consistent grid rhythm from top to bottom) */}
      <section className="bg-obsidian py-14 md:py-20 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* LEFT MAIN COLUMN (8/12): Story, Outcomes, Deliverables, Gallery, Testimonial */}
            <div className="lg:col-span-8 space-y-12 md:space-y-16 order-2 lg:order-1">
              {/* Compact Outcomes Tile */}
              {results.length > 0 && (
                <div
                  className="pd-reveal rounded-[24px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.6)] p-6 sm:p-8"
                  style={{ '--i': 1 } as CSSProperties}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-6">
                    Outcomes
                  </p>
                  <div
                    className={`grid gap-6 ${
                      results.length === 1
                        ? 'grid-cols-1'
                        : results.length === 2
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1 sm:grid-cols-3'
                    }`}
                  >
                    {results.map((item, idx) => {
                      const { num, suffix } = splitStatValue(item.value);
                      return (
                        <div
                          key={`${item.value}-${idx}`}
                          className={
                            idx > 0
                              ? 'pt-6 border-t sm:pt-0 sm:border-t-0 sm:pl-6 sm:border-l border-white/[0.08]'
                              : ''
                          }
                        >
                          <p className="font-headline font-semibold text-4xl sm:text-5xl tracking-[-0.04em] leading-none tabular-nums text-[var(--white)]">
                            <span>{num}</span>
                            <span className="text-[var(--orange)]">{suffix}</span>
                          </p>
                          <p className="font-body text-sm leading-[1.5] text-[var(--gray-light)] mt-3">
                            {item.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* The Challenge */}
              {project.problem && (
                <div className="pd-reveal space-y-4" style={{ '--i': 2 } as CSSProperties}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)]">
                    The challenge
                  </p>
                  <p className="font-body text-lg sm:text-[19px] leading-[1.65] text-[var(--white)] max-w-[64ch]">
                    {project.problem}
                  </p>
                </div>
              )}

              {/* What I Built (numbered editorial hairline list) */}
              {solution.length > 0 && (
                <div className="pd-reveal space-y-5" style={{ '--i': 2 } as CSSProperties}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)]">
                    What I built
                  </p>
                  <ol className="border-t border-[var(--gray-dark)] m-0 p-0 list-none">
                    {solution.map((step, i) => (
                      <li
                        key={i}
                        className="grid grid-cols-[28px_1fr] gap-4 items-baseline py-5 border-b border-[var(--gray-dark)]"
                      >
                        <span className="font-mono text-xs text-[var(--orange)] tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-body text-[15px] sm:text-base leading-[1.65] text-[var(--gray-light)]">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Gallery */}
              {gallery.length > 0 && (
                <div className="space-y-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)]">
                    Gallery
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {gallery.map((item, idx) => (
                      <figure key={`${item.src}-${idx}`} className="space-y-2.5 m-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            lastGalleryTriggerRef.current = e.currentTarget;
                            setLightboxIdx(idx);
                          }}
                          className="group block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--gray-dark)] bg-[#0e0e0e] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
                        >
                          <img
                            src={item.src}
                            alt={item.alt || item.caption || `${project.title} screenshot ${idx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                          />
                        </button>
                        {item.caption && (
                          <figcaption className="font-body text-xs text-[var(--gray-light)]">
                            {item.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {/* Client Feedback */}
              {project.testimonial && project.testimonial.quote && (
                <div className="space-y-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gray)]">
                    Client feedback
                  </p>
                  <article className="testimonial-card">
                    <div>
                      <span
                        aria-hidden="true"
                        className="block font-headline text-5xl leading-[0.8] text-[var(--orange)] mb-4 select-none"
                      >
                        &ldquo;
                      </span>
                      <blockquote className="font-body text-[18px] sm:text-[19px] leading-[1.55] text-[var(--white)]">
                        {project.testimonial.quote}
                      </blockquote>
                    </div>
                    <div className="mt-7 pt-5 border-t border-white/[0.06] flex items-center gap-3">
                      {project.testimonial.avatar ? (
                        <img
                          src={project.testimonial.avatar}
                          alt={project.testimonial.name}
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
                          {getInitials(project.testimonial.name)}
                        </span>
                      )}
                      <div>
                        <p className="font-body text-sm font-medium text-[var(--white)]">
                          {project.testimonial.name}
                        </p>
                        {(project.testimonial.role || project.testimonial.company) && (
                          <p className="font-body text-xs text-[var(--gray-light)]">
                            {[project.testimonial.role, project.testimonial.company]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              )}
            </div>

            {/* RIGHT STICKY PROJECT SHEET (4/12): Thumbnail + Facts + Stack + Links + CTA */}
            <aside
              aria-label="Project details"
              className="pd-reveal lg:col-span-4 lg:sticky lg:top-28 self-start order-1 lg:order-2 rounded-[24px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.6)] overflow-hidden"
              style={{ '--i': 1 } as CSSProperties}
            >
              {/* Compact preview thumbnail (4:3 keeps entire sheet visible in one desktop viewport) */}
              {!coverFailed && project.card.image && (
                <div className="aspect-[4/3] w-full bg-[#141414] border-b border-white/[0.08] overflow-hidden">
                  <img
                    src={project.card.image}
                    alt={project.card.imageAlt || project.title}
                    loading="eager"
                    decoding="async"
                    onError={() => setCoverFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-7 space-y-6">
                {/* Key/value metadata matching homepage About facts panel */}
                {(project.category || metaRows.length > 0) && (
                  <dl className="m-0">
                    {project.category && (
                      <div className="flex items-baseline justify-between gap-4 pb-3.5 border-b border-white/[0.08]">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--gray)] shrink-0">
                          Category
                        </dt>
                        <dd className="font-body text-sm text-[var(--white)] text-right m-0">
                          {project.category}
                        </dd>
                      </div>
                    )}
                    {metaRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-4 py-3.5 border-b border-white/[0.08] last:border-b-0 last:pb-0"
                      >
                        <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--gray)] shrink-0">
                          {row.label}
                        </dt>
                        <dd className="font-body text-sm text-[var(--white)] text-right m-0">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {/* Stack chips */}
                {stack.length > 0 && (
                  <div className="pt-5 border-t border-white/[0.08]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--gray)] mb-3">
                      Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center px-2.5 py-1 rounded-full border border-white/[0.09] bg-[#0a0a0a] font-mono text-[10px] text-[var(--gray-light)] whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Links & primary action */}
                <div className="pt-5 border-t border-white/[0.08] space-y-3">
                  <a
                    href={SITE_CONFIG.CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[var(--orange)] text-void font-body text-sm font-semibold rounded-[2px] hover:bg-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
                  >
                    <span>Book a similar project</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </a>

                  {hasLiveLink && (
                    <a
                      href={project.links!.live!}
                      target="_blank"
                      rel="noopener"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[var(--gray-dark)] text-[var(--white)] font-body text-sm font-medium rounded-[2px] hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
                    >
                      <span>Visit live site</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {hasCaseStudyLink && (
                    <a
                      href={project.links!.caseStudy!}
                      target="_blank"
                      rel="noopener"
                      className="w-full inline-flex items-center justify-center gap-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--gray-light)] hover:text-[var(--orange)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                    >
                      <span>Read case study</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Adjacent Project Navigation + Signature Ember CTA (matches /services) */}
      <section className="bg-void py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-16">
          {(prev || next) && (
            <nav
              aria-label="Adjacent projects"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {prev && (
                <Link
                  to={`/work/${prev.slug}`}
                  className="group flex items-center gap-4 p-5 rounded-[20px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.55)] hover:border-[var(--orange)]/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <ProjectThumb
                      project={prev}
                      className="w-full h-full transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--gray)] group-hover:text-[var(--orange)] transition-colors">
                      ← Previous
                    </p>
                    <p className="font-headline font-semibold text-lg text-[var(--white)] truncate mt-1">
                      {prev.title}
                    </p>
                  </div>
                </Link>
              )}

              {next && (
                <Link
                  to={`/work/${next.slug}`}
                  className="group flex items-center justify-end gap-4 p-5 rounded-[20px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.55)] hover:border-[var(--orange)]/50 transition-colors text-right focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--gray)] group-hover:text-[var(--orange)] transition-colors">
                      Next →
                    </p>
                    <p className="font-headline font-semibold text-lg text-[var(--white)] truncate mt-1">
                      {next.title}
                    </p>
                  </div>
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <ProjectThumb
                      project={next}
                      className="w-full h-full transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                </Link>
              )}
            </nav>
          )}

          {/* Signature Ember Closing CTA Card */}
          <div className="svc-closing-cta rounded-[28px] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                Free 30-Minute Call
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] text-white">
                Have a project in mind?
              </h2>
              <p className="font-body text-base text-white/85 leading-relaxed max-w-[54ch]">
                Tell me what you&apos;re building and we&apos;ll scope the right approach together.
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

      {lightboxIdx !== null && gallery.length > 0 && (
        <GalleryLightbox
          items={gallery}
          activeIndex={lightboxIdx}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIdx}
        />
      )}
    </div>
  );
}
