import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials, getProjectById } from '@/data/portfolio';
import { ActionPillLink } from '@/components/ui/ActionPill';
import { EditorialHero } from '@/components/ui/EditorialHero';

const EASE = [0.22, 1, 0.36, 1] as const;

const WHAT_I_DO = [
  {
    num: '01',
    title: 'FULL-STACK & SAAS',
    desc: 'Multi-role web platforms, MVPs, billing, and APIs engineered from schema to launch.',
    to: '/service/saas-mvp',
  },
  {
    num: '02',
    title: 'WEB ENGINEERING',
    desc: 'Fast, responsive React & Laravel systems built to handle real production load.',
    to: '/service/full-stack',
  },
  {
    num: '03',
    title: 'MOBILE & COMMERCE',
    desc: 'High-converting Shopify storefronts, WooCommerce builds, and cross-platform apps.',
    to: '/service/ecommerce',
  },
  {
    num: '04',
    title: 'AI & AUTOMATION',
    desc: 'Practical LLM workflows, n8n pipelines, and connected internal operations.',
    to: '/service/ai-development',
  },
];

const ACCORDION_SERVICES = [
  {
    code: '[01]',
    title: 'SAAS & PRODUCT ENGINEERING',
    paragraphs: [
      'From initial data model to live Stripe subscriptions, I architect scalable multi-role platforms built for real customer workflows, not fragile prototypes.',
      'Delivered end-to-end across backend APIs, admin dashboards, audit trails, webhooks, and cloud hosting.',
    ],
    to: '/service/saas-mvp',
  },
  {
    code: '[02]',
    title: 'CUSTOM WEB APPLICATIONS',
    paragraphs: [
      'Tailored Laravel, React, TypeScript, and headless CMS builds that replace clunky spreadsheets and slow legacy tools with calm, reliable software.',
      'Every system prioritizes database performance, clean access controls, security auditing, and long-term maintainability.',
    ],
    to: '/service/full-stack',
  },
  {
    code: '[03]',
    title: 'D2C COMMERCE & AI SYSTEMS',
    paragraphs: [
      'High-converting Shopify and WooCommerce stores paired with automated fulfillment tracking, multi-gateway checkout (UPI, Stripe, Razorpay), and AI-driven workflow automation.',
    ],
    to: '/service/ai-development',
  },
];

const FAN_SLICES = [
  {
    id: 'saas',
    bg: 'bg-ember',
    text: 'text-void',
    short: 'SAAS & MVP BUILD',
    fullTitle: 'MULTI-ROLE SAAS ARCHITECTURE',
    body: 'Conditional forms, role-based access, Stripe billing, PandaDoc e-signatures, and AWS S3 storage, hardened with thorough security audits.',
    tag: 'URBAN LOGIC · NYC',
  },
  {
    id: 'web',
    bg: 'bg-[#ECEAE5]',
    text: 'text-void',
    short: 'DATA & WEB PLATFORMS',
    fullTitle: 'HIGH-SCALE DATA VISUALIZATION',
    body: 'Interactive dashboards uniting multi-ministry datasets, geospatial Leaflet.js maps, and dynamic Highcharts/ECharts portals across millions of records.',
    tag: 'ICED · NITI AAYOG',
  },
  {
    id: 'ecom',
    bg: 'bg-[#1D1D1D]',
    text: 'text-ink',
    short: 'D2C & MOBILE FLOWS',
    fullTitle: 'CONVERSION-FIRST COMMERCE',
    body: 'Custom Shopify storefronts and hybrid booking checkouts tuned for India’s diverse payment stack including UPI, cards, wallets, and automated dispatch tracking.',
    tag: 'HANUSAN D2C',
  },
  {
    id: 'arch',
    bg: 'bg-void',
    text: 'text-ink',
    short: 'CLOUD & AI SYSTEMS',
    fullTitle: 'PRODUCTION CLOUD & AI ENGINEERING',
    body: 'End-to-end ownership across PostgreSQL optimization, AWS deployments, n8n pipelines, and pragmatic LLM workflows that eliminate repetitive manual operations.',
    tag: 'END-TO-END OWNERSHIP',
  },
];

const IMPACT_CURVES = [
  {
    projectId: 'urbanlogic-cms',
    label: 'URBAN LOGIC · NYC SAAS',
    stat: '48',
    unit: 'security & perf audit items resolved',
    meta: ['7 Roles', 'Stripe', 'PandaDoc', 'AWS S3'],
    path: 'M0,92 C60,86 110,64 170,58 C220,52 260,28 320,16 L320,110 L0,110 Z',
    line: 'M0,92 C60,86 110,64 170,58 C220,52 260,28 320,16',
  },
  {
    projectId: 'iced-niti-aayog',
    label: 'ICED · GOV. OF INDIA',
    stat: '28+8',
    unit: 'states & UTs unified in one portal',
    meta: ['23 Portals', 'GIS Maps', 'NDC Data'],
    path: 'M0,98 C70,84 125,78 180,48 C235,20 275,24 320,8 L320,110 L0,110 Z',
    line: 'M0,98 C70,84 125,78 180,48 C235,20 275,24 320,8',
  },
  {
    projectId: 'hanusan-pharmaceutical',
    label: 'HANUSAN · D2C SHOPIFY',
    stat: '4.5/5',
    unit: 'launch rating · flagship sold out',
    meta: ['UPI + Cards', 'Live Track', 'Custom UI'],
    path: 'M0,95 C55,90 120,55 185,50 C245,45 270,18 320,12 L320,110 L0,110 Z',
    line: 'M0,95 C55,90 120,55 185,50 C245,45 270,18 320,12',
  },
];

export default function HomePage() {
  const [openAcc, setOpenAcc] = useState(1);
  const [activeSlice, setActiveSlice] = useState('arch');
  const [quoteIdx, setQuoteIdx] = useState(0);

  const currentQuote = testimonials[quoteIdx];
  const quoteProject = currentQuote?.projectId ? getProjectById(currentQuote.projectId) : undefined;

  return (
    <>
      <Helmet>
        <title>Manish Gupta | AI-Accelerated Full-Stack Engineer</title>
        <meta
          name="description"
          content="Manish Gupta is a Software Engineer in Mumbai building full-stack web platforms, SaaS systems, mobile apps, e-commerce, and AI-enhanced workflows."
        />
        <link rel="canonical" href="https://techmanish.com/" />
      </Helmet>

      {/* ────────────────────────────────────────────────────────────
          1. HERO — Centered 3D portrait + overlapping wordmark + motion parallax
          ──────────────────────────────────────────────────────────── */}
      <EditorialHero />

      {/* ────────────────────────────────────────────────────────────
          2. WHAT I DO — Reference 3 Brutalist 4-Col Grid + Condensed Manifesto
          ──────────────────────────────────────────────────────────── */}
      <section className="bg-void border-b border-white/[0.1]">
        <div className="max-w-[1440px] mx-auto border-x border-white/[0.06]">
          {/* 4-column hairline grid with vertical rotated rail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[56px_repeat(4,1fr)] border-b border-white/[0.1]">
            <div className="hidden lg:flex items-center justify-center border-r border-white/[0.1] py-8">
              <span
                className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                What I Do
              </span>
            </div>

            {WHAT_I_DO.map((col, idx) => (
              <Link
                key={col.num}
                to={col.to}
                className={`group p-7 lg:p-8 flex flex-col justify-between min-h-[210px] hover:bg-charcoal transition-colors border-b sm:border-b-0 ${
                  idx < 3 ? 'lg:border-r border-white/[0.1]' : ''
                } ${idx % 2 === 0 ? 'sm:border-r border-white/[0.1]' : ''} ${
                  idx < 2 ? 'sm:border-b lg:border-b-0 border-white/[0.1]' : ''
                }`}
              >
                <div>
                  <span className="font-condensed font-bold text-xl text-ember block mb-2">
                    {col.num}
                  </span>
                  <h2 className="font-condensed font-extrabold text-2xl xl:text-[1.7rem] leading-[1.02] tracking-[0.01em] text-ink uppercase group-hover:text-ember transition-colors">
                    {col.title}
                  </h2>
                </div>
                <div className="pt-6 space-y-3">
                  <p className="font-mono text-[11px] text-stone uppercase leading-relaxed">
                    {col.desc}
                  </p>
                  <span
                    aria-hidden="true"
                    className="inline-block text-ink group-hover:text-ember group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  >
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Stacked condensed uppercase manifesto */}
          <div className="px-6 sm:px-10 lg:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <h2 className="lg:col-span-8 font-condensed font-extrabold uppercase text-[clamp(3.2rem,8.4vw,7.4rem)] leading-[0.88] tracking-[-0.015em] text-ink">
              Stop shipping
              <br />
              fragile web
              <br />
              templates
            </h2>
            <div className="lg:col-span-4 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-stone leading-relaxed">
                Stand out. Engineer cleanly. Build digital products that scale without rewriting.
              </p>
              <ActionPillLink
                to="/contact"
                label="Let's build something solid"
                variant="rect-ember"
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          3. CAPABILITIES ACCORDION — Reference 1 ([01]–[03] circular toggle)
          ──────────────────────────────────────────────────────────── */}
      <section className="bg-obsidian py-24 md:py-32 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
            <h2 className="lg:col-span-7 font-headline font-semibold text-3xl sm:text-4xl lg:text-[2.9rem] uppercase leading-[1.06] tracking-[-0.03em] text-ink">
              Clear systems for
              <br />
              product growth.
            </h2>
            <p className="lg:col-span-5 font-body text-sm text-stone leading-relaxed max-w-[40ch] lg:ml-auto">
              Architecture, full-stack delivery, and deployment connected into one dependable
              engineering process with no agency layers.
            </p>
          </div>

          <div className="border-t border-white/[0.12]">
            {ACCORDION_SERVICES.map((item, idx) => {
              const isOpen = openAcc === idx;
              return (
                <div key={item.code} className="border-b border-white/[0.12]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAcc(isOpen ? -1 : idx)}
                    className="w-full py-8 md:py-10 grid grid-cols-12 gap-4 items-center text-left group cursor-pointer"
                  >
                    <span className="col-span-2 sm:col-span-2 font-mono text-xs text-stone">
                      {item.code}
                    </span>
                    <span
                      className={`col-span-8 sm:col-span-8 font-headline text-xl sm:text-3xl lg:text-4xl uppercase tracking-[-0.025em] transition-colors ${
                        isOpen ? 'text-ink font-medium' : 'text-ink/75 group-hover:text-ink'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="col-span-2 sm:col-span-2 flex justify-end">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors text-sm ${
                          isOpen
                            ? 'bg-ink text-void border-ink'
                            : 'bg-surface text-ink border-white/15 group-hover:border-ember'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                          <div className="lg:col-span-6 lg:col-start-3">
                            <ActionPillLink to={item.to} label="Inspect Specification" />
                          </div>
                          <div className="lg:col-span-4 space-y-3 font-body text-sm text-stone leading-relaxed">
                            {item.paragraphs.map((p) => (
                              <p key={p}>{p}</p>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          4. STAGGERED 4-CARD SELECTED WORK DECK — Reference 5 signature rhythm
          ──────────────────────────────────────────────────────────── */}
      <section className="bg-obsidian py-24 md:py-32 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p className="font-mono text-xs text-ember uppercase tracking-[0.12em] mb-3">
                Selected Work
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-5xl tracking-[-0.035em] text-ink">
                Crafted for real production.
              </h2>
            </div>
            <ActionPillLink to="/projects" label="All Case Studies" variant="pill-dark" />
          </div>

          {/* Exact staggered height editorial cards (Tall / Shorter / Tall / Shorter Bone-White) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {/* Card 1 — Tall Obsidian NYC Architecture */}
            <Link
              to="/project/urbanlogic-cms"
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-void border border-white/[0.08] overflow-hidden min-h-[420px] lg:min-h-[470px]"
            >
              <img
                src="/images/theme/project-urban-logic.jpg"
                alt="Urban Logic NYC real estate architecture"
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 group-hover:opacity-75 transition-all duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-void/40" aria-hidden="true" />
              <span className="relative z-10 self-start text-[11px] font-body text-ink border border-white/25 rounded-full px-3 py-1 bg-void/40 backdrop-blur-sm">
                SaaS · NYC
              </span>
              <div className="relative z-10 space-y-2.5">
                <span className="block w-2 h-2 rounded-full bg-ember" aria-hidden="true" />
                <h3 className="font-headline text-2xl font-semibold leading-tight text-ink">
                  Urban Logic board package platform
                </h3>
                <p className="font-body text-xs text-stone leading-relaxed">
                  Multi-role Laravel 12 &amp; React 18 workflows, Stripe, PandaDoc, and a 48-item security audit.
                </p>
              </div>
            </Link>

            {/* Card 2 — Shorter Fiery Motion Light Trails */}
            <Link
              to="/project/energy-transition-platform"
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-void border border-white/[0.08] overflow-hidden min-h-[380px] lg:min-h-[395px] lg:mt-16"
            >
              <img
                src="/images/theme/light-trails-ember.jpg"
                alt="Energy Transition Platform kinetic light"
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-void/50" aria-hidden="true" />
              <span className="relative z-10 self-start text-[11px] font-body text-ink border border-white/25 rounded-full px-3 py-1 bg-void/40 backdrop-blur-sm">
                Data Hub
              </span>
              <div className="relative z-10 space-y-2.5">
                <span className="block w-2 h-2 rounded-full bg-ember" aria-hidden="true" />
                <h3 className="font-headline text-2xl font-semibold leading-tight text-ink">
                  South Asia Energy Transition Platform
                </h3>
                <p className="font-body text-xs text-ink/75 leading-relaxed">
                  10 years of clean energy data normalized across 8 nations with Highcharts &amp; ECharts.
                </p>
              </div>
            </Link>

            {/* Card 3 — Tall Topographic Data Art (ICED) */}
            <Link
              to="/project/iced-niti-aayog"
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-void border border-white/[0.08] overflow-hidden min-h-[420px] lg:min-h-[470px]"
            >
              <img
                src="/images/theme/project-iced-data.jpg"
                alt="ICED India Climate & Energy Dashboard topography"
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/45 to-void/20" aria-hidden="true" />
              <span className="relative z-10 self-start text-[11px] font-body text-ink border border-white/25 rounded-full px-3 py-1 bg-void/40 backdrop-blur-sm">
                Gov. of India
              </span>
              <div className="relative z-10 space-y-2.5">
                <span className="block w-2 h-2 rounded-full bg-ember" aria-hidden="true" />
                <h3 className="font-headline text-2xl font-semibold leading-tight text-ink">
                  ICED climate &amp; energy dashboard
                </h3>
                <p className="font-body text-xs text-stone leading-relaxed">
                  NITI Aayog flagship tracking 28 states, 8 UTs, GIS map layers, and 23 portals.
                </p>
              </div>
            </Link>

            {/* Card 4 — Shorter Stark Warm Off-White Contrast Card */}
            <Link
              to="/project/hanusan-pharmaceutical"
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#EAE8E4] text-void overflow-hidden min-h-[360px] lg:min-h-[395px] lg:mt-16 hover:bg-ink transition-colors"
            >
              <span className="self-start text-[11px] font-body text-void border border-void/25 rounded-full px-3 py-1">
                E-Commerce
              </span>
              <div className="space-y-2.5">
                <span className="block w-2 h-2 rounded-full bg-ember" aria-hidden="true" />
                <h3 className="font-headline text-2xl font-semibold leading-tight text-void">
                  Hanusan D2C storefront, sold out at launch
                </h3>
                <p className="font-body text-xs text-void/70 leading-relaxed">
                  Custom Shopify build for a pharmacist-founded supplement brand with UPI &amp; live tracking.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          5. EXPANDING SERVICE FAN DECK — Reference 2 (Color-blocked slices + Titanium Ring)
          ──────────────────────────────────────────────────────────── */}
      <section className="bg-charcoal py-24 md:py-32 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-headline font-semibold text-2xl sm:text-4xl uppercase tracking-[-0.025em] text-ink">
              Strategy, engineering, launch
              <br />
              built under one roof.
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-3 min-h-[360px] lg:h-[380px]">
            {FAN_SLICES.map((slice) => {
              const isOpen = slice.id === activeSlice;
              return (
                <button
                  key={slice.id}
                  type="button"
                  onClick={() => setActiveSlice(slice.id)}
                  onMouseEnter={() => setActiveSlice(slice.id)}
                  aria-expanded={isOpen}
                  className={`relative rounded-2xl overflow-hidden text-left transition-all duration-500 ease-out cursor-pointer border border-white/[0.08] ${slice.bg} ${slice.text} ${
                    isOpen ? 'lg:flex-[3.4] p-7 sm:p-9 min-h-[260px]' : 'lg:flex-[0.65] p-5 min-h-[72px]'
                  }`}
                >
                  {isOpen ? (
                    <div className="h-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                      <div className="flex flex-col justify-between h-full max-w-md space-y-5 relative z-10">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-75">
                          {slice.tag}
                        </span>
                        <div>
                          <h3 className="font-headline font-semibold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.08] mb-3">
                            {slice.fullTitle}
                          </h3>
                          <p className="font-body text-sm opacity-80 leading-relaxed">
                            {slice.body}
                          </p>
                        </div>
                      </div>
                      {slice.id === 'arch' && (
                        <img
                          src="/images/theme/metallic-ring-ember.jpg"
                          alt="Precision titanium ring"
                          className="w-36 sm:w-48 aspect-square object-cover mix-blend-lighten shrink-0 rounded-full"
                          loading="lazy"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="h-full flex items-center lg:items-start lg:justify-start">
                      <span className="font-headline font-bold text-sm sm:text-base uppercase tracking-[-0.01em] lg:[writing-mode:vertical-rl] lg:rotate-180 whitespace-nowrap">
                        {slice.short}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          6. COLOR-BLOCKED 3-CARD IMPACT TRIO — Reference 1 signature contrast block
          ──────────────────────────────────────────────────────────── */}
      <section className="relative bg-void py-24 md:py-32 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute inset-0 ember-side-wash pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-3 font-headline font-bold text-xs uppercase tracking-[0.06em] text-ink/70">
              Manish Gupta
              <br />
              <span className="text-ash font-normal">Software Engineer</span>
            </div>
            <div className="lg:col-span-9">
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-[3.1rem] uppercase leading-[1.06] tracking-[-0.03em] text-ink max-w-4xl">
                I shape software with clarity and structure into products that last.
              </h2>
              <p className="font-body text-sm text-stone leading-relaxed max-w-[46ch] mt-5">
                Working directly with startups, agencies, and founders with no middlemen, clean
                architecture, and full lifecycle accountability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl lg:ml-auto">
            {/* Fiery Crimson Gradient Card */}
            <div className="ember-card-gradient rounded-2xl p-7 min-h-[290px] flex flex-col justify-between border border-white/10">
              <p className="font-headline font-semibold text-5xl lg:text-6xl tracking-[-0.04em] text-ink tabular-nums">
                100%
              </p>
              <div>
                <p className="font-headline text-sm font-semibold text-ink mb-1">
                  Clients via Referral
                </p>
                <p className="font-body text-xs text-ink/80 leading-relaxed">
                  Every freelance client came through a recommendation, with zero pitching or platforms.
                </p>
              </div>
            </div>

            {/* Stark Bone-White Contrast Card */}
            <div className="bg-[#F4F2ED] text-void rounded-2xl p-7 min-h-[290px] flex flex-col justify-between">
              <p className="font-headline font-semibold text-5xl lg:text-6xl tracking-[-0.04em] text-void tabular-nums">
                25+
              </p>
              <div>
                <p className="font-headline text-sm font-semibold text-void mb-1">
                  Projects Shipped
                </p>
                <p className="font-body text-xs text-void/70 leading-relaxed">
                  SaaS platforms, government dashboards, e-commerce stores, and mobile systems.
                </p>
              </div>
            </div>

            {/* Dark Fiery Light Trails Card */}
            <div className="relative rounded-2xl p-7 min-h-[290px] flex flex-col justify-between overflow-hidden bg-void border border-white/15">
              <img
                src="/images/theme/light-trails-ember.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-ember/20" aria-hidden="true" />
              <p className="relative z-10 font-headline font-semibold text-5xl lg:text-6xl tracking-[-0.04em] text-ink tabular-nums">
                4+
              </p>
              <div className="relative z-10">
                <p className="font-headline text-sm font-semibold text-ink mb-1">
                  Years Engineering
                </p>
                <p className="font-body text-xs text-ink/80 leading-relaxed">
                  Leading end-to-end delivery and mentoring developers at Vistaar Digital.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          7. CASE STUDY OUTCOME CURVE CARDS — Reference 2 Bottom
          ──────────────────────────────────────────────────────────── */}
      <section className="bg-obsidian py-24 md:py-28 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <h2 className="font-headline font-semibold text-3xl sm:text-4xl uppercase tracking-[-0.03em] text-ink">
              What real delivery looks like
            </h2>
            <Link to="/projects" className="font-mono text-xs text-ember hover:text-ink transition-colors">
              Explore full archive →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_CURVES.map((card, i) => (
              <Link
                key={card.projectId}
                to={`/project/${card.projectId}`}
                className="group rounded-2xl overflow-hidden border border-white/[0.1] bg-charcoal flex flex-col hover:border-ember/50 transition-colors"
              >
                <div className="p-6 pb-0 relative flex-1 flex flex-col justify-between min-h-[190px]">
                  <div className="flex items-start justify-between gap-4 relative z-10">
                    <span className="font-headline font-semibold text-xs uppercase tracking-[0.06em] text-ink max-w-[14ch]">
                      {card.label}
                    </span>
                    <div className="text-right font-mono text-[10px] text-ash space-y-0.5">
                      {card.meta.map((m) => (
                        <div key={m}>{m}</div>
                      ))}
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 320 110"
                    className="w-full h-24 mt-4 -mx-0 block"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`curveGrad-${i}`} x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#FF5722" stopOpacity="0.82" />
                        <stop offset="100%" stopColor="#D92B12" stopOpacity="0.12" />
                      </linearGradient>
                    </defs>
                    <path d={card.path} fill={`url(#curveGrad-${i})`} />
                    <path d={card.line} fill="none" stroke="#FF8A50" strokeWidth="2" />
                  </svg>
                </div>

                {/* Stark bone-white bottom metric band */}
                <div className="bg-[#F4F2ED] text-void px-6 py-4 flex items-baseline justify-between gap-3">
                  <span className="font-headline font-bold text-3xl lg:text-4xl tracking-[-0.04em] tabular-nums">
                    {card.stat}
                  </span>
                  <span className="font-body text-[11px] text-void/70 text-right leading-tight max-w-[18ch]">
                    {card.unit}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          8. 3D AMBER-GLASS PILLARS & PHILOSOPHY — Reference 4 (iPay)
          ──────────────────────────────────────────────────────────── */}
      <section className="bg-void py-24 md:py-32 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-headline font-semibold text-3xl sm:text-5xl leading-[1.04] tracking-[-0.035em] text-ink">
              Engineered for ownership &amp; longevity.
            </h2>

            <div className="flex items-start gap-4 pt-2">
              <div className="w-11 h-11 rounded-lg bg-ember text-void flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">layers</span>
              </div>
              <div>
                <h3 className="font-headline text-base font-semibold text-ink mb-1">
                  One accountable engineer
                </h3>
                <p className="font-body text-sm text-stone leading-relaxed max-w-[38ch]">
                  Web, mobile, backend, cloud, and AI handled under one roof. Recognized at the
                  Anthropic India AI Impact Buildathon (2024).
                </p>
              </div>
            </div>

            {currentQuote && (
              <div className="pt-8 border-t border-white/[0.1] space-y-4">
                <blockquote className="font-serif italic text-xl sm:text-2xl text-ink leading-snug">
                  &ldquo;{currentQuote.text}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between gap-4 text-xs font-mono text-ash">
                  {quoteProject ? (
                    <Link to={`/project/${quoteProject.id}`} className="text-ember hover:text-ink">
                      {quoteProject.title.split('—')[0].trim()} ↗
                    </Link>
                  ) : <span />}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuoteIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                      aria-label="Previous quote"
                      className="hover:text-ink cursor-pointer"
                    >
                      ←
                    </button>
                    <span className="tabular-nums">{quoteIdx + 1}/{testimonials.length}</span>
                    <button
                      type="button"
                      onClick={() => setQuoteIdx((i) => (i + 1) % testimonials.length)}
                      aria-label="Next quote"
                      className="hover:text-ink cursor-pointer"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden bg-void border border-white/[0.08]">
              <img
                src="/images/theme/pillar-amber-glass.jpg"
                alt="Minimalist dark obsidian pillars with glowing amber glass tops"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          9. MONUMENTAL CLOSING — Reference 1 Bottom Split (GUPTA + Portrait)
          ──────────────────────────────────────────────────────────── */}
      <section className="relative bg-void pt-24 md:pt-32 overflow-hidden">
        <div className="absolute inset-0 ember-glow opacity-55 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-5 pb-12 lg:pb-20 space-y-6">
            <h2 className="font-headline font-semibold text-3xl sm:text-5xl uppercase leading-[1.02] tracking-[-0.03em] text-ink">
              Good software
              <br />
              stays in memory.
            </h2>
            <p className="font-body text-sm text-stone leading-relaxed max-w-[40ch]">
              Available for freelance builds, remote product engineering, and technical
              consulting.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <ActionPillLink to="/contact" label="Start a Project" />
              <ActionPillLink to="/about" label="About & Resume" variant="pill-dark" />
            </div>
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[440px] aspect-[4/3] -mb-4 z-10">
              <img
                src="/images/theme/pillar-amber-glass.jpg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain mix-blend-lighten opacity-90"
              />
            </div>
          </div>
        </div>

        <div className="relative z-0 max-w-[1440px] mx-auto px-4 sm:px-8 -mt-20 sm:-mt-28 lg:-mt-36 pointer-events-none select-none overflow-hidden">
          <p
            aria-hidden="true"
            className="font-headline font-semibold uppercase text-[clamp(4.4rem,19.5vw,17.5rem)] leading-[0.8] tracking-[-0.045em] text-ink/95 text-center whitespace-nowrap"
          >
            GUPTA
          </p>
        </div>
      </section>
    </>
  );
}
