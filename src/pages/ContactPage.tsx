import { useRef, useState, type FormEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { site, contactForm } from '@/data/portfolio';
import { isEmailJsConfigured, sendContactEmail } from '@/lib/sendContactEmail';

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
      await navigator.clipboard.writeText(site.contact.email);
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
          toEmail: site.contact.email,
        });
      } else {
        const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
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

      <section className="relative bg-void pt-32 md:pt-40 pb-24 md:pb-32 overflow-hidden">
        <div
          className="absolute -top-24 left-[-10%] w-[52vw] max-w-[680px] h-[52vw] max-h-[580px] ember-glow opacity-55 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-3xl mb-16 md:mb-24">
            <h1 className="font-headline font-semibold text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.04em] text-ink mb-6">
              Let&apos;s talk about your{' '}
              <span className="font-editorial-italic text-ember-gradient">
                next build.
              </span>
            </h1>
            <p className="font-body text-base md:text-lg text-stone leading-relaxed max-w-[54ch]">
              {site.contact.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
            {/* Left: Direct channels & expectations */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-2 border-b border-white/[0.08] pb-8">
                <p className="text-xs font-body text-ash">Direct Email</p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="font-headline text-xl sm:text-2xl text-ink hover:text-ember transition-colors break-all"
                  >
                    {site.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-xs font-mono text-stone border border-white/15 px-2.5 py-1 rounded-[2px] hover:border-ember hover:text-ember transition-colors cursor-pointer"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <dl className="space-y-5 text-sm font-body">
                <div>
                  <dt className="text-xs text-ash mb-1">Phone &amp; WhatsApp</dt>
                  <dd>
                    <a
                      href={`tel:${site.contact.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-ink hover:text-ember transition-colors tabular-nums"
                    >
                      {site.contact.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ash mb-1">Location &amp; Time Zone</dt>
                  <dd className="text-stone">
                    {site.contact.address} · IST (UTC+5:30)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ash mb-2">Profiles</dt>
                  <dd className="flex flex-wrap gap-5 text-stone">
                    {site.social?.github && (
                      <a
                        href={site.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-ember transition-colors"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {site.social?.linkedin && (
                      <a
                        href={site.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-ember transition-colors"
                      >
                        LinkedIn ↗
                      </a>
                    )}
                    <a
                      href="https://wa.me/919768809635"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-ember transition-colors"
                    >
                      WhatsApp ↗
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="pt-6 border-t border-white/[0.08] space-y-3">
                <p className="font-headline text-base text-ink">What helps me reply faster</p>
                <ul className="space-y-2 text-sm font-body text-stone">
                  <li className="flex gap-2.5 items-start"><span className="mt-2 w-1 h-1 rounded-full bg-ember shrink-0" aria-hidden="true" /><span>What you are building or improving</span></li>
                  <li className="flex gap-2.5 items-start"><span className="mt-2 w-1 h-1 rounded-full bg-ember shrink-0" aria-hidden="true" /><span>Rough timeline and whether design/backend already exist</span></li>
                  <li className="flex gap-2.5 items-start"><span className="mt-2 w-1 h-1 rounded-full bg-ember shrink-0" aria-hidden="true" /><span>Any constraints, integrations, or target launch date</span></li>
                </ul>
                <p className="pt-3 text-xs text-ash">
                  Looking for quick answers on engagement process?{' '}
                  <Link to="/services#faq" className="text-stone underline hover:text-ember">
                    Read the FAQ
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Right: Calm bottom-border architectural form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-9">
                {/* Focusable Error Summary */}
                {activeErrors.length > 0 && (
                  <div
                    ref={errorSummaryRef}
                    role="alert"
                    tabIndex={-1}
                    aria-labelledby="contact-error-summary-title"
                    className="p-5 border border-flame/50 bg-flame/10 outline-none"
                  >
                    <h2
                      id="contact-error-summary-title"
                      className="font-headline text-sm font-medium text-ink mb-2"
                    >
                      Please fix the following before sending:
                    </h2>
                    <ul className="space-y-1 text-sm text-stone list-disc pl-5">
                      {activeErrors.map(([field, msg]) => (
                        <li key={field}>
                          <a
                            href={`#contact-${field}`}
                            className="underline hover:text-ink"
                          >
                            {msg}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-9">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-body text-xs text-ash mb-2"
                    >
                      {contactForm.nameLabel} *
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
                      className="w-full bg-transparent border-0 border-b border-white/20 focus:border-ember focus:ring-0 text-ink placeholder:text-ash/80 font-body text-base px-0 py-3 transition-colors"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="text-xs text-ember mt-2">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-body text-xs text-ash mb-2"
                    >
                      {contactForm.emailLabel} *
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
                      className="w-full bg-transparent border-0 border-b border-white/20 focus:border-ember focus:ring-0 text-ink placeholder:text-ash/80 font-body text-base px-0 py-3 transition-colors"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-xs text-ember mt-2">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-body text-xs text-ash mb-2"
                  >
                    {contactForm.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={contactForm.phonePlaceholder}
                    className="w-full bg-transparent border-0 border-b border-white/20 focus:border-ember focus:ring-0 text-ink placeholder:text-ash/80 font-body text-base px-0 py-3 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-body text-xs text-ash mb-2"
                  >
                    {contactForm.messageLabel} *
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
                    className="w-full bg-transparent border-0 border-b border-white/20 focus:border-ember focus:ring-0 text-ink placeholder:text-ash/80 font-body text-base px-0 py-3 transition-colors resize-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-xs text-ember mt-2">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="p-5 border border-ember/40 bg-ember/10 text-ink"
                  >
                    <p className="font-headline font-medium text-sm text-ember mb-1">
                      {contactForm.successTitle}
                    </p>
                    <p className="font-body text-sm text-stone">{contactForm.successBody}</p>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="p-5 border border-flame/50 bg-flame/10 text-ink"
                  >
                    <p className="font-headline font-medium text-sm text-flame mb-1">
                      {contactForm.errorTitle}
                    </p>
                    <p className="font-body text-sm text-stone">{contactForm.errorBody}</p>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group inline-flex items-center gap-3 px-7 py-3.5 bg-ember text-void font-body text-sm font-semibold rounded-[2px] hover:bg-ink transition-colors duration-200 disabled:opacity-50 cursor-pointer"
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
                  <span className="text-xs font-body text-ash">
                    Usually responds within 1–2 business days
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
