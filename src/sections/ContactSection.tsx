import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { contactLinks } from '../data/profile';
import { StageEyebrow } from '../components/StageEyebrow';

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard blocked in restricted contexts; native mailto/tel links remain active
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMessage('Please complete your name, email, and project or role message.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formspree.io/f/xwpbardz', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMessage('Delivery failed. Please email himanshsharma046@gmail.com directly.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network unreachable. Use direct email or WhatsApp alongside this form.');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 py-28 sm:py-36"
    >
      <div className="orbital-frame">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left availability & direct communication links */}
          <div className="lg:col-span-6" data-reveal>
            <StageEyebrow stageId="contact" className="mb-4" />
            <h2
              id="contact-heading"
              className="font-editorial text-[length:var(--text-h2)] leading-[1.06] text-[var(--ink-primary)]"
            >
              Let&apos;s build intelligent{' '}
              <em className="font-editorial-italic text-[var(--accent-solar)]">production systems</em>.
            </h2>
            <p className="mt-5 text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.68] max-w-[48ch]">
              Open to AI/ML Engineering roles, applied computer vision or RAG product collaborations, and full-stack
              system architecture inquiries.
            </p>

            {/* Direct Channels Ledger */}
            <div className="mt-10 hairline-t" data-reveal-group>
              <div data-reveal-item className="py-4 hairline-b flex items-center justify-between gap-2 min-w-0">
                <a
                  href={`mailto:${contactLinks.email}`}
                  className="inline-flex items-center gap-2.5 min-h-[44px] min-w-0 text-[0.84rem] sm:text-[0.95rem] text-[var(--ink-primary)] hover:text-[var(--accent-solar)] no-underline"
                >
                  <Mail className="w-4 h-4 text-[var(--accent-solar)] shrink-0" aria-hidden="true" />
                  <span className="truncate">{contactLinks.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', contactLinks.email)}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 font-telemetry text-xs text-[var(--ink-muted)] hover:text-[var(--accent-solar)] cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent-ion)]" aria-hidden="true" />
                      <span className="text-[var(--accent-ion)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div data-reveal-item className="py-4 hairline-b flex items-center justify-between gap-4">
                <a
                  href={`tel:${contactLinks.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 min-h-[44px] text-[var(--ink-primary)] hover:text-[var(--accent-solar)] no-underline"
                >
                  <Phone className="w-4 h-4 text-[var(--accent-solar)] shrink-0" aria-hidden="true" />
                  <span className="font-telemetry text-sm">{contactLinks.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', contactLinks.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 font-telemetry text-xs text-[var(--ink-muted)] hover:text-[var(--accent-solar)] cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent-ion)]" aria-hidden="true" />
                      <span className="text-[var(--accent-ion)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div data-reveal-item className="py-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--accent-solar)] hover:text-[#ebd2aa] no-underline"
                >
                  <span>Resume PDF</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Message Dispatch Form — dark frosted scrim protects readability above horizon */}
          <div className="lg:col-span-6" data-reveal>
            <form
              action="https://formspree.io/f/xwpbardz"
              method="POST"
              onSubmit={handleSubmit}
              noValidate
              className="contact-form-scrim p-6 sm:p-8 space-y-6 rounded-sm"
            >
              <input type="hidden" name="_subject" value="Portfolio Inquiry - Himansh Sharma" />

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Recruiter or Collaborator Name"
                  className="w-full min-h-[44px] bg-transparent border-b border-[var(--line-strong)] px-1 py-2.5 text-base sm:text-[0.95rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-solar)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@company.com"
                  className="w-full min-h-[44px] bg-transparent border-b border-[var(--line-strong)] px-1 py-2.5 text-base sm:text-[0.95rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-solar)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2"
                >
                  Project or Opportunity Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share role scope, AI pipeline goals, or engineering inquiry..."
                  className="w-full bg-transparent border-b border-[var(--line-strong)] px-1 py-2.5 text-base sm:text-[0.95rem] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-solar)] focus:outline-none resize-y"
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="text-sm text-[#F3B09D]">
                  {errorMessage}
                </p>
              )}

              {status === 'success' && (
                <p role="status" className="text-sm text-[var(--accent-ion)]">
                  Message transmitted. Thank you, I will respond shortly.
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="cta-primary w-full sm:w-auto disabled:opacity-60"
                >
                  <span>{status === 'submitting' ? 'Transmitting...' : 'Send Inquiry'}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
