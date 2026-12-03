import { skillGroups } from '../data/skills';
import { StageEyebrow } from '../components/StageEyebrow';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="orbital-frame">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 hairline-b" data-reveal>
          <div className="lg:col-span-6">
            <StageEyebrow stageId="skills" className="mb-4" />
            <h2
              id="skills-heading"
              className="font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]"
            >
              Technical Instrumentation
            </h2>
          </div>
          <div className="lg:col-span-6 lg:self-end">
            <p className="text-[length:var(--text-body)] text-[var(--ink-secondary)] leading-[1.65] max-w-[52ch]">
              Production tools spanning model fine-tuning, conversational AI orchestration, low-level languages, and
              full-stack cloud delivery.
            </p>
          </div>
        </div>

        <div data-reveal-group>
          {skillGroups.map((group, idx) => (
            <div
              key={group.title}
              data-reveal-item
              className="py-8 hairline-b grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-telemetry text-xs tracking-[0.14em] text-[var(--accent-solar)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-editorial text-2xl text-[var(--ink-primary)]">{group.title}</h3>
              </div>

              <ul className="md:col-span-8 flex flex-wrap gap-x-6 gap-y-2.5 list-none pl-0">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-[0.98rem] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors flex items-center gap-2"
                  >
                    <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[var(--accent-ion)] opacity-75" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
