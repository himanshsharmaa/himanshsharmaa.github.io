import { timelineTabs } from '../data/timeline';
import { StageEyebrow } from '../components/StageEyebrow';

export function RecognitionSection() {
  const certGroup = timelineTabs.find((tab) => tab.id === 'certifications');
  const items = certGroup?.items ?? [];
  const featured = items[0];
  const credentials = items.slice(1);

  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="orbital-frame">
        <div className="mb-10" data-reveal>
          <StageEyebrow stageId="recognition" className="mb-4" />
          <h2
            id="recognition-heading"
            className="font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]"
          >
            Competitive Milestones &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Featured Hackathon / National Milestone */}
          {featured && (
            <article data-reveal className="lg:col-span-5 orbital-plate rounded-sm p-6 sm:p-7 border-t-[var(--line-solar)] border-b-[var(--line-solar)]">
              <span className="font-telemetry text-xs tracking-[0.14em] uppercase text-[var(--accent-solar)]">
                Featured Competition · {featured.year}
              </span>
              <h3 className="mt-3 font-editorial text-2xl sm:text-3xl text-[var(--ink-primary)] leading-snug">
                {featured.title}
              </h3>
              {featured.bullets.map((line) => (
                <p key={line} className="mt-4 text-[0.95rem] text-[var(--ink-secondary)] leading-[1.68]">
                  {line}
                </p>
              ))}
            </article>
          )}

          {/* Verified Certification Ledger */}
          <div className="lg:col-span-7 hairline-t" data-reveal-group>
            {credentials.map((cert) => (
              <article
                key={`${cert.title}-${cert.year}`}
                data-reveal-item
                className="py-5 hairline-b grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
              >
                <span className="sm:col-span-3 font-telemetry text-xs text-[var(--ink-muted)]">
                  {cert.year}
                </span>
                <div className="sm:col-span-9 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-6 gap-y-1.5">
                  <h3 className="text-[1rem] font-medium text-[var(--ink-primary)] leading-snug">{cert.title}</h3>
                  {cert.company && (
                    <span className="font-telemetry text-xs text-[var(--accent-solar)] shrink-0">
                      {cert.company}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
