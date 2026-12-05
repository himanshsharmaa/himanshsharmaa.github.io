import { useState, type FormEvent, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { MaskedReveal } from '@/components/hud/MaskedReveal';
import { PROFILE } from '@/data/portfolio';

export function CommsConsole({ reducedMotion }: { reducedMotion: boolean }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const cards = e.currentTarget.querySelectorAll<HTMLElement>('.spotlight-card');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  }

  function copyAddress() {
    void navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setStatusMessage('Please fill in name, email, and transmission message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMsg}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatusMessage(
      `Mail client prepared for ${PROFILE.email}. You can also copy the email address directly above.`
    );
  }

  function copyMessageDraft() {
    const draft = `To: ${PROFILE.email}\nFrom: ${name || 'Visitor'} <${email || 'N/A'}>\n\n${message}`;
    void navigator.clipboard?.writeText(draft);
    setCopiedPayload(true);
    window.setTimeout(() => setCopiedPayload(false), 1800);
  }

  const panelReveal = (index = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28, scale: 0.97 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.65,
            delay: index * 0.075,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="comms"
      data-sector-index="4"
      className="relative min-h-[108vh] flex items-center pt-24 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16"
    >
      <div
        onMouseMove={handleMouseMove}
        className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Column: Direct Telemetry Summary */}
        <motion.div {...panelReveal(0)} className="lg:col-span-5 space-y-5">
          <MaskedReveal reducedMotion={reducedMotion}>
            <div className="inline-block border border-white/15 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3">
              // SIGNAL: ACTIVE // SECTOR 05
            </div>
            <h2 className="display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]">
              OPEN FOR COLLABORATION
            </h2>
          </MaskedReveal>

          <div className="spotlight-card rounded-lg p-6 space-y-4">
            <p className="text-[15px] leading-[1.65] text-[#94A3B8]">
              Available for Full-Stack AI/ML Engineering roles, computer vision &amp; RAG systems architecture, and high-craft interactive product builds.
            </p>

            <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="tabular-mono text-[#8595AA]">BASE CAMPUS</span>
                <span className="tabular-mono text-[#F8FAFC]">IKGPTU · PUNJAB, IN</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="tabular-mono text-[#8595AA]">DIRECT LINE</span>
                <span className="tabular-mono text-[#F8FAFC]">{PROFILE.phone}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="tabular-mono text-[#8595AA]">RESUME PDF</span>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-mono text-[#F8FAFC] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  <span>VIEW FILE</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Frosted Translucent Comms Console */}
        <motion.div
          {...panelReveal(1)}
          className="lg:col-span-7 spotlight-card rounded-lg p-6 sm:p-8"
        >
          <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#F8FAFC]">
            Let&apos;s build something together
          </h3>

          {/* Inline monospace contact & social links separated by 1px vertical hairlines */}
          <div className="mt-4 pb-5 border-b border-white/[0.08] flex flex-wrap items-center gap-y-2 text-xs tabular-mono">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors pr-3"
            >
              WhatsApp
            </a>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors px-3"
            >
              LinkedIn
            </a>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors px-3"
            >
              GitHub
            </a>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={copyAddress}
              className="inline-flex items-center gap-1.5 text-[#F8FAFC] hover:text-white/80 transition-colors pl-3"
            >
              <span>{PROFILE.email}</span>
              {copiedEmail ? (
                <span className="inline-flex items-center gap-1 text-[#F8FAFC]">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>COPIED</span>
                </span>
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
              )}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block tabular-mono text-xs text-[#94A3B8] mb-1.5">
                  SENDER NAME
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="console-input w-full rounded bg-white/[0.02] border border-white/12 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="block tabular-mono text-xs text-[#94A3B8] mb-1.5">
                  RETURN FREQUENCY (EMAIL)
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  required
                  className="console-input w-full rounded bg-white/[0.02] border border-white/12 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="block tabular-mono text-xs text-[#94A3B8] mb-1.5">
                TRANSMISSION PAYLOAD
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share project scope, internship opportunity, or timeline..."
                required
                className="console-input w-full rounded bg-white/[0.02] border border-white/12 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:outline-none resize-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <motion.button
                type="submit"
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className="interactive-row inline-flex items-center gap-2 rounded bg-white/[0.04] hover:bg-white/[0.08] border border-white/14 px-5 py-2.5 text-sm font-medium text-[#F8FAFC]"
              >
                <span>Send Transmission</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              {message.trim().length > 0 && (
                <button
                  type="button"
                  onClick={copyMessageDraft}
                  className="tabular-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  {copiedPayload ? '[ PAYLOAD COPIED ]' : '[ COPY DRAFT ]'}
                </button>
              )}
            </div>

            {statusMessage && (
              <p
                role="status"
                className="pt-2 tabular-mono text-xs text-[#94A3B8]"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
