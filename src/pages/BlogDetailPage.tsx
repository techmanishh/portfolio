import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { getBlogById, getNextBlog, site } from '@/data/portfolio';

export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const item = id ? getBlogById(id) : undefined;
  const nextBlog = id ? getNextBlog(id) : undefined;

  if (!item) {
    return (
      <section className="min-h-[75vh] flex flex-col items-center justify-center px-6 bg-void text-center space-y-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)]">
          404
        </p>
        <h1 className="font-headline font-semibold text-3xl sm:text-4xl text-[var(--white)]">
          Article not found
        </h1>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--orange)] text-void font-body text-sm font-semibold rounded-[2px] hover:bg-[var(--white)] transition-colors"
        >
          ← Back to blog
        </Link>
      </section>
    );
  }

  const meta = (item.excerpt ?? item.content.replace(/<[^>]+>/g, '')).slice(0, 155);

  return (
    <>
      <Helmet>
        <title>{item.title} | Manish Gupta</title>
        <meta name="description" content={meta} />
        <link rel="canonical" href={`https://techmanish.com/blog/${item.id}`} />
      </Helmet>

      <article className="bg-void text-[var(--white)]">
        <header className="relative bg-void pt-28 md:pt-36 pb-12 md:pb-16 border-b border-white/[0.08] overflow-hidden">
          <div aria-hidden="true" className="svc-hero-glow pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 space-y-5">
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
                to="/blogs"
                className="text-[var(--gray-light)] hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[2px]"
              >
                Blog
              </Link>
              <span aria-hidden="true" className="text-[var(--gray)]">
                /
              </span>
              <span aria-current="page" className="text-[var(--orange)] truncate max-w-[220px] sm:max-w-none">
                {item.category ?? 'Article'}
              </span>
            </nav>

            <h1 className="font-headline font-semibold text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08] tracking-[-0.035em] text-[var(--white)]">
              {item.title}
            </h1>

            {item.excerpt && (
              <p className="font-body text-base sm:text-xl text-[var(--gray-light)] leading-relaxed max-w-[60ch]">
                {item.excerpt}
              </p>
            )}

            <p className="font-mono text-xs text-[var(--gray)] pt-1">
              {item.date} · {item.time}
            </p>
          </div>
        </header>

        <div className="bg-obsidian py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 mb-12">
            <div className="aspect-[16/9] rounded-[24px] border border-white/[0.08] bg-[#0e0e0e] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                width={1200}
                height={675}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover brightness-[0.92]"
              />
            </div>
          </div>

          <div className="max-w-[68ch] mx-auto px-5 sm:px-8">
            <div
              className="editorial-prose"
              dangerouslySetInnerHTML={{ __html: item.content }}
            />

            <div className="mt-16 pt-8 border-t border-[var(--gray-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm font-body text-[var(--gray-light)]">
              <p>
                Written by{' '}
                <Link to="/about" className="text-[var(--white)] hover:text-[var(--orange)] transition-colors">
                  {site.heroName}
                </Link>{' '}
                · Software Engineer, Mumbai
              </p>
              <Link to="/contact" className="text-[var(--orange)] hover:text-[var(--white)] transition-colors">
                Discuss this topic →
              </Link>
            </div>
          </div>
        </div>
      </article>

      {nextBlog && (
        <section className="bg-void py-16 md:py-20 border-t border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <Link
              to={`/blog/${nextBlog.id}`}
              className="group block p-6 sm:p-8 rounded-[24px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.55)] hover:border-[var(--orange)]/50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--gray)] group-hover:text-[var(--orange)] transition-colors mb-2">
                Next Article →
              </p>
              <p className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[var(--white)] group-hover:text-[var(--orange)] transition-colors">
                {nextBlog.title}
              </p>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
