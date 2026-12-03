import { timelineTabs } from '../data/timeline';
import { StageEyebrow } from '../components/StageEyebrow';

export function TimelineSection() {
  const experienceGroup = timelineTabs.find((tab) => tab.id === 'experience');
  const educationGroup = timelineTabs.find((tab) => tab.id === 'education');

  const experienceItems = experienceGroup?.items ?? [];
  const educationItems = educationGroup?.items ?? [];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="orbital-frame">
        {/* Left-weighted ledger preserves open right-hand space for the Stage 04 gravitational singularity */}
        <div className="max-w-2xl lg:max-w-[42rem] hero-copy-scrim rounded-sm py-2 pr-3" data-reveal>
          <StageEyebrow stageId="experience" className="mb-4" />
          <h2
            id="experience-heading"
            className="font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]"
          >
            Experience &amp; Academic Foundations
          </h2>
          <p className="mt-4 text-[length:var(--text-body)] text-[var(--ink-secondary)] max-w-[54ch]">
            Production ML deployments, AI workflow engineering, and technical leadership across industry and campus
            teams.
          </p>

          {/* Experience Ledger */}
          <div className="mt-12">
            <h3 className="font-telemetry text-xs tracking-[0.14em] uppercase text-[var(--accent-solar)] mb-4">
              Industry &amp; Leadership
            </h3>
            <div className="hairline-t" data-reveal-group>
              {experienceItems.map((item) => (
                <article
                  key={`${item.company}-${item.year}`}
                  data-reveal-item
                  className="py-7 hairline-b grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline transition-colors duration-200 hover:bg-[#080D15]/70 md:-mx-4 md:px-4"
                >
                  <div className="md:col-span-4">
                    <p className="font-telemetry text-[0.78rem] text-[var(--ink-muted)] leading-relaxed">
                      {item.year}
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h4 className="font-editorial text-xl text-[var(--ink-primary)]">{item.title}</h4>
                      <span className="text-[var(--ink-muted)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[0.95rem] font-medium text-[var(--accent-solar)]">{item.company}</span>
                    </div>

                    {item.bullets.length > 0 && (
                      <ul className="mt-3 space-y-2.5 list-none pl-0">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="relative pl-4 text-[0.93rem] text-[var(--ink-secondary)] leading-[1.65]"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-[0.62rem] w-1.5 h-[1px] bg-[var(--accent-ion)]"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Education Ledger */}
          <div className="mt-14">
            <h3 className="font-telemetry text-xs tracking-[0.14em] uppercase text-[var(--accent-solar)] mb-4">
              Education
            </h3>
            <div className="hairline-t" data-reveal-group>
              {educationItems.map((item) => (
                <article
                  key={`${item.company}-${item.year}`}
                  data-reveal-item
                  className="py-6 hairline-b grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-4">
                    <p className="font-telemetry text-[0.78rem] text-[var(--ink-muted)]">{item.year}</p>
                  </div>
                  <div className="md:col-span-8">
                    <h4 className="font-editorial text-xl text-[var(--ink-primary)]">{item.title}</h4>
                    <p className="mt-1 text-[0.92rem] text-[var(--ink-secondary)]">
                      {item.company}
                      {item.bullets[0] ? ` · ${item.bullets[0]}` : ''}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
