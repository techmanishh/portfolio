import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogs } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';

export default function BlogsPage() {
  const categories = [
    'All',
    ...(Array.from(new Set(blogs.map((b) => b.category).filter(Boolean))) as string[]),
  ];
  const [selected, setSelected] = useState('All');

  const filtered = selected === 'All' ? blogs : blogs.filter((b) => b.category === selected);
  const [lead, ...rest] = filtered;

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

      <section className="bg-void pt-32 md:pt-40 pb-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="pb-12 border-b border-white/[0.08]">
            <h1 className="font-headline font-semibold text-[clamp(2.75rem,6vw,5rem)] leading-[0.96] tracking-[-0.04em] text-ink mb-4">
              Blog
            </h1>
            <p className="font-body text-base text-stone max-w-[52ch]">
              Practical notes from building real applications, including architecture trade-offs,
              legacy modernization, and lessons learned in production.
            </p>
          </div>

          {categories.length > 2 && (
            <div className="flex flex-wrap gap-7 pt-6" role="tablist" aria-label="Filter articles">
              {categories.map((cat) => {
                const active = selected === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelected(cat)}
                    className={`relative pb-1.5 text-sm font-body transition-colors cursor-pointer ${
                      active ? 'text-ink' : 'text-ash hover:text-stone'
                    }`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId="writing-filter-line"
                        className="absolute left-0 right-0 bottom-0 h-[1px] bg-ember"
                        transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.editorial }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-obsidian py-12 md:py-20 min-h-[55vh]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Lead essay spread */}
          {lead && (
            <Link
              to={`/blog/${lead.id}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-white/[0.08] mb-12"
            >
              <div className="relative lg:col-span-7 aspect-[16/10] bg-surface overflow-hidden">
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
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-void/15 group-hover:opacity-0 transition-opacity duration-300 ease-[var(--ease-editorial)] pointer-events-none motion-reduce:transition-none"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs text-ember">
                  {lead.category ?? 'Essay'} · {lead.date}
                </p>
                <h2 className="font-headline font-semibold text-2xl sm:text-3xl md:text-4xl tracking-[-0.03em] leading-[1.12] text-ink group-hover:text-ember transition-colors">
                  {lead.title}
                </h2>
                {lead.excerpt && (
                  <p className="font-body text-[15px] text-stone leading-relaxed max-w-[44ch]">
                    {lead.excerpt}
                  </p>
                )}
                <p className="font-body text-sm text-ink pt-2">
                  Read article ({lead.time}) →
                </p>
              </div>
            </Link>
          )}

          {/* Chronological editorial index (no cards!) */}
          <div className="border-t border-white/[0.08] first:border-t-0">
            {rest.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group py-8 border-b border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-3 font-mono text-xs text-ash tabular-nums">
                  {post.date}
                </span>
                <div className="md:col-span-7">
                  <h2 className="font-headline text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink group-hover:text-ember transition-colors mb-2">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="font-body text-sm text-stone leading-relaxed max-w-[58ch]">
                      {post.excerpt}
                    </p>
                  )}
                </div>
                <span className="md:col-span-2 md:text-right font-mono text-xs text-ash">
                  {post.time}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
