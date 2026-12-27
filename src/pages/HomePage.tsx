import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { EditorialHero } from '@/components/ui/EditorialHero';
import { FeaturedWorkCards } from '@/components/ui/FeaturedWorkCards';
import { ServicesBentoSection } from '@/components/ui/ServicesBentoSection';
import { HowIWorkSection } from '@/components/ui/HowIWorkSection';
import { ResultsSection } from '@/components/ui/ResultsSection';
import { AboutSection } from '@/components/ui/AboutSection';
import { FaqSection } from '@/components/ui/FaqSection';
import { ContactSection } from '@/components/ui/ContactSection';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Manish Gupta | AI-Accelerated Full-Stack Engineer</title>
        <meta
          name="description"
          content="Manish Gupta is a Software Engineer in Mumbai building SaaS MVPs, AI automations, backend APIs, and conversion-focused websites."
        />
        <link rel="canonical" href="https://techmanish.com/" />
      </Helmet>

      {/* 1. HERO */}
      <EditorialHero />

      {/* 2. SELECTED WORK (4 projects: Urban Logic first + e-commerce, automation, data scale) */}
      <section id="work" className="bg-obsidian py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
            <div>
              <p className="font-mono text-[11px] text-ember uppercase tracking-[0.14em] mb-3">
                Selected Work
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ink">
                Shipped for real teams &amp; customers.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink border-b border-white/25 pb-1 hover:border-ember hover:text-ember transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>View all work</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <FeaturedWorkCards />
        </div>
      </section>

      {/* 3. SERVICES */}
      <ServicesBentoSection />

      {/* 4. HOW I WORK */}
      <HowIWorkSection />

      {/* 5. RESULTS */}
      <ResultsSection />

      {/* 6. ABOUT (photo-free bio + facts panel) */}
      <AboutSection />

      {/* 7. FAQ */}
      <FaqSection />

      {/* 8. FINAL CONTACT SECTION */}
      <ContactSection />
    </>
  );
}
