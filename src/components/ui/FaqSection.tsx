import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Helmet } from 'react-helmet-async';
import { prefersReducedMotion } from '@/lib/motion';
import { SITE_CONFIG } from '@/site.config';

type FaqItem = {
  q: string;
  a: string;
  needsReview: boolean;
};

// Flip needsReview to false once verified to include an item in production builds and FAQPage JSON-LD.
export const FAQ: FaqItem[] = [
  {
    q: 'How does pricing work?',
    a: 'Every project gets a custom quote based on the work required. After a free 30-minute call, you receive a clear scope, a timeline and a price, so you know exactly what to expect before anything starts.',
    needsReview: false,
  },
  {
    q: 'How long will my project take?',
    a: 'It depends on the scope. As a rough guide: an MVP takes 4 to 8 weeks, automations and integrations 1 to 3 weeks, backend and API work 2 to 6 weeks, and websites or stores 1 to 3 weeks. Your quote includes an exact timeline.',
    needsReview: false,
  },
  {
    q: 'Who owns the code?',
    a: 'You do. Once the project is paid for in full, the code, the repository and everything deployed for you belong to you.',
    needsReview: false,
  },
  {
    q: 'How will we stay in touch?',
    a: 'I build in stages and share progress on WhatsApp, so you always know where things stand.',
    needsReview: false,
  },
  {
    q: "I'm not sure what I need. Where do I start?",
    a: "Book a free 30-minute call. Tell me the problem, and we'll scope the right solution together.",
    needsReview: false,
  },
];

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Review safety: items with needsReview: true render ONLY in dev builds
  const visibleFaqs = import.meta.env.DEV ? FAQ : FAQ.filter((item) => !item.needsReview);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      section.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        // Short-viewport safeguard if the expanded list exceeds viewport height
        const cannotReachThreshold =
          entry.boundingClientRect.height > window.innerHeight * 0.9;

        if (
          entry.intersectionRatio >= 0.3 ||
          (cannotReachThreshold && entry.intersectionRatio >= 0.15)
        ) {
          section.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: [0, 0.15, 0.3] },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // SEO: FAQPage JSON-LD built strictly from currently visible items
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: visibleFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="faq-section bg-void py-20 md:py-28 border-b border-white/[0.08]"
    >
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column (~4/12), sticky below nav on desktop */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                FAQ
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[var(--white)] leading-[1.06]">
                Questions, answered.
              </h2>
            </div>

            <p className="font-body text-sm sm:text-[15px] text-[var(--gray-light)] leading-relaxed max-w-[34ch]">
              Can&apos;t find yours? Ask me directly.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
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

          {/* Right column (~8/12): hairline-separated accordion */}
          <div className="lg:col-span-8 border-t border-[var(--gray-dark)]">
            {visibleFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const btnId = `faq-btn-${idx}`;
              const panelId = `faq-panel-${idx}`;

              return (
                <div
                  key={item.q}
                  className="faq-row border-b border-[var(--gray-dark)]"
                  style={{ '--i': idx } as CSSProperties}
                >
                  <h3 className="m-0">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="faq-trigger w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--orange)] rounded-[2px]"
                    >
                      <span className="flex flex-wrap items-center gap-3 min-w-0">
                        <span className="faq-question font-headline font-medium text-[19px] sm:text-[20px] leading-[1.3] tracking-[-0.015em] text-[var(--white)]">
                          {item.q}
                        </span>
                        {import.meta.env.DEV && item.needsReview && (
                          <span className="faq-review-badge font-mono text-[9px] uppercase tracking-[0.12em] shrink-0">
                            Review
                          </span>
                        )}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`faq-icon shrink-0 ${isOpen ? 'is-open' : ''}`}
                      >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path
                            d="M10 4V16M4 10H16"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className={`faq-answer-grid ${isOpen ? 'is-open' : ''}`}
                  >
                    <div className="overflow-hidden">
                      <p className="font-body text-[16px] sm:text-[17px] leading-[1.65] text-[var(--gray-light)] pb-7 max-w-[64ch]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
