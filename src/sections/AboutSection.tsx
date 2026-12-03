import { StageEyebrow } from '../components/StageEyebrow';

const ENGINEERING_PILLARS = [
  {
    index: '01',
    domain: 'Computer Vision & Edge Inference',
    summary:
      'Fine-tuning YOLOv8 and OpenCV pipelines across thousands of annotated frames to lower latency while raising detection precision.',
    proof: 'Astor AI · +20% inference speed across 5,000+ images',
  },
  {
    index: '02',
    domain: 'Voice Agents & Applied LLM Workflows',
    summary:
      'Orchestrating Whisper STT, Llama 2, IBM Granite, and Edge-TTS with parallel affect signals for sub-200ms interactive voice loops.',
    proof: 'Aura (<200ms loop) · IBM Granite (35% faster simulated resolution)',
  },
  {
    index: '03',
    domain: 'Full-Stack & Spatial Web Architecture',
    summary:
      'Connecting Python FastAPI, SQLite/MySQL schemas, and RBAC portals with responsive Three.js/WebGL frontends designed from first principles.',
    proof: 'Keplor Tech · Examify (+70% admin result-processing gain)',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="orbital-frame">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial identity thesis */}
          <div className="lg:col-span-5 hero-copy-scrim rounded-sm py-2 pr-3" data-reveal>
            <StageEyebrow stageId="about" className="mb-5" />
            <h2
              id="about-heading"
              className="font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]"
            >
              Engineering clarity from model weights to deployed interfaces.
            </h2>

            <p className="mt-6 text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.7] max-w-[50ch]">
              I work across the practical gap between model research and user-facing software. Across internships at{' '}
              <span className="text-[var(--ink-primary)] font-medium">Astor AI</span>,{' '}
              <span className="text-[var(--ink-primary)] font-medium">Keplor Tech</span>, and{' '}
              <span className="text-[var(--ink-primary)] font-medium">IBM / Edunet Foundation</span>, I have tuned
              real-time vision pipelines, shipped FastAPI inference APIs, and led WebGL frontend execution.
            </p>

            <div className="mt-8 pt-6 hairline-t grid grid-cols-2 gap-6 text-[0.875rem]">
              <div>
                <span className="block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                  Education
                </span>
                <span className="mt-1 block text-[var(--ink-primary)] font-medium">B.Tech CSE · IKGPTU</span>
                <span className="block text-[var(--ink-muted)] text-xs">Expected June 2027</span>
              </div>
              <div>
                <span className="block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                  Focus Domain
                </span>
                <span className="mt-1 block text-[var(--ink-primary)] font-medium">AI Systems &amp; CV</span>
                <span className="block text-[var(--ink-muted)] text-xs">Hybrid / Remote Ready</span>
              </div>
            </div>
          </div>

          {/* Right numbered capabilities index — borderless hairline architecture */}
          <div className="lg:col-span-7 flex flex-col" data-reveal-group>
            {ENGINEERING_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.index}
                data-reveal-item
                className={`py-7 ${idx === 0 ? 'hairline-t' : ''} hairline-b grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline`}
              >
                <div className="sm:col-span-2">
                  <span className="font-telemetry text-xs tracking-[0.14em] text-[var(--accent-solar)]">
                    {pillar.index}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-editorial text-[length:var(--text-h3)] text-[var(--ink-primary)]">
                    {pillar.domain}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] text-[var(--ink-secondary)] leading-[1.65] max-w-[56ch]">
                    {pillar.summary}
                  </p>
                  <p className="mt-3 font-telemetry text-[0.75rem] text-[var(--accent-ion)]">
                    {pillar.proof}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
