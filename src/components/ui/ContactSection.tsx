import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import { SITE_CONFIG } from '@/site.config';

const PROJECT_OPTIONS = [
  'SaaS or MVP',
  'AI automation',
  'Backend and APIs',
  'Website or e-commerce',
  'Not sure yet',
] as const;

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

function isEndpointConfigured(url: string): boolean {
  const trimmed = url.trim();
  return Boolean(trimmed) && !/YOUR_FORM_ENDPOINT/i.test(trimmed);
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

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

        // Short-viewport safeguard for tall mobile screens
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

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      next.message = 'Please share a short summary of your project.';
    } else if (message.trim().length < 10) {
      next.message = 'Please write at least 10 characters so I have enough context.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    // Silent honeypot trap for automated spam
    if (honeypot.trim()) {
      setStatus('success');
      return;
    }

    setStatus('sending');

    if (!isEndpointConfigured(SITE_CONFIG.FORM_ENDPOINT)) {
      setStatus('error');
      return;
    }

    try {
      const response = await fetch(SITE_CONFIG.FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim() || undefined,
          need: projectType,
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const contactRows = [
    {
      label: 'Schedule',
      action: 'Book a free call',
      href: SITE_CONFIG.CALENDLY_URL,
      external: true,
    },
    {
      label: 'WhatsApp',
      action: 'WhatsApp',
      href: SITE_CONFIG.WHATSAPP_URL,
      external: true,
    },
    {
      label: 'Email',
      action: SITE_CONFIG.EMAIL,
      href: `mailto:${SITE_CONFIG.EMAIL}`,
      external: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="contact-section relative bg-void py-20 md:py-28 overflow-hidden"
    >
      {/* Soft radial gradient glow echoing the hero (no blur filters) */}
      <div aria-hidden="true" className="contact-bg-glow pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column (~5/12): header + 3 hairline contact rows */}
          <div className="lg:col-span-5">
            <div className="contact-reveal" style={{ '--i': 0 } as CSSProperties}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--orange)] mb-3">
                Contact
              </p>
              <h2 className="font-headline font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.06] tracking-[-0.03em] text-[var(--white)]">
                Tell me what you&apos;re building.
              </h2>
            </div>

            <p
              className="contact-reveal font-body text-[16px] sm:text-[17px] leading-[1.6] text-[var(--gray-light)] mt-5 max-w-[40ch]"
              style={{ '--i': 1 } as CSSProperties}
            >
              Share a few details and I&apos;ll reply within {SITE_CONFIG.RESPONSE_TIME}.
            </p>

            <div className="mt-10 border-t border-[var(--gray-dark)]">
              {contactRows.map((row, idx) => (
                <a
                  key={row.label}
                  href={row.href}
                  target={row.external ? '_blank' : undefined}
                  rel={row.external ? 'noopener noreferrer' : undefined}
                  className="contact-reveal contact-row flex items-center justify-between gap-4 py-5 border-b border-[var(--gray-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--orange)] rounded-[2px]"
                  style={{ '--i': 2 + idx } as CSSProperties}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                    <span className="contact-row-label font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray)] sm:w-20 shrink-0">
                      {row.label}
                    </span>
                    <span className="font-body text-[16px] sm:text-[17px] font-medium text-[var(--white)] truncate">
                      {row.action}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="contact-row-arrow text-[var(--white)] text-lg shrink-0"
                  >
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right column (~7/12): form tile */}
          <div
            className="contact-reveal lg:col-span-7"
            style={{ '--i': 3 } as CSSProperties}
          >
            <div className="contact-form-tile">
              {status === 'success' ? (
                <div role="status" aria-live="polite" className="contact-success py-12 text-center flex flex-col items-center gap-4">
                  <span aria-hidden="true" className="contact-success-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12.5L9.5 17L19 7.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h3 className="font-headline font-semibold text-2xl text-[var(--white)] tracking-[-0.02em]">
                    Message received.
                  </h3>
                  <p className="font-body text-[16px] text-[var(--gray-light)] max-w-[36ch]">
                    Thanks! I&apos;ll reply within {SITE_CONFIG.RESPONSE_TIME}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field for bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                      >
                        Name <span className="text-[var(--orange)]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="contact-input"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs font-body text-[var(--orange)]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                      >
                        Email <span className="text-[var(--orange)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="contact-input"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs font-body text-[var(--orange)]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-whatsapp"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                      >
                        WhatsApp number{' '}
                        <span className="text-[var(--gray)] normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-whatsapp"
                        name="whatsapp"
                        type="tel"
                        autoComplete="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="contact-input"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-need"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                      >
                        What do you need?
                      </label>
                      <select
                        id="contact-need"
                        name="need"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="contact-input contact-select"
                      >
                        {PROJECT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0a0a0a] text-[var(--white)]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                    >
                      Message <span className="text-[var(--orange)]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="What are you building, what's the goal, and when would you like to launch?"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="contact-input resize-y min-h-[120px]"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs font-body text-[var(--orange)]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[var(--orange)] text-void font-body text-sm font-semibold rounded-[2px] hover:bg-[var(--white)] transition-colors duration-200 disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
                    >
                      {status === 'sending' ? (
                        <>
                          <span aria-hidden="true" className="contact-spinner" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send message</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                          >
                            →
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="p-4 rounded-xl border border-[var(--orange)]/40 bg-[var(--orange)]/[0.07] font-body text-sm text-[var(--white)] leading-relaxed"
                    >
                      Couldn&apos;t send your message right now. Your note is still above — reach
                      out directly on{' '}
                      <a
                        href={SITE_CONFIG.WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--orange)] underline underline-offset-4 hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                      >
                        WhatsApp
                      </a>{' '}
                      or email{' '}
                      <a
                        href={`mailto:${SITE_CONFIG.EMAIL}`}
                        className="text-[var(--orange)] underline underline-offset-4 hover:text-[var(--white)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)] rounded-[2px]"
                      >
                        {SITE_CONFIG.EMAIL}
                      </a>
                      .
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
