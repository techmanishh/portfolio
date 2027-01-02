import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  getCategories,
  getProjects,
  useProjectsSync,
} from '@/data/projects';
import { WorkCard } from '@/components/ui/FeaturedWorkCards';
import { prefersReducedMotion } from '@/lib/motion';
import { SITE_CONFIG } from '@/site.config';

export function WorkClosingStrip() {
  return (
    <div className="mt-20 md:mt-24 pt-12 border-t border-[var(--gray-dark)] flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)]">
          Next Step
        </p>
        <h2 className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[var(--white)]">
          Have a project in mind?
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <a
          href={SITE_CONFIG.CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[var(--orange)] text-void font-body text-sm font-semibold rounded-[2px] hover:bg-[var(--white)] transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
        >
          <span>Book a free call</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          >
            →
          </span>
        </a>

        <a
          href={SITE_CONFIG.WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-sm text-[var(--gray-light)] hover:text-[var(--white)] border-b border-white/20 hover:border-[var(--orange)] pb-0.5 transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function WorkPage() {
  useProjectsSync();
  const [searchParams, setSearchParams] = useSearchParams();
  const sectionRef = useRef<HTMLElement>(null);
  const [isFiltering, setIsFiltering] = useState(false);

  const allProjects = getProjects();
  const categories = getCategories();
  const rawCategory = searchParams.get('category') || 'All';
  const activeCategory =
    rawCategory === 'All' || categories.includes(rawCategory) ? rawCategory : rawCategory;

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return allProjects;
    return allProjects.filter((p) => p.category === activeCategory);
  }, [allProjects, activeCategory]);

  useEffect(() => {
    document.title = 'Work | Manish Gupta';
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      section.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleSelectCategory = (category: string) => {
    if (category === activeCategory) return;

    const applyFilter = () => {
      const next = new URLSearchParams(searchParams);
      if (category === 'All') {
        next.delete('category');
      } else {
        next.set('category', category);
      }
      setSearchParams(next, { replace: true });
      setIsFiltering(false);
    };

    if (prefersReducedMotion()) {
      applyFilter();
      return;
    }

    setIsFiltering(true);
    window.setTimeout(applyFilter, 160);
  };

  const countLabel = `${filteredProjects.length} ${
    filteredProjects.length === 1 ? 'project' : 'projects'
  }`;

  return (
    <section
      ref={sectionRef}
      className="work-page-section bg-void pt-28 md:pt-36 pb-20 md:pb-28 min-h-[85vh]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Minimal header: unified breadcrumb + display heading */}
        <header className="work-page-reveal mb-8 md:mb-10" style={{ '--i': 0 } as CSSProperties}>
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
              Work
            </span>
          </nav>

          <h1 className="font-headline font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.04] text-[var(--white)]">
            Projects I&apos;ve built.
          </h1>
        </header>

        {/* Minimal toolbar: wrapping filter chips on left, live project count on right */}
        <div
          className="work-page-reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 mb-8 md:mb-10 border-y border-white/[0.08]"
          style={{ '--i': 1 } as CSSProperties}
        >
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="Filter projects by category"
          >
            {['All', ...categories].map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`inline-flex items-center px-4 py-2 rounded-full font-body text-xs font-medium leading-none transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] ${
                    isActive
                      ? 'bg-[var(--orange)] text-void border border-[var(--orange)]'
                      : 'bg-transparent border border-[var(--gray-dark)] text-[var(--gray-light)] hover:border-[var(--orange)] hover:text-[var(--white)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p
            role="status"
            aria-atomic="true"
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] tabular-nums shrink-0"
          >
            {countLabel}
          </p>
        </div>

        {/* Uniform 3 / 2 / 1 grid */}
        <div
          className={`work-page-grid ${isFiltering ? 'is-fading' : ''}`}
        >
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.slug}
                  className="work-page-reveal"
                  style={{ '--i': Math.min(index, 3) } as CSSProperties}
                >
                  <WorkCard
                    project={project}
                    index={index}
                    uniform
                    lazyImage={index >= 3}
                    filledTag={index % 2 === 1}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 px-6 rounded-[24px] border border-[var(--gray-dark)] bg-[#0e0e0e] text-center space-y-4">
              <p className="font-headline text-xl text-[var(--white)]">
                No projects match &ldquo;{activeCategory}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => handleSelectCategory('All')}
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-[var(--orange)] text-void font-body text-xs font-semibold hover:bg-[var(--white)] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
              >
                Show all projects
              </button>
            </div>
          )}
        </div>

        <WorkClosingStrip />
      </div>
    </section>
  );
}
