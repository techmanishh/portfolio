import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { getServiceById, faqs } from '@/data/portfolio';
import { CAPABILITY_PILLARS, WORKING_RHYTHM } from '@/data/capabilities';

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>Services | Manish Gupta</title>
        <meta
          name="description"
          content="Engineering services grouped across product & SaaS, full-stack web systems, e-commerce platforms, AI & automation, and cloud architecture."
        />
        <link rel="canonical" href="https://techmanish.com/services" />
      </Helmet>

      {/* Editorial Opening */}
      <section className="bg-void pt-32 md:pt-40 pb-16 md:pb-24 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-3xl">
            <h1 className="font-headline font-semibold text-[clamp(2.75rem,6vw,5rem)] leading-[0.96] tracking-[-0.04em] text-ink mb-6">
              Focused capabilities,{' '}
              <span className="font-editorial-italic text-ember-gradient">
                one engineer.
              </span>
            </h1>
            <p className="font-body text-base md:text-lg text-stone leading-relaxed max-w-[54ch]">
              Everything I offer falls under five practical pillars, with no agency layers or
              handoffs. Select any specialization to inspect deliverables and real examples.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Clean Pillars grouping all 17 live service specifications */}
      <section className="bg-obsidian py-16 md:py-24 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-20 md:space-y-24">
          {CAPABILITY_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              id={pillar.id}
              className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pt-12 border-t border-white/[0.08] first:border-t-0 first:pt-0"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-ember tabular-nums mb-3">
                  0{idx + 1}
                </p>
                <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-ink mb-4">
                  {pillar.title}
                </h2>
                <p className="font-body text-[15px] text-stone leading-relaxed max-w-[40ch]">
                  {pillar.summary}
                </p>
              </div>

              <div className="lg:col-span-7 border-t border-white/[0.08]">
                {pillar.serviceIds.map((sid) => {
                  const service = getServiceById(sid);
                  if (!service) return null;
                  return (
                    <Link
                      key={service.id}
                      to={`/service/${service.id}`}
                      className="group block py-6 border-b border-white/[0.08]"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-headline text-xl font-medium text-ink group-hover:text-ember transition-colors">
                          {service.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="text-ash group-hover:text-ember group-hover:translate-x-1 transition-all shrink-0"
                        >
                          →
                        </span>
                      </div>
                      <p className="font-body text-sm text-stone leading-relaxed mt-2 max-w-[58ch]">
                        {service.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Working Rhythm — distilled into 4 clear engineering phases */}
      <section className="bg-charcoal py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-ink mb-12">
            How engagements run
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {WORKING_RHYTHM.map((step, i) => (
              <div key={step.phase} className="pt-6 border-t border-white/[0.12]">
                <p className="font-mono text-xs text-ember tabular-nums mb-4">
                  0{i + 1}
                </p>
                <h3 className="font-headline text-xl font-medium text-ink mb-2.5">
                  {step.phase}
                </h3>
                <p className="font-body text-sm text-stone leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer FAQ (moved off crowded homepage) */}
      <section id="faq" className="scroll-mt-24 bg-obsidian py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-headline font-semibold text-3xl tracking-[-0.03em] text-ink mb-3">
              Common Questions
            </h2>
            <p className="font-body text-sm text-stone max-w-xs">
              Need something more specific?{' '}
              <Link to="/contact" className="text-ember hover:underline">
                Ask directly
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-8 border-t border-white/[0.08]">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-white/[0.08]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-headline text-lg font-medium text-ink">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`font-mono text-lg transition-transform duration-200 ${
                        isOpen ? 'text-ember rotate-45' : 'text-ash'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <p className="font-body text-[15px] text-stone leading-relaxed pb-6 max-w-[64ch]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
