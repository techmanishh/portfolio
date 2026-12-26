import { useState, type FormEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { EditorialHero } from '@/components/ui/EditorialHero';
import { FeaturedWorkCards } from '@/components/ui/FeaturedWorkCards';
import { ServicesBentoSection } from '@/components/ui/ServicesBentoSection';
import { DownloadResumeButton } from '@/components/ui/DownloadResumeButton';
import { site, contactForm } from '@/data/portfolio';
import { isEmailJsConfigured, sendContactEmail } from '@/lib/sendContactEmail';

const WHATSAPP_URL =
  'https://wa.me/919768809635?text=Hi%20Manish%2C%20I%27d%20like%20to%20book%20a%20free%20call.';
const WHATSAPP_DISPLAY = '+91 97688 09635';

const WORK_STEPS = [
  {
    num: '01',
    title: 'Free 30-min call',
    body: 'We talk through what you are building, who uses it, your target launch window, and whether I am the right engineer for the job.',
  },
  {
    num: '02',
    title: 'Scope & fixed quote',
    body: 'You get a written plan covering deliverables, architecture, timeline, and a clear quote before a single line of code is written.',
  },
  {
    num: '03',
    title: 'Build in weekly updates',
    body: 'Working demos ship every week so nothing hides until the end. I use AI tools like Claude and Cursor to speed up scaffolding, tests, and refactors, while reviewing architecture, security, and edge cases myself.',
  },
  {
    num: '04',
    title: 'Launch & support',
    body: 'I handle hosting, SSL, domain setup, and production deployment, then hand over clean docs plus post-launch support so your site keeps running smoothly.',
  },
];

const RESULTS = [
  {
    projectId: 'urbanlogic-cms',
    stat: '48',
    label: 'Audit items resolved',
    detail:
      'Security, bug, and performance hardening on Urban Logic (NYC SaaS), including eliminating an eval() RCE risk and securing Stripe & PandaDoc webhooks.',
    linkText: 'Read Urban Logic case study',
    variant: 'crimson' as const,
  },
  {
    projectId: 'hanusan-pharmaceutical',
    stat: '4.5/5',
    label: 'Launch rating · sold out',
    detail:
      'Across 19 early customer reviews on Hanusan Pharmaceutical’s custom Shopify D2C store, with UPI, cards, wallets, and live order tracking.',
    linkText: 'Read Hanusan case study',
    variant: 'bone' as const,
  },
  {
    projectId: 'iced-niti-aayog',
    stat: '28+8',
    label: 'States & UTs unified',
    detail:
      'Aggregating 23 government energy portals and multi-ministry climate data into one live dashboard built for NITI Aayog on NIC infrastructure.',
    linkText: 'Read ICED case study',
    variant: 'ember-dark' as const,
  },
];

const HOME_FAQS = [
  {
    q: 'How does pricing work?',
    a: 'Most builds are quoted at a fixed project price based on written scope and milestones, so there are no surprise invoices. Smaller ongoing improvements or audits can also be booked at a clear sprint rate. You always see the cost before work begins.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'AI automations usually ship in 1 to 3 weeks, websites and Shopify stores in 2 to 4 weeks, backend APIs in 2 to 5 weeks, and full SaaS MVPs in 4 to 8 weeks. Exact timelines depend on third-party integrations and how quickly feedback comes back.',
  },
  {
    q: 'How do we communicate during the build?',
    a: 'You work directly with me on WhatsApp, Slack, or email with no account managers in between. Every week you receive a concise update showing what is live, what is next, and any decisions needed to keep momentum.',
  },
  {
    q: 'Who owns the code, domain, and accounts?',
    a: 'You do. Once the final milestone is complete, you have full ownership of the Git repository, design assets, hosting, domain, and any third-party service accounts created for the project.',
  },
  {
    q: 'How do time zones work?',
    a: 'I am based in Mumbai (IST, UTC+5:30). I work asynchronously most of the week and schedule overlapping calls with clients in the US, UK, Europe, and India so reviews and handoffs stay effortless.',
  },
];

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

function QuickContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    if (field === 'name' && !value.trim()) return 'Please enter your name.';
    if (field === 'email') {
      if (!value.trim()) return 'Please enter your email.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Please enter a valid email address.';
      }
    }
    if (field === 'message' && value.trim().length < 10) {
      return 'Share a quick summary (at least 10 characters).';
    }
    return undefined;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setStatus('sending');
    try {
      if (isEmailJsConfigured()) {
        await sendContactEmail({
          name: name.trim(),
          email: email.trim(),
          phone: '',
          message: message.trim(),
          toEmail: site.contact.email,
        });
      } else {
        const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
          `Project inquiry from ${name.trim()}`,
        )}&body=${encodeURIComponent(
          `${message.trim()}\n\n---\nFrom: ${name.trim()}\nEmail: ${email.trim()}`,
        )}`;
        window.location.href = mailto;
      }
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const inputBase =
    'w-full bg-void/80 border border-white/[0.14] rounded-[2px] px-4 py-3 text-sm font-body text-ink placeholder:text-ash/70 focus:outline-none focus:border-ember focus-visible:ring-1 focus-visible:ring-ember transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="home-contact-name" className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ash mb-1.5">
            Name
          </label>
          <input
            id="home-contact-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setErrors((p) => ({ ...p, name: validateField('name', name) }))}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'home-name-error' : undefined}
            className={inputBase}
          />
          {errors.name && (
            <p id="home-name-error" className="mt-1 text-xs text-ember">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="home-contact-email" className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ash mb-1.5">
            Email
          </label>
          <input
            id="home-contact-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setErrors((p) => ({ ...p, email: validateField('email', email) }))}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'home-email-error' : undefined}
            className={inputBase}
          />
          {errors.email && (
            <p id="home-email-error" className="mt-1 text-xs text-ember">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="home-contact-message" className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ash mb-1.5">
          What are you building?
        </label>
        <textarea
          id="home-contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, message: validateField('message', message) }))}
          placeholder="Brief overview, timeline, and any links."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'home-message-error' : undefined}
          className={`${inputBase} resize-none`}
        />
        {errors.message && (
          <p id="home-message-error" className="mt-1 text-xs text-ember">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-ember text-void font-body text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <span>{status === 'sending' ? contactForm.sendingLabel : 'Send message'}</span>
          <span aria-hidden="true">→</span>
        </button>

        <Link
          to="/contact"
          className="font-mono text-[11px] uppercase tracking-[0.1em] text-ash hover:text-ember transition-colors"
        >
          Full contact page ↗
        </Link>
      </div>

      <div aria-live="polite" className="min-h-[20px]">
        {status === 'success' && (
          <p className="text-xs font-body text-ink/90">
            {contactForm.successTitle}. {contactForm.successBody}
          </p>
        )}
        {status === 'error' && (
          <p className="text-xs font-body text-ember">
            {contactForm.errorBody}
          </p>
        )}
      </div>
    </form>
  );
}

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);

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
      <section className="bg-obsidian py-20 md:py-28 border-b border-white/[0.08]">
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

      {/* 4. HOW I WORK (4 clear steps + honest explanation of AI acceleration) */}
      <section className="bg-charcoal py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember mb-3">
                How I Work
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ink">
                Predictable steps, no guesswork.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 border-t border-white/[0.12] pt-10">
            {WORK_STEPS.map((step) => (
              <div key={step.num} className="space-y-4">
                <span className="font-condensed font-extrabold text-5xl leading-none text-ember/90 block">
                  {step.num}
                </span>
                <h3 className="font-headline font-semibold text-xl tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-stone leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VERIFIED RESULTS (real outcomes from shipped projects, zero invented quotes) */}
      <section className="relative bg-void py-20 md:py-28 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute inset-0 ember-side-wash pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember mb-3">
                Verified Outcomes
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ink">
                Real results over vanity claims.
              </h2>
            </div>
            <p className="font-mono text-xs text-stone">
              100% of freelance clients via referral · 10+ freelance builds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESULTS.map((item) => {
              const cardClasses =
                item.variant === 'crimson'
                  ? 'ember-card-gradient text-ink border border-white/10'
                  : item.variant === 'bone'
                    ? 'bg-[#F4F2ED] text-void'
                    : 'bg-void text-ink border border-white/15 relative overflow-hidden';

              return (
                <Link
                  key={item.projectId}
                  to={`/project/${item.projectId}`}
                  className={`group rounded-2xl p-7 sm:p-8 min-h-[290px] flex flex-col justify-between gap-8 transition-transform duration-[260ms] ease-[var(--ease-editorial)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none ${cardClasses}`}
                >
                  {item.variant === 'ember-dark' && (
                    <>
                      <img
                        src="/images/theme/light-trails-ember.webp"
                        alt=""
                        aria-hidden="true"
                        width={864}
                        height={1152}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover opacity-55"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-void/30"
                        aria-hidden="true"
                      />
                    </>
                  )}

                  <div className="relative z-10">
                    <p
                      className={`font-headline font-semibold text-5xl lg:text-6xl tracking-[-0.04em] tabular-nums ${
                        item.variant === 'bone' ? 'text-void' : 'text-ink'
                      }`}
                    >
                      {item.stat}
                    </p>
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.1em] mt-2 ${
                        item.variant === 'bone' ? 'text-void/70' : 'text-ink/80'
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>

                  <div className="relative z-10 space-y-4">
                    <p
                      className={`font-body text-sm leading-relaxed ${
                        item.variant === 'bone' ? 'text-void/80' : 'text-ink/85'
                      }`}
                    >
                      {item.detail}
                    </p>
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] ${
                        item.variant === 'bone'
                          ? 'text-void group-hover:text-ember'
                          : 'text-ink group-hover:text-ember'
                      } transition-colors`}
                    >
                      <span>{item.linkText}</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ABOUT (short: photo, how I work with AI, what kinds of projects I want) */}
      <section className="bg-obsidian py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-w-[380px] mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-void border border-white/[0.1] flex items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 60% at 50% 62%, rgba(255, 87, 34, 0.28) 0%, rgba(18, 8, 5, 0.1) 58%, rgba(4, 4, 4, 0) 80%)',
                }}
              />
              <img
                src="/images/theme/profile-cutout.webp"
                alt="Manish Gupta, Software Engineer"
                width={725}
                height={1249}
                loading="lazy"
                decoding="async"
                className="relative z-10 h-[92%] w-auto object-contain object-bottom"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember mb-3">
                About
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.06] tracking-[-0.03em] text-ink">
                One accountable engineer, from database to live launch.
              </h2>
            </div>
            <p className="font-body text-[15px] sm:text-base text-stone leading-relaxed max-w-[58ch]">
              I am Manish Gupta, a Software Engineer at Vistaar Digital in Mumbai with 4+ years of
              experience shipping production systems across web platforms, SaaS products, mobile
              apps, and cloud deployments.
            </p>
            <p className="font-body text-[15px] sm:text-base text-stone leading-relaxed max-w-[58ch]">
              I use AI tools like Claude and Cursor every day to move faster on scaffolding, tests,
              and refactoring, so small teams get senior engineering speed without agency bloat.
              Architecture, security checks, and final quality stay hands-on.
            </p>
            <p className="font-body text-[15px] sm:text-base text-ink/90 leading-relaxed max-w-[58ch]">
              Right now I am focused on SaaS MVPs, workflow automations, backend APIs, and
              conversion-ready Shopify or custom websites for founders and growing businesses.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 text-ink font-body text-xs sm:text-sm font-medium rounded-[2px] hover:border-ember hover:text-ember transition-colors"
              >
                <span>More about me</span>
                <span aria-hidden="true">→</span>
              </Link>
              <DownloadResumeButton />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ (objections: pricing, timelines, communication, code ownership, time zones) */}
      <section id="faq" className="bg-void py-20 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember mb-3">
                FAQ
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-ink leading-[1.08]">
                Answers before we hop on a call.
              </h2>
            </div>
            <p className="font-body text-sm text-stone leading-relaxed max-w-[34ch]">
              The five things freelance clients ask most often before starting a project.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-white/[0.12]">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `home-faq-panel-${idx}`;
              const btnId = `home-faq-btn-${idx}`;
              return (
                <div key={item.q} className="border-b border-white/[0.12]">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember rounded-[2px]"
                  >
                    <span className="font-headline font-medium text-lg sm:text-xl text-ink group-hover:text-ember transition-colors">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full flex items-center justify-center border shrink-0 transition-colors text-sm ${
                        isOpen
                          ? 'bg-ink text-void border-ink'
                          : 'bg-surface text-ink border-white/15 group-hover:border-ember'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-[280ms] ease-[var(--ease-editorial)] motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="font-body text-sm sm:text-[15px] text-stone leading-relaxed pb-7 max-w-[64ch]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA & CONTACT (Book a free call + WhatsApp + short form) */}
      <section className="relative bg-charcoal pt-20 md:pt-28 overflow-hidden">
        <div
          className="absolute inset-0 ember-glow opacity-45 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-14 md:pb-20">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember mb-3">
                Let&apos;s Talk
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-5xl leading-[1.04] tracking-[-0.03em] text-ink">
                Have a project in mind? Let&apos;s build it right.
              </h2>
            </div>
            <p className="font-body text-sm sm:text-[15px] text-stone leading-relaxed max-w-[42ch]">
              Send a quick note using the form, message me on WhatsApp, or book a free 30-minute
              call to discuss scope, timeline, and fit.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-5 py-3 bg-ember text-void font-body text-xs sm:text-sm font-semibold rounded-[2px] hover:bg-ink transition-colors whitespace-nowrap"
              >
                <span>Book a free call</span>
                <span
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 transition-transform duration-200 ease-[var(--ease-editorial)] motion-reduce:transition-none motion-reduce:transform-none"
                >
                  →
                </span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 bg-void/50 text-ink font-body text-xs sm:text-sm font-medium rounded-[2px] hover:border-ember hover:text-ember transition-colors whitespace-nowrap"
              >
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>
            </div>

            <p className="font-mono text-xs text-ash pt-2">
              Prefer email?{' '}
              <a
                href={`mailto:${site.contact.email}`}
                className="text-ink/85 hover:text-ember transition-colors underline underline-offset-4"
              >
                {site.contact.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-7 bg-obsidian/80 border border-white/[0.1] rounded-2xl p-6 sm:p-8 lg:p-9">
            <QuickContactForm />
          </div>
        </div>

        <div className="relative z-0 max-w-[1440px] mx-auto px-4 sm:px-8 pointer-events-none select-none overflow-hidden">
          <p
            aria-hidden="true"
            className="font-headline font-semibold uppercase text-[clamp(4.4rem,19.5vw,17.5rem)] leading-[0.8] tracking-[-0.045em] text-ink/90 text-center whitespace-nowrap"
          >
            GUPTA
          </p>
        </div>
      </section>
    </>
  );
}
