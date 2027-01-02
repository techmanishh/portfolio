import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { blogs } from '@/data/portfolio';

export default function BlogsPage() {
  const categories = [
    'All',
    ...(Array.from(new Set(blogs.map((b) => b.category).filter(Boolean))) as string[]),
  ];
  const [selected, setSelected] = useState('All');

  useEffect(() => {
    document.title = 'Blog | Manish Gupta';
  }, []);

  const filtered = selected === 'All' ? blogs : blogs.filter((b) => b.category === selected);
  const [lead, ...rest] = filtered;
  const countLabel = `${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'}`;

  return (
    <>
      <Helmet>
        <title>Blog | Manish Gupta</title>
        <meta
          name="description"
          content="Engineering field notes on Laravel, React, WordPress data pipelines, e-commerce edge cases, and pragmatic AI workflows."
        />
        <link rel="canonical" href="https://techmanish.com/blogs" />
      </Helmet>

      <section className="relative bg-void pt-28 md:pt-36 pb-16 md:pb-24 min-h-[85vh] overflow-hidden">
        <div aria-hidden="true" className="svc-hero-glow pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Unified minimal header matching /work and /services */}
          <header className="mb-8 md:mb-10">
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
                Blog
              </span>
            </nav>

            <h1 className="font-headline font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.04] text-[var(--white)]">
              Field notes &amp; essays.
            </h1>
            <p className="font-body text-base sm:text-lg text-[var(--gray-light)] leading-[1.6] max-w-[56ch] mt-5">
              Practical notes from building real applications, including architecture trade-offs,
              legacy modernization, and lessons learned in production.
            </p>
          </header>

          {/* Hairline filter toolbar matching /work */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 mb-10 md:mb-12 border-y border-white/[0.08]">
            {categories.length > 2 ? (
              <div
                className="flex flex-wrap items-center gap-2.5"
                role="group"
                aria-label="Filter articles by category"
              >
                {categories.map((cat) => {
                  const active = selected === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelected(cat)}
                      className={`inline-flex items-center px-4 py-2 rounded-full font-body text-xs font-medium leading-none transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] ${
                        active
                          ? 'bg-[var(--orange)] text-void border border-[var(--orange)]'
                          : 'bg-transparent border border-[var(--gray-dark)] text-[var(--gray-light)] hover:border-[var(--orange)] hover:text-[var(--white)]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div />
            )}

            <p
              role="status"
              aria-atomic="true"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] tabular-nums shrink-0"
            >
              {countLabel}
            </p>
          </div>

          {/* Lead essay card */}
          {lead && (
            <Link
              to={`/blog/${lead.id}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-5 sm:p-7 rounded-[24px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.6)] hover:border-[var(--orange)]/45 transition-colors mb-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
            >
              <div className="relative lg:col-span-7 aspect-[16/10] rounded-[16px] bg-surface overflow-hidden">
                <img
                  src={lead.image}
                  alt={lead.title}
                  width={1100}
                  height={688}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[var(--ease-editorial)] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--orange)]">
                  {lead.category ?? 'Essay'} · {lead.date}
                </p>
                <h2 className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15] text-[var(--white)] group-hover:text-[var(--orange)] transition-colors">
                  {lead.title}
                </h2>
                {lead.excerpt && (
                  <p className="font-body text-[15px] text-[var(--gray-light)] leading-relaxed max-w-[44ch]">
                    {lead.excerpt}
                  </p>
                )}
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--white)] pt-2">
                  Read article ({lead.time}) →
                </p>
              </div>
            </Link>
          )}

          {/* Editorial index */}
          {rest.length > 0 && (
            <div className="border-t border-[var(--gray-dark)]">
              {rest.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="group py-8 border-b border-[var(--gray-dark)] grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--orange)] rounded-[2px]"
                >
                  <span className="md:col-span-3 font-mono text-xs text-[var(--gray)] tabular-nums">
                    {post.date}
                  </span>
                  <div className="md:col-span-7">
                    <h2 className="font-headline text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--white)] group-hover:text-[var(--orange)] transition-colors mb-2">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="font-body text-sm text-[var(--gray-light)] leading-relaxed max-w-[58ch]">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <span className="md:col-span-2 md:text-right font-mono text-xs text-[var(--gray)]">
                    {post.time}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
