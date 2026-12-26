import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { getBlogById, getNextBlog, site } from '@/data/portfolio';

export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const item = id ? getBlogById(id) : undefined;
  const nextBlog = id ? getNextBlog(id) : undefined;

  if (!item) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 bg-obsidian text-center">
        <h1 className="font-headline text-3xl text-ink mb-4">Article not found</h1>
        <Link to="/blogs" className="text-sm text-ember hover:underline">
          ← Back to writing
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

      <article className="bg-obsidian pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link
            to="/blogs"
            className="inline-block font-body text-sm text-ash hover:text-ink transition-colors mb-10"
          >
            ← Blog
          </Link>

          <p className="font-mono text-xs text-ember mb-4">
            {item.category ?? 'Engineering'} · {item.date} · {item.time}
          </p>

          <h1 className="font-headline font-semibold text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08] tracking-[-0.035em] text-ink mb-6">
            {item.title}
          </h1>

          {item.excerpt && (
            <p className="font-body text-lg text-stone leading-relaxed mb-12">
              {item.excerpt}
            </p>
          )}
        </div>

        <div className="max-w-5xl mx-auto px-5 sm:px-8 mb-14">
          <div className="aspect-[16/9] bg-surface overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              width={1200}
              height={675}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover brightness-[0.9]"
            />
          </div>
        </div>

        <div className="max-w-[66ch] mx-auto px-5 sm:px-8">
          <div
            className="editorial-prose"
            dangerouslySetInnerHTML={{ __html: item.content }}
          />

          <div className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm font-body text-stone">
            <p>
              Written by{' '}
              <Link to="/about" className="text-ink hover:text-ember transition-colors">
                {site.heroName}
              </Link>{' '}
              · Software Engineer, Mumbai
            </p>
            <Link to="/contact" className="text-ember hover:text-ink transition-colors">
              Discuss this topic →
            </Link>
          </div>
        </div>
      </article>

      {nextBlog && (
        <section className="bg-void py-20 border-t border-white/[0.08]">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <p className="font-body text-xs text-ash mb-3">Next Article</p>
            <Link
              to={`/blog/${nextBlog.id}`}
              className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-ink hover:text-ember transition-colors"
            >
              {nextBlog.title} →
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
