import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { legal } from '@/data/portfolio';
import type { LegalPageContent } from '@/types/site';

type Kind = 'terms' | 'privacy';

export default function LegalPage() {
  const { pathname } = useLocation();
  const kind: Kind = pathname.includes('privacy') ? 'privacy' : 'terms';
  const page: LegalPageContent = kind === 'terms' ? legal.terms : legal.privacy;

  return (
    <>
      <Helmet>
        <title>{page.title} | Manish Gupta</title>
        <meta name="description" content={page.intro.slice(0, 160)} />
      </Helmet>
      <article className="pt-32 md:pt-40 pb-24 bg-obsidian">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link
            to="/"
            className="inline-block font-body text-sm text-ash hover:text-ink transition-colors mb-10"
          >
            ← Home
          </Link>
          <p className="font-mono text-xs text-ash mb-3">
            Updated {page.lastUpdated}
          </p>
          <h1 className="font-headline font-semibold text-4xl md:text-5xl tracking-[-0.03em] text-ink mb-6">
            {page.title}
          </h1>
          <p className="font-body text-stone text-lg leading-relaxed mb-12 border-b border-white/[0.08] pb-10">
            {page.intro}
          </p>

          <div className="space-y-10">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-headline font-medium text-xl text-ink mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-4 font-body text-stone leading-relaxed">
                  {section.paragraphs.map((p, i) => (
                    <p key={`${section.heading}-${i}`}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
