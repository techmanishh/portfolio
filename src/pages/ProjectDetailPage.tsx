import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { getProjectById, getNextProject } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const item = id ? getProjectById(id) : undefined;
  const nextProject = id ? getNextProject(id) : undefined;
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    setActiveImage(null);
  }, [id]);

  if (!item) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 bg-obsidian text-center">
        <h1 className="font-headline text-3xl text-ink mb-4">Project not found</h1>
        <Link to="/projects" className="text-sm text-ember hover:underline">
          ← Back to work archive
        </Link>
      </section>
    );
  }

  const metaDesc = (item.summary ?? item.content).slice(0, 155);
  const currentImage = activeImage || item.image;
  const allImages = Array.from(new Set([item.image, ...(item.gallery ?? [])]));
  const [shortTitle, subtitle] = item.title.split('—').map((s) => s.trim());

  return (
    <>
      <Helmet>
        <title>{item.title} | Manish Gupta</title>
        <meta name="description" content={metaDesc} />
        <link rel="canonical" href={`https://techmanish.com/project/${item.id}`} />
      </Helmet>

      {/* Editorial header */}
      <article className="bg-void pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <Link
            to="/projects"
            className="inline-block font-body text-sm text-ash hover:text-ink transition-colors mb-10"
          >
            ← Work Archive
          </Link>

          <div className="max-w-4xl mb-12">
            <h1 className="font-headline font-semibold text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.04em] text-ink">
              {shortTitle}
            </h1>
            {subtitle && (
              <p className="font-serif italic text-2xl sm:text-3xl text-stone mt-3">
                {subtitle}
              </p>
            )}
          </div>

          {/* Minimal horizontal metadata ledger */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-7 border-y border-white/[0.08] mb-14 text-sm font-body">
            <div>
              <dt className="text-xs text-ash mb-1.5">Domain</dt>
              <dd className="text-ink">{item.tags.slice(0, 2).join(', ')}</dd>
            </div>
            <div>
              <dt className="text-xs text-ash mb-1.5">Primary Stack</dt>
              <dd className="font-mono text-xs text-stone leading-relaxed">
                {(item.stack ?? []).join(', ')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ash mb-1.5">Scope</dt>
              <dd className="text-stone">{item.tags.slice(2, 4).join(', ') || 'End-to-end delivery'}</dd>
            </div>
            <div>
              <dt className="text-xs text-ash mb-1.5">Access</dt>
              <dd>
                {item.is_public && item.live_url ? (
                  <a
                    href={item.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ember hover:text-ink transition-colors"
                  >
                    Visit live site ↗
                  </a>
                ) : (
                  <span className="text-stone">Private production platform</span>
                )}
              </dd>
            </div>
          </dl>

          {/* Hero visual plate + subtle thumbnail switcher */}
          <div className="space-y-4">
            <div className="relative aspect-[16/9] bg-surface overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage}
                  src={currentImage}
                  alt={item.title}
                  width={1400}
                  height={788}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.editorial }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {allImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {allImages.map((src, i) => {
                  const active = src === currentImage;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImage(src)}
                      aria-label={`View image ${i + 1}`}
                      aria-pressed={active}
                      className={`shrink-0 w-28 sm:w-36 aspect-[16/10] overflow-hidden border transition-[opacity,border-color] duration-200 ease-[var(--ease-editorial)] cursor-pointer ${
                        active
                          ? 'border-ember opacity-100'
                          : 'border-white/10 opacity-55 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${shortTitle} screen ${i + 1}`}
                        width={160}
                        height={100}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <p className="text-xs font-body text-ash">
              Note: Visual mockups are representative and do not expose confidential client data.
            </p>
          </div>
        </div>
      </article>

      {/* Narrative body — readable single column + stark Problem/Solution spread */}
      <section className="bg-obsidian py-20 md:py-28 border-t border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-[68ch] space-y-6 font-body text-[17px] text-stone leading-[1.8] mb-20">
            {item.summary && (
              <p className="font-headline text-2xl sm:text-[1.7rem] leading-[1.4] tracking-[-0.02em] text-ink font-normal mb-8">
                {item.summary}
              </p>
            )}
            {item.content.split(/\n\n+/).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {(item.problem || item.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 py-14 border-y border-white/[0.08]">
              {item.problem && (
                <div>
                  <h2 className="font-headline text-xl font-medium text-ink mb-4">
                    The Problem
                  </h2>
                  <p className="font-body text-[15px] text-stone leading-[1.75] max-w-[56ch]">
                    {item.problem}
                  </p>
                </div>
              )}
              {item.solution && (
                <div>
                  <h2 className="font-headline text-xl font-medium text-ember mb-4">
                    The Approach
                  </h2>
                  <p className="font-body text-[15px] text-ink/90 leading-[1.75] max-w-[56ch]">
                    {item.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Features & Technical Highlights */}
          {(item.features?.length || item.highlights?.length) ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 py-20 border-b border-white/[0.08]">
              {item.features && item.features.length > 0 && (
                <div className="lg:col-span-6">
                  <h2 className="font-headline text-2xl font-semibold tracking-[-0.02em] text-ink mb-7">
                    Capabilities Delivered
                  </h2>
                  <ul className="space-y-4 font-body text-[15px] text-stone leading-relaxed">
                    {item.features.map((f, i) => (
                      <li key={i} className="flex gap-4 border-b border-white/[0.06] pb-4 last:border-0">
                        <span className="font-mono text-xs text-ember pt-1 tabular-nums shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <div className="lg:col-span-6">
                  <h2 className="font-headline text-2xl font-semibold tracking-[-0.02em] text-ink mb-7">
                    Engineering Highlights
                  </h2>
                  <ul className="space-y-4 font-body text-[15px] text-ink/90 leading-relaxed">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3 border-b border-white/[0.06] pb-4 last:border-0">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-ember shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : null}

          {/* Impact & Learnings */}
          {(item.impact?.length || item.learnings?.length || item.challenges?.length) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-16">
              {item.challenges && item.challenges.length > 0 && (
                <div>
                  <h2 className="font-headline text-lg font-medium text-ink mb-5">
                    Challenges
                  </h2>
                  <ul className="space-y-3.5 font-body text-sm text-stone leading-relaxed">
                    {item.challenges.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
              {item.impact && item.impact.length > 0 && (
                <div>
                  <h2 className="font-headline text-lg font-medium text-ember mb-5">
                    Verified Outcomes
                  </h2>
                  <ul className="space-y-3.5 font-body text-sm text-ink/90 leading-relaxed">
                    {item.impact.map((imp, i) => (
                      <li key={i}>{imp}</li>
                    ))}
                  </ul>
                </div>
              )}
              {item.learnings && item.learnings.length > 0 && (
                <div>
                  <h2 className="font-headline text-lg font-medium text-ink mb-5">
                    Takeaways
                  </h2>
                  <ul className="space-y-3.5 font-body text-sm text-stone leading-relaxed">
                    {item.learnings.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Next project transition */}
      {nextProject && (
        <section className="bg-void py-20 md:py-24 border-t border-white/[0.08]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
            <p className="font-body text-xs text-ash mb-3">Next Case Study</p>
            <Link
              to={`/project/${nextProject.id}`}
              className="group inline-flex items-baseline gap-4 font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ink hover:text-ember transition-colors"
            >
              <span>{nextProject.title.split('—')[0].trim()}</span>
              <span aria-hidden="true" className="text-ember group-hover:translate-x-1 transition-transform duration-200 ease-[var(--ease-editorial)] motion-reduce:transition-none motion-reduce:transform-none">
                →
              </span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
