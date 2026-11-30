import { motion } from 'framer-motion';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { FiCheckCircle, FiCopy, FiMail, FiMessageCircle, FiSend, FiZap, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import Container from '../components/Container';
import { contactLinks } from '../data/profile';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export default function ContactSection() {
  const [formState, setFormState] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch('https://formspree.io/f/xwpbardz', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(event.currentTarget),
      });

      if (!response.ok) throw new Error('Request failed');

      setFormState(initialForm);
      setStatus('success');
      setFeedback('Thank you! Your message has been sent.');
    } catch {
      setStatus('error');
      setFeedback('There was an error sending your message. Please try again.');
    }
  };

  const copyEmail = async () => {
    setCopyFeedback('');

    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(contactLinks.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyFeedback('Could not access the clipboard. Select the email address and copy it manually.');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="w-full bg-transparent py-24 pb-32">
      <Container>
        <SectionHeading
          id="contact-heading"
          title="Let's build something real."
          description="Open to relocation (Bengaluru, Pune, Mumbai, Chandigarh, Delhi NCR) & Remote."
        />

        <div className="mt-12 grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-2">
          
          {/* Left Card: Direct Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="glass-panel flex h-full w-full flex-col rounded-2xl p-6 text-left md:p-8"
          >
            <div className="flex items-center justify-start gap-4 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-cyan/10 text-glacier-cyan ring-1 ring-glacier-cyan/20">
                <FiMessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Direct contact</p>
                <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-main">WhatsApp, LinkedIn, or email</h3>
              </div>
            </div>

            <p className="mb-8 font-body text-sm leading-relaxed text-silver">
              Open to relocation across Bengaluru, Pune, Mumbai, Chandigarh, Delhi NCR & Remote. Use any of the contact links below to get in touch.
            </p>

            <div className="mt-auto space-y-3 flex-grow">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-row flex w-full items-center justify-between gap-3 rounded-xl p-4"
              >
                <span className="font-body flex items-center gap-3 text-sm font-medium text-main"><FiZap className="h-4 w-4" aria-hidden="true" /> WhatsApp Me</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">Direct</span>
              </a>

              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-row flex w-full items-center justify-between gap-3 rounded-xl p-4"
              >
                <span className="font-body flex items-center gap-3 text-sm font-medium text-main"><FiLinkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn Profile</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">Network</span>
              </a>

              <a
                href={contactLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-row flex w-full items-center justify-between gap-3 rounded-xl p-4"
              >
                <span className="font-body flex items-center gap-3 text-sm font-medium text-main"><FiGithub className="h-4 w-4" aria-hidden="true" /> GitHub Profile</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">Code</span>
              </a>

              <button
                type="button"
                aria-label={copyFeedback && !copied ? 'Copy failed. Select the email address to copy it manually.' : copied ? 'Email copied to clipboard' : `Copy ${contactLinks.email}`}
                onClick={copyEmail}
                className="glass-row flex w-full items-center justify-between gap-3 rounded-xl p-4"
              >
                <span className="flex min-w-0 items-center gap-3 break-all font-body text-xs font-medium text-main sm:text-sm">
                  <FiMail className="h-4 w-4" aria-hidden="true" /> {contactLinks.email}
                </span>
                <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">
                  {copied ? 'Copied!' : copyFeedback ? 'Try again' : 'Copy'}
                </span>
              </button>
              <span className="sr-only" aria-live="polite">{copyFeedback}</span>

              <a
                href={`tel:${contactLinks.phone.replace(/\s+/g, '')}`}
                className="glass-row flex w-full items-center justify-between gap-3 rounded-xl p-4"
              >
                <span className="font-body flex items-center gap-3 text-sm font-medium text-main"><FiPhone className="h-4 w-4" aria-hidden="true" /> {contactLinks.phone}</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">Phone</span>
              </a>
            </div>
          </motion.div>

          {/* Right Card: Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass-panel flex h-full w-full flex-col rounded-2xl p-6 text-left md:p-8"
          >
            <input type="hidden" name="_subject" value="New message from Himansh Sharma portfolio" />

            <div className="flex items-center justify-start gap-4 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-cyan/10 text-glacier-cyan ring-1 ring-glacier-cyan/20">
                <FiSend className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Contact form</p>
                <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-main">Send project details</h3>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 w-full">
              <label className="flex flex-col space-y-2 w-full">
                <span className="font-body text-xs font-medium uppercase tracking-wider text-secondary">Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder="Full name…"
                  className="w-full box-border rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-body text-sm text-main placeholder:text-secondary transition-colors focus-visible:border-glacier-cyan/50 focus-visible:bg-white/10"
                />
              </label>

              <label className="flex flex-col space-y-2 w-full">
                <span className="font-body text-xs font-medium uppercase tracking-wider text-secondary">Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com…"
                  className="w-full box-border rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-body text-sm text-main placeholder:text-secondary transition-colors focus-visible:border-glacier-cyan/50 focus-visible:bg-white/10"
                />
              </label>
            </div>

            <label className="flex flex-col space-y-2 w-full mt-5 flex-grow">
              <span className="font-body text-xs font-medium uppercase tracking-wider text-secondary">Message</span>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Project, timeline, or idea…"
                className="h-full min-h-[140px] w-full box-border resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-body text-sm text-main placeholder:text-secondary transition-colors focus-visible:border-glacier-cyan/50 focus-visible:bg-white/10"
              />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-glacier-cyan/30 bg-glacier-cyan/10 px-5 py-4 font-body text-sm font-semibold text-main backdrop-blur-md transition-colors hover:border-glacier-cyan/50 hover:bg-glacier-cyan/20 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            {feedback && (
              <p role="status" aria-live="polite" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-silver">
                {status === 'success' && <FiCheckCircle className="h-4 w-4 text-glacier-cyan" aria-hidden="true" />}
                {feedback}
              </p>
            )}
          </motion.form>
        </div>
        </Container>
    </section>
  );
}