import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'saas', label: 'Platforms' },
  { id: 'website', label: 'Websites' },
  { id: 'ecom', label: 'E-Commerce' },
] as const;

const CATEGORY_NAME: Record<string, string> = {
  saas: 'Platform / SaaS',
  website: 'Web Experience',
  ecom: 'E-Commerce',
};

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>('all');
  const [view, setView] = useState<'editorial' | 'index'>('editorial');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered = projects.filter((p) => filter === 'all' || p.category === filter);
  const hoveredProject = hoveredId ? filtered.find((p) => p.id === hoveredId) : undefined;

  return (
    <>
      <Helmet>
        <title>Work | Manish Gupta</title>
        <meta
          name="description"
          content="Selected software engineering case studies: SaaS platforms, government data dashboards, D2C e-commerce, and custom web builds."
        />
        <link rel="canonical" href="https://techmanish.com/projects" />
      </Helmet>

      {/* Calm masthead */}
      <section className="bg-void pt-32 md:pt-40 pb-12 md:pb-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/[0.08]">
              <div>
                <h1 className="font-headline font-semibold text-[clamp(2.75rem,6vw,5rem)] leading-[0.96] tracking-[-0.04em] text-ink mb-4">
                  Work Archive
                </h1>
              <p className="font-body text-base text-stone max-w-[52ch]">
                Production platforms, custom web applications, e-commerce storefronts, and
                public-sector data systems delivered end-to-end.
              </p>
            </div>

            {/* Minimal view switch */}
            <div className="flex items-center gap-6 self-start lg:self-end text-sm font-body">
              <div className="flex items-center gap-4" role="group" aria-label="Layout view">
                <button
                  type="button"
                  onClick={() => setView('editorial')}
                  aria-pressed={view === 'editorial'}
                  className={`pb-1 border-b transition-colors cursor-pointer ${
                    view === 'editorial'
                      ? 'text-ink border-ember'
                      : 'text-ash border-transparent hover:text-stone'
                  }`}
                >
                  Editorial
                </button>
                <button
                  type="button"
                  onClick={() => setView('index')}
                  aria-pressed={view === 'index'}
                  className={`pb-1 border-b transition-colors cursor-pointer ${
                    view === 'index'
                      ? 'text-ink border-ember'
                      : 'text-ash border-transparent hover:text-stone'
                  }`}
                >
                  Index
                </button>
              </div>
            </div>
          </div>

          {/* Underline category tabs */}
          <div
            className="flex flex-wrap items-center gap-7 pt-6"
            role="tablist"
            aria-label="Filter projects"
          >
            {CATEGORIES.map((tab) => {
              const active = filter === tab.id;
              const count =
                tab.id === 'all'
                  ? projects.length
                  : projects.filter((p) => p.category === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-1.5 text-sm font-body transition-colors cursor-pointer ${
                    active ? 'text-ink' : 'text-ash hover:text-stone'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="ml-1.5 font-mono text-[11px] text-ash tabular-nums">
                    {count}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="work-filter-line"
                      className="absolute left-0 right-0 bottom-0 h-[1px] bg-ember"
                      transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.editorial }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main content area — Editorial spreads OR Swiss tabular index */}
      <section className="bg-obsidian py-16 md:py-24 min-h-[50vh]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <AnimatePresence mode="wait">
            {view === 'editorial' ? (
              <motion.div
                key={`editorial-${filter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE.editorial }}
                className="space-y-24 md:space-y-32"
              >
                {filtered.map((project, idx) => {
                  const reversed = idx % 2 === 1;
                  const shortTitle = project.title.split('—')[0].trim();
                  const subtitle = project.title.split('—')[1]?.trim();

                  return (
                    <article
                      key={project.id}
                      className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                    >
                      <Link
                        to={`/project/${project.id}`}
                        className={`relative lg:col-span-7 block overflow-hidden bg-surface aspect-[16/10] ${
                          reversed ? 'lg:order-2' : ''
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          width={1100}
                          height={688}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={idx === 0 ? 'high' : undefined}
                          className="w-full h-full object-cover contrast-[1.04] group-hover:scale-[1.03] transition-transform duration-500 ease-[var(--ease-editorial)] motion-reduce:transition-none motion-reduce:transform-none"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-void/15 group-hover:opacity-0 transition-opacity duration-300 ease-[var(--ease-editorial)] pointer-events-none motion-reduce:transition-none"
                        />
                      </Link>

                      <div
                        className={`lg:col-span-5 space-y-5 ${
                          reversed ? 'lg:order-1 lg:pr-4' : 'lg:pl-4'
                        }`}
                      >
                        <div className="flex items-center gap-3 font-mono text-xs text-ember">
                          <span>{(project.category && CATEGORY_NAME[project.category]) || 'Case Study'}</span>
                          {project.tags[0] && (
                            <>
                              <span className="text-white/20">/</span>
                              <span className="text-ash">{project.tags[0]}</span>
                            </>
                          )}
                        </div>

                        <Link to={`/project/${project.id}`} className="block">
                          <h2 className="font-headline font-semibold text-2xl sm:text-3xl md:text-4xl tracking-[-0.03em] leading-[1.1] text-ink group-hover:text-ember transition-colors">
                            {shortTitle}
                          </h2>
                          {subtitle && (
                            <p className="font-body text-sm text-ash mt-2">{subtitle}</p>
                          )}
                        </Link>

                        <p className="font-body text-[15px] text-stone leading-[1.7] max-w-[44ch]">
                          {project.summary ?? project.content.slice(0, 160)}
                        </p>

                        {project.stack && project.stack.length > 0 && (
                          <p className="font-mono text-xs text-ash">
                            {project.stack.slice(0, 4).join(' · ')}
                          </p>
                        )}

                        <div className="pt-2 flex flex-wrap items-center gap-7 text-sm font-body">
                          <Link
                            to={`/project/${project.id}`}
                            className="text-ink border-b border-white/25 pb-1 hover:border-ember hover:text-ember transition-colors"
                          >
                            Read case study →
                          </Link>
                          {project.is_public && project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-ash hover:text-ink transition-colors"
                            >
                              Live site ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key={`index-${filter}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE.editorial }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
              >
                <div className="lg:col-span-8 border-t border-white/[0.08]">
                  {filtered.map((project, idx) => (
                    <Link
                      key={project.id}
                      to={`/project/${project.id}`}
                      onMouseEnter={() => setHoveredId(project.id)}
                      onFocus={() => setHoveredId(project.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="group py-6 border-b border-white/[0.08] grid grid-cols-12 gap-4 items-baseline"
                    >
                      <span className="col-span-2 sm:col-span-1 font-mono text-xs text-ash tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="col-span-10 sm:col-span-6 font-headline text-xl font-medium text-ink group-hover:text-ember transition-colors">
                        {project.title.split('—')[0].trim()}
                      </span>
                      <span className="hidden sm:block sm:col-span-3 text-sm font-body text-stone">
                        {(project.category && CATEGORY_NAME[project.category]) || 'Project'}
                      </span>
                      <span className="hidden sm:block sm:col-span-2 text-right font-mono text-xs text-ash group-hover:text-ember transition-colors">
                        {project.is_public ? 'Live ↗' : 'Case →'}
                      </span>
                    </Link>
                  ))}
                </div>

                {/* Quiet desktop preview frame */}
                <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
                  <div className="aspect-[16/10] bg-surface overflow-hidden">
                    <AnimatePresence mode="wait">
                      {(hoveredProject ?? filtered[0]) && (
                        <motion.img
                          key={(hoveredProject ?? filtered[0]).id}
                          src={(hoveredProject ?? filtered[0]).image}
                          alt={(hoveredProject ?? filtered[0]).title}
                          width={1344}
                          height={756}
                          decoding="async"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.editorial }}
                          className="w-full h-full object-cover brightness-[0.9]"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                  {(hoveredProject ?? filtered[0]) && (
                    <p className="font-mono text-xs text-ash mt-3">
                      {((hoveredProject ?? filtered[0]).stack ?? []).join(' · ')}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
