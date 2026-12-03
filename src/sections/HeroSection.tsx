import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { contactLinks, impactMetrics, socialLinks } from '../data/profile';
import { StageEyebrow } from '../components/StageEyebrow';
import { useOrbitalStage } from '../context/OrbitalStageContext';

export function HeroSection() {
  const { navigateTo } = useOrbitalStage();

  return (
    <section
      id="intro"
      aria-labelledby="hero-heading"
      className="relative z-10 min-h-[100svh] flex flex-col justify-between pt-20 pb-7 sm:pt-32 sm:pb-12"
    >
      <div className="orbital-frame my-auto">
        <div className="max-w-2xl xl:max-w-3xl hero-copy-scrim rounded-sm py-2 sm:py-4 pr-3">
          <div data-hero-enter>
            <StageEyebrow stageId="intro" className="mb-4 sm:mb-6" />
          </div>

          <h1
            id="hero-heading"
            data-hero-enter
            className="font-editorial text-[length:var(--text-hero)] leading-[0.98] text-[var(--ink-primary)]"
          >
            <span className="block">Himansh Sharma</span>
            <span className="block mt-1.5 text-[0.82em] leading-[1.03] text-[var(--ink-primary)]">
              Building <em className="font-editorial-italic text-[var(--accent-solar)]">applied AI</em> systems.
            </span>
          </h1>

          <p
            data-hero-enter
            className="mt-5 sm:mt-7 max-w-[54ch] text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.6]"
          >
            Focused on real-time computer vision, low-latency voice agents, RAG pipelines, and full-stack software
            engineered for production clarity.
          </p>

          <div data-hero-enter className="mt-6 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('projects');
              }}
              className="cta-primary"
            >
              <span>Enter Orbital Archive</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-4 sm:gap-5 pl-1 sm:pl-3 text-[0.875rem] text-[var(--ink-muted)]">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
              <a
                href={`mailto:${contactLinks.email}`}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] no-underline"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Verified performance ledger — dark gradient scrim separates foreground legibility from 3D limb */}
      <div className="relative mt-6 sm:mt-14 hero-metrics-scrim">
        <div className="orbital-frame">
          <div className="hairline-t pt-4 sm:pt-6 pb-2 grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 gap-y-3.5 sm:gap-y-6">
            {impactMetrics.map((metric) => (
              <div key={metric.index} data-hero-enter className="flex flex-col gap-0.5 sm:gap-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-editorial text-xl sm:text-3xl text-[var(--ink-primary)] tracking-tight">
                    {metric.value}
                  </span>
                  <span className="font-telemetry text-[0.75rem] tracking-[0.12em] text-[var(--ink-muted)]">
                    {metric.index}
                  </span>
                </div>
                <p className="text-[0.82rem] sm:text-[0.875rem] text-[var(--ink-secondary)] font-medium leading-snug">
                  {metric.label}
                </p>
                <span className="font-telemetry text-[0.75rem] text-[var(--ink-muted)]">
                  {metric.context}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
