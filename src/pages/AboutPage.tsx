import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { site, workItems, educationItems, certifications } from '@/data/portfolio';
import { STACK_LAYERS } from '@/data/capabilities';
import { DownloadResumeButton } from '@/components/ui/DownloadResumeButton';
import { MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from '@/lib/motion';
import { SITE_CONFIG } from '@/site.config';

function splitStat(raw: string): { num: string; suffix: string } {
  const match = raw.match(/^([\d.,]+)(.*)$/);
  if (!match) return { num: raw, suffix: '' };
  return { num: match[1], suffix: match[2] };
}

function splitLeadLocation(text: string): { lead: string; rest: string } {
  const idx = text.indexOf(' · ');
  if (idx === -1) return { lead: '', rest: text };
  return { lead: text.slice(0, idx), rest: text.slice(idx + 3) };
}

export default function AboutPage() {
  const { about } = site;
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reveals = root.querySelectorAll<HTMLElement>('.svc-page-reveal');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -32px 0px' },
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const facts = [
    { label: 'Role', value: about.currently.role },
    { label: 'Company', value: about.currently.company },
    { label: 'Based in', value: about.currently.location },
    { label: 'Languages', value: 'English, Hindi, Marathi' },
    { label: 'Availability', value: about.currently.open_to, accent: true },
  ];

  return (
    <div ref={pageRef} className="bg-void text-[var(--white)]">
      <Helmet>
        <title>About | Manish Gupta</title>
        <meta
          name="description"
          content="About Manish Gupta, Software Engineer at Vistaar Digital based in Mumbai, building full-stack web applications, SaaS platforms, mobile apps, and cloud systems."
        />
        <link rel="canonical" href="https://techmanish.com/about" />
      </Helmet>

      {/* 1. Calm Split Editorial Hero */}
      <section className="relative bg-void pt-28 md:pt-36 pb-16 md:pb-24 border-b border-white/[0.08] overflow-hidden">
        <div aria-hidden="true" className="svc-hero-glow pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.reveal, ease: MOTION_EASE.editorial }}
              className="lg:col-span-7 space-y-6"
            >
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]"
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
                  About
                </span>
              </nav>

              <h1 className="font-headline font-semibold text-4xl sm:text-5xl lg:text-[4rem] leading-[1.03] tracking-[-0.035em] text-[var(--white)] max-w-[19ch]">
                Full ownership from architecture to launch.
              </h1>

              <p className="font-body text-[17px] sm:text-[19px] text-[var(--gray-light)] leading-[1.65] max-w-[54ch]">
                {about.body_paragraph1}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={SITE_CONFIG.CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[var(--orange)] text-void font-body text-sm font-semibold rounded-[2px] hover:bg-[var(--white)] transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
                >
                  <span>Book a free call</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </a>
                <DownloadResumeButton label="Download Resume" />
                <Link
                  to="/work"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] hover:text-[var(--orange)] border-b border-white/20 hover:border-[var(--orange)] pb-0.5 transition-colors whitespace-nowrap ml-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)] rounded-[1px]"
                >
                  <span>View work</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Sleek Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.reveal, delay: 0.08, ease: MOTION_EASE.editorial }}
              className="lg:col-span-5"
            >
              <div className="max-w-[400px] lg:ml-auto rounded-[24px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.65)] overflow-hidden">
                <div className="relative aspect-[4/4.3] flex items-end justify-center overflow-hidden bg-[#0a0a0a]">
                  <div
                    className="absolute inset-0 pointer-events-none"
                    aria-hidden="true"
                    style={{
                      background:
                        'radial-gradient(ellipse 72% 62% at 50% 42%, rgba(232, 80, 2, 0.28) 0%, rgba(193, 8, 1, 0.11) 48%, transparent 78%)',
                    }}
                  />
                  <img
                    src={site.heroPortrait}
                    alt={site.heroName}
                    width={725}
                    height={1249}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="relative z-10 h-[94%] w-auto object-contain object-bottom grayscale contrast-[1.12] brightness-[0.92]"
                  />
                </div>

                <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[var(--orange)] shrink-0"
                    />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--white)] truncate">
                      {about.currently.location}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--gray-light)] shrink-0">
                    IST · UTC+5:30
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Proof Strip + Narrative Story & Principles */}
      <section className="bg-obsidian py-16 md:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Architectural 4-stat strip echoing homepage ResultsSection */}
          <div className="svc-page-reveal is-visible grid grid-cols-2 lg:grid-cols-4 border-t border-b border-white/[0.08]">
            {about.stats.map((stat, idx) => {
              const { num, suffix } = splitStat(stat.value);
              return (
                <div
                  key={stat.label}
                  className={`py-8 md:py-10 ${
                    idx % 2 === 1 ? 'pl-6 border-l border-white/[0.08]' : 'pr-6'
                  } ${
                    idx >= 2
                      ? 'border-t border-white/[0.08] lg:border-t-0 lg:pl-8 lg:border-l'
                      : 'lg:pr-8'
                  }`}
                >
                  <p className="font-headline font-semibold text-4xl sm:text-5xl lg:text-[3.75rem] leading-none tracking-[-0.035em] text-[var(--white)] tabular-nums">
                    {num}
                    {suffix && <span className="text-[var(--orange)]">{suffix}</span>}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mt-3">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 4/8 Story & Quick Facts */}
          <div className="svc-page-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 md:pt-24 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                  Story
                </p>
                <h2 className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.12] text-[var(--white)]">
                  One engineer across every layer.
                </h2>
              </div>

              <aside
                aria-label="Quick facts"
                className="rounded-[20px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.6)] p-6"
              >
                <dl className="m-0 divide-y divide-white/[0.08]">
                  {facts.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--gray)] shrink-0">
                        {item.label}
                      </dt>
                      <dd
                        className={`font-body text-sm text-right m-0 ${
                          item.accent ? 'text-[var(--orange)]' : 'text-[var(--white)]'
                        }`}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>

            <div className="lg:col-span-8 space-y-14">
              <div className="space-y-6 font-body text-[18px] sm:text-[20px] leading-[1.68] max-w-[58ch]">
                <p className="text-[var(--white)]">{about.body_paragraph2}</p>
                <p className="text-[var(--gray-light)]">{about.body_closing}</p>
              </div>

              {/* Numbered Principles Ledger (replaces generic boxed cards) */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gray)] mb-4">
                  How I work
                </p>
                <div className="border-t border-white/[0.12] divide-y divide-white/[0.08]">
                  {about.values.map((v, idx) => (
                    <div
                      key={v.title}
                      className="group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 items-baseline transition-colors duration-200 hover:bg-white/[0.015] -mx-2 px-2 rounded-lg"
                    >
                      <span className="sm:col-span-1 font-mono text-[11px] text-[var(--orange)] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="sm:col-span-4 font-headline text-xl font-medium text-[var(--white)] transition-colors duration-200 group-hover:text-[var(--orange)]">
                        {v.title}
                      </h3>
                      <p className="sm:col-span-7 font-body text-[15px] text-[var(--gray-light)] leading-[1.65]">
                        {v.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Career Timeline, Education & Recognition */}
      <section className="bg-void py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-20 md:space-y-24">
          {/* Experience Timeline (4/8) */}
          <div className="svc-page-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                Career
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[var(--white)]">
                Experience
              </h2>
              <p className="font-body text-[15px] text-[var(--gray-light)] leading-[1.6] mt-3 max-w-[34ch]">
                Building agency-scale products, APIs, and custom platforms for startups and businesses.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="relative pl-7 sm:pl-9 border-l border-white/[0.12] space-y-12">
                {workItems.map((item, idx) => {
                  const { lead, rest } = splitLeadLocation(item.subtitle);
                  const isCurrent = idx === 0;
                  return (
                    <article key={item.title} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[33px] sm:-left-[41px] top-1.5 w-2.5 h-2.5 rounded-full border ${
                          isCurrent
                            ? 'bg-[var(--orange)] border-[var(--orange)] shadow-[0_0_0_4px_rgba(232,80,2,0.18)]'
                            : 'bg-void border-white/35'
                        }`}
                      />

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2.5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--orange)] tabular-nums">
                          {item.period}
                        </p>
                        {lead && (
                          <span className="font-mono text-[11px] text-[var(--gray)]">
                            {lead}
                          </span>
                        )}
                      </div>

                      <h3 className="font-headline text-2xl sm:text-[26px] font-medium tracking-[-0.025em] text-[var(--white)]">
                        {item.title}
                      </h3>

                      <p className="font-body text-[15px] sm:text-base text-[var(--gray-light)] leading-[1.68] mt-3 max-w-[62ch]">
                        {rest}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Balanced 6/6 Education & Recognition */}
          <div className="svc-page-reveal pt-16 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                Background
              </p>
              <h2 className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[var(--white)] mb-8">
                Education
              </h2>
              <div className="border-t border-white/[0.12] divide-y divide-white/[0.08]">
                {educationItems.map((edu) => (
                  <div key={edu.title} className="py-5">
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <h3 className="font-headline text-lg font-medium text-[var(--white)]">
                        {edu.title}
                      </h3>
                      <span className="font-mono text-[11px] text-[var(--gray)] tabular-nums shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="font-body text-sm text-[var(--gray-light)] leading-relaxed">
                      {edu.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {certifications.length > 0 && (
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                  Highlight
                </p>
                <h2 className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[var(--white)] mb-8">
                  Recognition
                </h2>
                <div className="space-y-4">
                  {certifications.map((cert) => (
                    <article
                      key={cert.title}
                      className="relative rounded-[20px] bg-[#0e0e0e] border border-[rgba(51,51,51,0.65)] p-7 sm:p-8 overflow-hidden"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(ellipse 65% 70% at 95% 0%, rgba(232, 80, 2, 0.14) 0%, transparent 70%)',
                        }}
                      />
                      <div className="relative z-10 space-y-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--orange)] tabular-nums">
                            {cert.year}
                          </span>
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full bg-[var(--orange)]"
                          />
                        </div>
                        <h3 className="font-headline text-2xl font-medium tracking-[-0.02em] text-[var(--white)]">
                          {cert.title}
                        </h3>
                        <p className="font-body text-[15px] text-[var(--gray-light)] leading-relaxed">
                          {cert.subtitle}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Editorial Toolkit Matrix (clean 3x2 index — no pill cloud) */}
      <section className="bg-obsidian py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="svc-page-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                Toolkit
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[var(--white)]">
                Tools I ship with.
              </h2>
            </div>
            <p className="font-body text-sm text-[var(--gray-light)] max-w-[38ch]">
              Production technologies used across client systems and internal builds.
            </p>
          </div>

          <div className="svc-page-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 pt-10 border-t border-white/[0.12]">
            {STACK_LAYERS.map((group, idx) => (
              <div key={group.layer} className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10.5px] text-[var(--orange)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-headline text-xl font-medium tracking-[-0.02em] text-[var(--white)]">
                    {group.layer}
                  </h3>
                </div>
                <ul className="m-0 p-0 list-none border-t border-white/[0.08] divide-y divide-white/[0.06]">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="py-2.5 font-body text-sm text-[var(--gray-light)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Signature Ember Closing CTA */}
      <section className="bg-void py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="svc-closing-cta rounded-[28px] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                Free 30-Minute Call
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] text-white">
                Want to build something together?
              </h2>
              <p className="font-body text-base text-white/85 leading-relaxed max-w-[54ch]">
                Tell me what you&apos;re working on and we&apos;ll scope the right next step.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <a
                href={SITE_CONFIG.CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#060606] text-white font-body text-sm font-semibold rounded-[2px] hover:bg-white hover:text-[#060606] transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Book a free call</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  →
                </span>
              </a>
              <a
                href={SITE_CONFIG.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm font-medium text-white border-b border-white/45 hover:border-white pb-0.5 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-[2px]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
