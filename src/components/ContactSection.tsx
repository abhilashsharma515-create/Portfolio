import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
  }

  if (!values.message.trim()) {
    errors.message = 'Please include a short message.';
  } else if (values.message.trim().length < 12) {
    errors.message = 'Message must be at least 12 characters.';
  }

  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<Record<keyof FormState, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<FormState | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleFieldChange = (field: keyof FormState, value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (touched[field]) {
      setErrors(validateForm(next));
    }
  };

  const handleFieldBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateForm(form));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedPayload({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setTouched({ name: false, email: false, message: false });
    setErrors({});
    setSubmittedPayload(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const mailtoLaunchHref = submittedPayload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${submittedPayload.name}`
      )}&body=${encodeURIComponent(
        `Hi Abhilash,\n\n${submittedPayload.message}\n\nBest,\n${submittedPayload.name} (${submittedPayload.email})`
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-slate-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-cyan-400 mb-2">05. Contact</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
            Let&apos;s build something meaningful
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
            Open to AI &amp; ML research collaborations, full-stack engineering internships,
            hackathon teams, and technical discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 glass-surface rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-slate-100">Direct Channels</h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Reach out directly via email or connect across GitHub and LinkedIn.
                </p>
              </div>

              <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="text-sm font-mono text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Github className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">GitHub</p>
                      <p className="text-sm font-mono text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                        abhilashsharma515-create
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Linkedin className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">LinkedIn</p>
                      <p className="text-sm font-mono text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                        in/abhilashsharmaa
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <div className="py-4 flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm text-slate-200">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 border border-slate-700/90 hover:border-cyan-400/50 hover:text-cyan-300 rounded-lg transition-colors cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  <span>Email Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Validated Contact Form Column */}
          <div className="lg:col-span-7 glass-surface rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
            {submittedPayload ? (
              <div className="space-y-6 py-4" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">
                      Message validated and ready
                    </h3>
                    <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                      Thank you, {submittedPayload.name}. Your message passed validation. You can
                      send it directly via your email client below or compose another note.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#070B12] border border-slate-800/90 p-4 space-y-2 text-sm">
                  <p className="text-xs font-mono text-slate-400">
                    From: <span className="text-slate-200">{submittedPayload.name}</span> ·{' '}
                    <span className="text-slate-300">{submittedPayload.email}</span>
                  </p>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {submittedPayload.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoLaunchHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-slate-100 border border-slate-700 hover:border-slate-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={() => handleFieldBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] text-sm text-slate-100 placeholder:text-slate-500 border transition-colors ${
                        errors.name
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-slate-800 focus:border-cyan-400'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleFieldBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] text-sm text-slate-100 placeholder:text-slate-500 border transition-colors ${
                        errors.email
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-slate-800 focus:border-cyan-400'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Message
                    </label>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {form.message.trim().length} chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about the project, opportunity, or question..."
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] text-sm text-slate-100 placeholder:text-slate-500 border transition-colors resize-y ${
                      errors.message
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-slate-800 focus:border-cyan-400'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-400">
                    All fields are validated before submission.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
