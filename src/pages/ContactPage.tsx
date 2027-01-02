import { useRef, useState, type FormEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { site, contactForm } from '@/data/portfolio';
import { isEmailJsConfigured, sendContactEmail } from '@/lib/sendContactEmail';
import { SITE_CONFIG } from '@/site.config';

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    if (field === 'name' && !value.trim()) return 'Please enter your name.';
    if (field === 'email') {
      if (!value.trim()) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Please enter a valid email address.';
      }
    }
    if (field === 'message' && value.trim().length < 10) {
      return 'Please share a brief overview (at least 10 characters).';
    }
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };
    const hasErrors = Object.values(nextErrors).some(Boolean);
    setErrors(nextErrors);

    if (hasErrors) {
      window.requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setStatus('sending');

    try {
      if (isEmailJsConfigured()) {
        await sendContactEmail({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          toEmail: SITE_CONFIG.EMAIL,
        });
      } else {
        const mailto = `mailto:${SITE_CONFIG.EMAIL}?subject=${encodeURIComponent(
          `Project inquiry from ${name.trim()}`,
        )}&body=${encodeURIComponent(
          `${message.trim()}\n\n---\nFrom: ${name.trim()}\nEmail: ${email.trim()}${
            phone.trim() ? `\nPhone: ${phone.trim()}` : ''
          }`,
        )}`;
        window.location.href = mailto;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setErrors({});
    } catch {
      setStatus('error');
    }
  };

  const activeErrors = Object.entries(errors).filter(([, msg]) => Boolean(msg)) as [
    keyof FieldErrors,
    string,
  ][];

  return (
    <>
      <Helmet>
        <title>Contact | Manish Gupta</title>
        <meta
          name="description"
          content="Get in touch with Manish Gupta to discuss web platforms, SaaS builds, mobile apps, or technical consulting."
        />
        <link rel="canonical" href="https://techmanish.com/contact" />
      </Helmet>

      <section className="relative bg-void pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
        <div aria-hidden="true" className="contact-bg-glow pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Unified minimal header matching /work, /services, /blogs, /about */}
          <header className="max-w-3xl mb-14 md:mb-16">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] mb-4"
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
                Contact
              </span>
            </nav>

            <h1 className="font-headline font-semibold text-4xl sm:text-5xl lg:text-[4rem] leading-[1.02] tracking-[-0.035em] text-[var(--white)] mb-5">
              Let&apos;s talk about your next build.
            </h1>
            <p className="font-body text-base sm:text-lg text-[var(--gray-light)] leading-[1.6] max-w-[54ch]">
              Share a few details and I&apos;ll reply within {SITE_CONFIG.RESPONSE_TIME}.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Direct hairline contact rows */}
            <div className="lg:col-span-5 space-y-10">
              <div className="border-t border-[var(--gray-dark)]">
                <a
                  href={SITE_CONFIG.CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row flex items-center justify-between gap-4 py-5 border-b border-[var(--gray-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--orange)] rounded-[2px]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                    <span className="contact-row-label font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray)] sm:w-20 shrink-0">
                      Schedule
                    </span>
                    <span className="font-body text-[16px] font-medium text-[var(--white)]">
                      Book a free call
                    </span>
                  </div>
                  <span aria-hidden="true" className="contact-row-arrow text-[var(--white)] text-lg">
                    →
                  </span>
                </a>

                <a
                  href={SITE_CONFIG.WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-row flex items-center justify-between gap-4 py-5 border-b border-[var(--gray-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--orange)] rounded-[2px]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                    <span className="contact-row-label font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray)] sm:w-20 shrink-0">
                      WhatsApp
                    </span>
                    <span className="font-body text-[16px] font-medium text-[var(--white)] tabular-nums">
                      {site.contact.phone}
                    </span>
                  </div>
                  <span aria-hidden="true" className="contact-row-arrow text-[var(--white)] text-lg">
                    →
                  </span>
                </a>

                <div className="flex items-center justify-between gap-4 py-5 border-b border-[var(--gray-dark)]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray)] sm:w-20 shrink-0">
                      Email
                    </span>
                    <a
                      href={`mailto:${SITE_CONFIG.EMAIL}`}
                      className="font-body text-[16px] font-medium text-[var(--white)] hover:text-[var(--orange)] transition-colors break-all"
                    >
                      {SITE_CONFIG.EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-[10px] font-mono uppercase tracking-[0.08em] text-[var(--gray-light)] border border-[var(--gray-dark)] px-2.5 py-1 rounded-full hover:border-[var(--orange)] hover:text-[var(--white)] transition-colors cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--gray)]">
                  What helps me reply faster
                </p>
                <ul className="space-y-2.5 text-sm font-body text-[var(--gray-light)]">
                  <li className="flex gap-3 items-start">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--orange)] shrink-0" aria-hidden="true" />
                    <span>What you are building or improving</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--orange)] shrink-0" aria-hidden="true" />
                    <span>Rough timeline and whether design or backend already exist</span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--orange)] shrink-0" aria-hidden="true" />
                    <span>Any key integrations or target launch date</span>
                  </li>
                </ul>
                <p className="pt-2 text-xs font-body text-[var(--gray)]">
                  Looking for quick answers first?{' '}
                  <Link
                    to="/#faq"
                    className="text-[var(--gray-light)] underline underline-offset-4 hover:text-[var(--orange)] transition-colors"
                  >
                    Read the FAQ
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Right: Unified #0e0e0e form tile matching homepage ContactSection */}
            <div className="lg:col-span-7">
              <div className="contact-form-tile">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {activeErrors.length > 0 && (
                    <div
                      ref={errorSummaryRef}
                      role="alert"
                      tabIndex={-1}
                      aria-labelledby="contact-error-summary-title"
                      className="p-4 rounded-xl border border-[var(--orange)]/40 bg-[var(--orange)]/[0.08] outline-none"
                    >
                      <h2
                        id="contact-error-summary-title"
                        className="font-headline text-sm font-medium text-[var(--white)] mb-2"
                      >
                        Please fix the following before sending:
                      </h2>
                      <ul className="space-y-1 text-sm text-[var(--gray-light)] list-disc pl-5">
                        {activeErrors.map(([field, msg]) => (
                          <li key={field}>
                            <a href={`#contact-${field}`} className="underline hover:text-[var(--white)]">
                              {msg}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                      >
                        {contactForm.nameLabel} <span className="text-[var(--orange)]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onBlur={() => handleBlur('name', name)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder={contactForm.namePlaceholder}
                        className="contact-input"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs text-[var(--orange)] mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                      >
                        {contactForm.emailLabel} <span className="text-[var(--orange)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => handleBlur('email', email)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder={contactForm.emailPlaceholder}
                        className="contact-input"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-xs text-[var(--orange)] mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                    >
                      {contactForm.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={contactForm.phonePlaceholder}
                      className="contact-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--gray-light)] mb-2"
                    >
                      {contactForm.messageLabel} <span className="text-[var(--orange)]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onBlur={() => handleBlur('message', message)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder={contactForm.messagePlaceholder}
                      className="contact-input resize-y min-h-[130px]"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="text-xs text-[var(--orange)] mt-1.5">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'success' && (
                    <div
                      role="status"
                      className="p-4 rounded-xl border border-[var(--orange)]/40 bg-[var(--orange)]/10 text-[var(--white)]"
                    >
                      <p className="font-headline font-medium text-sm text-[var(--orange)] mb-1">
                        {contactForm.successTitle}
                      </p>
                      <p className="font-body text-sm text-[var(--gray-light)]">
                        {contactForm.successBody}
                      </p>
                    </div>
                  )}

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl border border-[var(--orange)]/40 bg-[var(--orange)]/10 text-[var(--white)]"
                    >
                      <p className="font-headline font-medium text-sm text-[var(--orange)] mb-1">
                        {contactForm.errorTitle}
                      </p>
                      <p className="font-body text-sm text-[var(--gray-light)]">
                        {contactForm.errorBody}
                      </p>
                    </div>
                  )}

                  <div className="pt-1 flex flex-wrap items-center gap-5">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[var(--orange)] text-void font-body text-sm font-semibold rounded-[2px] hover:bg-[var(--white)] transition-colors duration-200 disabled:opacity-50 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
                    >
                      <span>
                        {status === 'sending' ? contactForm.sendingLabel : contactForm.submitLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      >
                        →
                      </span>
                    </button>
                    <span className="text-xs font-mono text-[var(--gray)]">
                      Replies within {SITE_CONFIG.RESPONSE_TIME}
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
