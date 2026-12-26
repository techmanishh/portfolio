import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { getServiceById, getProjectById } from '@/data/portfolio';
import { getRelatedProjectsForService } from '@/data/capabilities';

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const item = id ? getServiceById(id) : undefined;

  if (!item) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 bg-obsidian text-center">
        <h1 className="font-headline text-3xl text-ink mb-4">Service not found</h1>
        <Link to="/services" className="text-sm text-ember hover:underline">
          ← Back to services
        </Link>
      </section>
    );
  }

  const relatedProjects = getRelatedProjectsForService(item.id)
    .map((pid) => getProjectById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <Helmet>
        <title>{item.title} | Manish Gupta</title>
        <meta name="description" content={item.description} />
        <link rel="canonical" href={`https://techmanish.com/service/${item.id}`} />
      </Helmet>

      {/* Specification Header */}
      <article className="bg-void pt-32 md:pt-40 pb-16 md:pb-24 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <Link
            to="/services"
            className="inline-block font-body text-sm text-ash hover:text-ink transition-colors mb-10"
          >
            ← All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h1 className="font-headline font-semibold text-[clamp(2.3rem,5vw,4.25rem)] leading-[1.0] tracking-[-0.035em] text-ink mb-6">
                {item.title}
              </h1>
              <p className="font-body text-base md:text-lg text-stone leading-relaxed max-w-[54ch] mb-9">
                {item.description}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-ember text-void font-body text-sm font-semibold rounded-[2px] hover:bg-ink transition-colors duration-200"
              >
                Discuss this scope →
              </Link>
            </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden bg-void rounded-2xl border border-white/[0.08]">
                  <img
                    src="/images/theme/pillar-amber-glass.webp"
                    alt={item.title}
                    width={1152}
                    height={864}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover brightness-[0.95] contrast-[1.04]"
                  />
                </div>
              </div>
          </div>
        </div>
      </article>

      {/* Overview & Specification Ledger */}
      <section className="bg-obsidian py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-[68ch] mb-20">
            <h2 className="font-headline text-2xl font-semibold tracking-[-0.02em] text-ink mb-5">
              Overview
            </h2>
            <p className="font-body text-[16px] text-stone leading-[1.8]">
              {item.detailed_description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-20 pt-14 border-t border-white/[0.08]">
            <div>
              <h2 className="font-headline text-xl font-medium text-ink mb-6">
                What&apos;s Included
              </h2>
              <ul className="space-y-3.5 font-body text-sm text-stone leading-relaxed">
                {item.services_included.map((line) => (
                  <li key={line} className="flex gap-3 pb-3.5 border-b border-white/[0.06] last:border-0">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-ember shrink-0" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-12">
              <div>
                <h2 className="font-headline text-xl font-medium text-ink mb-6">
                  Deliverables
                </h2>
                <ul className="space-y-3 font-body text-sm text-ink/90 leading-relaxed">
                  {item.deliverables.map((d) => (
                    <li key={d}>· {d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-headline text-xl font-medium text-ink mb-6">
                  Expected Outcomes
                </h2>
                <ul className="space-y-3 font-body text-sm text-stone leading-relaxed">
                  {item.outcomes.map((o) => (
                    <li key={o}>· {o}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process & Related Projects */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-20">
          <div>
            <h2 className="font-headline text-2xl font-semibold tracking-[-0.02em] text-ink mb-8">
              Typical Process
            </h2>
            <div className="border-t border-white/[0.08]">
              {item.process.map((step) => (
                <div
                  key={step.step}
                  className="py-6 border-b border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="md:col-span-2 font-mono text-xs text-ember tabular-nums">
                    Step 0{step.step}
                  </span>
                  <h3 className="md:col-span-4 font-headline text-lg font-medium text-ink">
                    {step.title}
                  </h3>
                  <p className="md:col-span-6 font-body text-sm text-stone leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div>
              <h2 className="font-headline text-2xl font-semibold tracking-[-0.02em] text-ink mb-8">
                Related Work
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/project/${proj.id}`}
                    className="group block"
                  >
                    <div className="relative aspect-[16/10] bg-surface overflow-hidden mb-4">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        width={1344}
                        height={756}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[var(--ease-editorial)] motion-reduce:transition-none motion-reduce:transform-none"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-void/15 group-hover:opacity-0 transition-opacity duration-300 ease-[var(--ease-editorial)] pointer-events-none motion-reduce:transition-none"
                      />
                    </div>
                    <h3 className="font-headline text-xl font-medium text-ink group-hover:text-ember transition-colors">
                      {proj.title.split('—')[0].trim()} →
                    </h3>
                    <p className="font-body text-sm text-ash mt-1">
                      {proj.title.split('—')[1]?.trim()}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
