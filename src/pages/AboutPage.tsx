import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { site, workItems, educationItems, certifications } from '@/data/portfolio';
import { STACK_LAYERS } from '@/data/capabilities';
import { DownloadResumeButton } from '@/components/ui/DownloadResumeButton';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';

export default function AboutPage() {
  const { about } = site;

  return (
    <>
      <Helmet>
        <title>About | Manish Gupta</title>
        <meta
          name="description"
          content="About Manish Gupta, Software Engineer at Vistaar Digital based in Mumbai, building full-stack web applications, SaaS platforms, mobile apps, and cloud systems."
        />
        <link rel="canonical" href="https://techmanish.com/about" />
      </Helmet>

      {/* Editorial Opening */}
      <section className="bg-void pt-32 md:pt-40 pb-20 md:pb-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.reveal, ease: MOTION_EASE.editorial }}
              className="lg:col-span-7 space-y-8"
            >
              <h1 className="font-headline font-semibold text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.04em] text-ink">
                Full ownership from{' '}
                <span className="font-editorial-italic text-ember-gradient">
                  architecture
                </span>{' '}
                to launch.
              </h1>

              <div className="space-y-6 font-body text-[16px] md:text-[18px] text-stone leading-[1.72] max-w-[60ch]">
                <p className="text-ink">{about.body_paragraph1}</p>
                <p>{about.body_paragraph2}</p>
                <p>{about.body_closing}</p>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4">
                <DownloadResumeButton label="Download Resume (PDF)" />
                <Link
                  to="/contact"
                  className="font-body text-sm text-stone hover:text-ember border-b border-white/20 pb-1 transition-colors"
                >
                  Say hello →
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.reveal, delay: 0.08, ease: MOTION_EASE.editorial }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/5] max-w-[420px] lg:ml-auto mb-8 flex items-end justify-center overflow-hidden">
                <div
                  className="absolute inset-0 pointer-events-none"
                  aria-hidden="true"
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 60% at 50% 42%, rgba(255, 87, 34, 0.28) 0%, rgba(190, 32, 14, 0.12) 48%, transparent 78%)',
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
                  className="relative z-10 h-full w-auto object-contain object-bottom grayscale contrast-[1.14] brightness-[0.88]"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 78%, transparent 98%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 98%)',
                  }}
                />
              </div>

              <dl className="max-w-[420px] lg:ml-auto border-t border-white/[0.08] text-sm font-body">
                <div className="py-3.5 border-b border-white/[0.08] flex justify-between gap-4">
                  <dt className="text-ash">Currently</dt>
                  <dd className="text-ink text-right">
                    {about.currently.role}, {about.currently.company}
                  </dd>
                </div>
                <div className="py-3.5 border-b border-white/[0.08] flex justify-between gap-4">
                  <dt className="text-ash">Base</dt>
                  <dd className="text-ink text-right">{about.currently.location}</dd>
                </div>
                <div className="py-3.5 border-b border-white/[0.08] flex justify-between gap-4">
                  <dt className="text-ash">Availability</dt>
                  <dd className="text-ember text-right">{about.currently.open_to}</dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facts & Principles Strip */}
      <section className="bg-charcoal py-16 md:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-white/[0.08]">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-headline font-semibold text-4xl md:text-5xl tracking-[-0.03em] text-ink tabular-nums">
                  {stat.value}
                </p>
                <p className="font-body text-sm text-ash mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-14">
            {about.values.map((v) => (
              <div key={v.title}>
                <h2 className="font-headline text-xl font-medium text-ink mb-2.5">
                  {v.title}
                </h2>
                <p className="font-body text-[15px] text-stone leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience, Education & Recognition */}
      <section className="bg-obsidian py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <h2 className="font-headline font-semibold text-3xl tracking-[-0.03em] text-ink mb-8">
              Experience
            </h2>
            <div className="border-t border-white/[0.08]">
              {workItems.map((item) => (
                <div
                  key={item.title}
                  className="py-8 border-b border-white/[0.08] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <p className="sm:col-span-4 font-mono text-xs text-ember tabular-nums pt-1">
                    {item.period}
                  </p>
                  <div className="sm:col-span-8">
                    <h3 className="font-headline text-xl font-medium text-ink mb-2.5">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] text-stone leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {certifications.length > 0 && (
              <div className="mt-14">
                <h2 className="font-headline font-semibold text-2xl tracking-[-0.025em] text-ink mb-6">
                  Recognition
                </h2>
                <div className="border-t border-white/[0.08]">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="py-6 border-b border-white/[0.08] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                    >
                      <p className="sm:col-span-4 font-mono text-xs text-ash tabular-nums pt-0.5">
                        {cert.year}
                      </p>
                      <div className="sm:col-span-8">
                        <h3 className="font-headline text-lg font-medium text-ink">
                          {cert.title}
                        </h3>
                        <p className="font-body text-sm text-stone mt-1">{cert.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-headline font-semibold text-3xl tracking-[-0.03em] text-ink mb-8">
              Education
            </h2>
            <div className="border-t border-white/[0.08]">
              {educationItems.map((edu) => (
                <div key={edu.title} className="py-6 border-b border-white/[0.08]">
                  <p className="font-mono text-xs text-ash tabular-nums mb-1.5">
                    {edu.period}
                  </p>
                  <h3 className="font-headline text-lg font-medium text-ink mb-1">
                    {edu.title}
                  </h3>
                  <p className="font-body text-sm text-stone">{edu.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack Directory */}
      <section className="bg-void py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <h2 className="font-headline font-semibold text-3xl tracking-[-0.03em] text-ink">
              Technical Stack
            </h2>
            <p className="font-body text-sm text-ash">
              Production tools used across client and internal builds.
            </p>
          </div>
          <div className="border-t border-white/[0.08]">
            {STACK_LAYERS.map((group) => (
              <div
                key={group.layer}
                className="py-6 border-b border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <h3 className="md:col-span-4 font-headline text-lg font-medium text-ink">
                  {group.layer}
                </h3>
                <p className="md:col-span-8 font-mono text-[13px] text-stone leading-relaxed">
                  {group.items.join('  ·  ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
