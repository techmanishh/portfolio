import { useEffect, useRef, type CSSProperties } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

// Uses WhatsApp booking URL until a live Calendly link is configured
const BOOK_CALL_URL =
  'https://wa.me/919768809635?text=Hi%20Manish%2C%20I%27d%20like%20to%20book%20a%20free%20call.';
const WHATSAPP_URL =
  'https://wa.me/919768809635?text=Hi%20Manish%2C%20I%27d%20like%20to%20chat%20about%20my%20project.';

type WorkStep = {
  number: string;
  title: string;
  text: string;
  tag: string;
};

export const STEPS: WorkStep[] = [
  {
    number: '01',
    title: 'Discovery call',
    text: 'A free 30-minute call to understand your problem, your users and your goals.',
    tag: 'Free',
  },
  {
    number: '02',
    title: 'Scope & quote',
    text: 'You get a clear scope, a timeline and a quote based on the work required.',
    tag: 'Custom quote',
  },
  {
    number: '03',
    title: 'Build & updates',
    text: 'I build in stages and share progress on WhatsApp, so you always know where things stand.',
    tag: 'WhatsApp updates',
  },
  {
    number: '04',
    title: 'Launch & support',
    text: 'I deploy, hand over and stay available with 6 months of post-launch support.',
    tag: '6 months support',
  },
];

export function HowIWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      section.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          section.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-i-work"
      className="how-section bg-obsidian py-20 md:py-28 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section header matching Selected Work & Services */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
              How I Work
            </p>
            <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[var(--white)]">
              A simple process, no surprises.
            </h2>
          </div>
        </div>

        {/* Timeline */}
        <div className="how-timeline">
          <span aria-hidden="true" className="how-line-track" />
          <span aria-hidden="true" className="how-line-progress" />

          <ol className="how-steps">
            {STEPS.map((step, index) => (
              <li
                key={step.number}
                className="how-step"
                style={{ '--i': index } as CSSProperties}
              >
                <div className="how-node-wrap">
                  <span className="how-node font-mono text-xs font-medium tabular-nums">
                    {step.number}
                  </span>
                </div>

                <div className="how-step-reveal flex-1 flex flex-col w-full">
                  <div className="how-step-hover flex-1 flex flex-col gap-3">
                    <h3 className="font-headline font-medium text-[20px] leading-[1.2] tracking-[-0.02em] text-[var(--white)]">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm leading-[1.6] text-[var(--gray-light)]">
                      {step.text}
                    </p>
                    <div className="how-tag-wrap mt-auto pt-2">
                      <span className="how-tag font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--gray-light)]">
                        <span aria-hidden="true" className="how-tag-dot" />
                        <span>{step.tag}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Centered closing row */}
        <div className="how-closing mt-16 md:mt-20 pt-10 border-t border-white/[0.08] flex flex-col items-center text-center gap-5">
          <p className="font-body text-base text-[var(--white)]">
            Ready to start? Let&apos;s talk about your project.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={BOOK_CALL_URL}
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
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-[var(--gray-light)] hover:text-[var(--white)] border-b border-white/20 hover:border-[var(--orange)] pb-0.5 transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
