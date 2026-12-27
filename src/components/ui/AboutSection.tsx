import { useEffect, useRef, type CSSProperties } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import { SITE_CONFIG } from '@/site.config';

type FactItem = {
  label: string;
  value: string;
};

export const FACTS: FactItem[] = [
  { label: 'Experience', value: '4+ years' },
  { label: 'Focus', value: 'SaaS products & backends' },
  { label: 'Based in', value: 'India' },
  { label: 'Languages', value: 'English, Hindi, Marathi' },
  { label: 'Updates', value: 'WhatsApp' },
  { label: 'Support', value: '6 months after launch' },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      section.classList.add('is-visible', 'about-playing');
      return;
    }

    let revealed = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Pause the header status dot whenever the section is off-screen
        section.classList.toggle('about-playing', entry.isIntersecting);

        if (revealed || !entry.isIntersecting) return;

        // Short-viewport safeguard so tall mobile screens still trigger
        const cannotReachThreshold =
          entry.boundingClientRect.height > window.innerHeight * 0.9;

        if (
          entry.intersectionRatio >= 0.4 ||
          (cannotReachThreshold && entry.intersectionRatio >= 0.2)
        ) {
          revealed = true;
          section.classList.add('is-visible');
        }
      },
      { threshold: [0, 0.2, 0.4] },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-section bg-obsidian py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column (~7/12) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="about-reveal" style={{ '--i': 0 } as CSSProperties}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                About
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.06] tracking-[-0.03em] text-[var(--white)]">
                I build software that replaces manual work.
              </h2>
            </div>

            <p
              className="about-reveal font-body text-[19px] sm:text-[20px] leading-[1.6] text-[var(--white)] max-w-[54ch]"
              style={{ '--i': 1 } as CSSProperties}
            >
              I&apos;m Manish, a backend-focused full-stack engineer with 4+ years of experience
              building SaaS products, automations and web platforms. I like the unglamorous parts
              that make software dependable: clean data models, fast APIs and integrations that
              don&apos;t break.
            </p>

            <p
              className="about-reveal font-body text-[17px] sm:text-[18px] leading-[1.65] text-[var(--gray-light)] max-w-[56ch]"
              style={{ '--i': 2 } as CSSProperties}
            >
              My favourite projects start with a business running on phone calls, paper and
              spreadsheets, and end with one system that handles it all. I use AI to move faster
              and to build smart features into products, and I stay in touch on WhatsApp from
              kickoff through launch and the 6 months after.
            </p>

            <div
              className="about-reveal flex flex-wrap items-center gap-5 pt-2"
              style={{ '--i': 3 } as CSSProperties}
            >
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

          {/* Right column (~5/12): Facts panel */}
          <div className="lg:col-span-5">
            <aside aria-label="Quick facts" className="about-facts-panel">
              <div className="flex items-center gap-2.5 pb-5">
                <span aria-hidden="true" className="about-status-dot" />
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gray-light)]">
                  Open to SaaS projects
                </p>
              </div>

              <dl className="m-0">
                {FACTS.map((fact, index) => (
                  <div
                    key={fact.label}
                    className="about-fact-row"
                    style={{ '--i': index } as CSSProperties}
                  >
                    <span aria-hidden="true" className="about-row-line" />
                    <div className="about-row-content flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--gray)] shrink-0">
                        {fact.label}
                      </dt>
                      <dd className="about-fact-value font-body text-sm sm:text-[15px] text-[var(--white)] text-right m-0">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
