import { useMemo, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { MaskedReveal } from '@/components/hud/MaskedReveal';
import { FLIGHT_LOG, SKILL_GROUPS } from '@/data/portfolio';

type FilterTab = 'all' | 'experience' | 'education' | 'certifications';

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'ALL RECORDS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
];

export function FlightLog({ reducedMotion }: { reducedMotion: boolean }) {
  const [tab, setTab] = useState<FilterTab>('experience');

  const entries = useMemo(() => {
    if (tab === 'all') return FLIGHT_LOG;
    return FLIGHT_LOG.filter((e) => e.category === tab);
  }, [tab]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const cards = e.currentTarget.querySelectorAll<HTMLElement>('.spotlight-card');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  }

  const cardReveal = (idx: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28, scale: 0.97 },
          whileInView: { opacity: 1, y: 0, scale: 1 },
          viewport: { once: true, amount: 0.2 as const },
          transition: {
            duration: 0.65,
            delay: idx * 0.075,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="mars"
      data-sector-index="3"
      className="relative min-h-[115vh] flex items-center pt-28 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Right-weighted column on large viewports so Mars & silver trajectory stay clear on the left */}
        <div className="lg:ml-auto lg:w-[70%]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <MaskedReveal reducedMotion={reducedMotion}>
              <div className="inline-block border border-white/15 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3">
                SECTOR 04 // MARS TRAJECTORY
              </div>
              <h2 className="display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]">
                FLIGHT LOG &amp; STACK
              </h2>
            </MaskedReveal>

            <div className="flex flex-wrap items-center gap-4 border-b border-white/[0.08] pb-1">
              {TABS.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`interactive-row scroll-mt-24 relative pb-2 tabular-mono text-xs ${
                      active ? 'text-[#F8FAFC]' : 'text-[#8595AA] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active &&
                      (reducedMotion ? (
                        <span className="absolute left-0 right-0 -bottom-px h-px bg-[#F8FAFC]" />
                      ) : (
                        <motion.span
                          layoutId="flightlog-tab-underline"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute left-0 right-0 -bottom-px h-px bg-[#F8FAFC]"
                        />
                      ))}
                  </button>
                );
              })}
            </div>
          </div>

          <div onMouseMove={handleMouseMove} className="space-y-4">
            {/* Timeline Log Entries */}
            <motion.div {...cardReveal(0)} className="spotlight-card rounded-lg overflow-hidden">
              <div key={tab} className="divide-y divide-white/[0.08]">
                {entries.map((entry, idx) => (
                  <motion.div
                    key={entry.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.42,
                      delay: reducedMotion ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="interactive-row p-4 sm:p-5 hover:bg-white/[0.02]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-medium text-[#F8FAFC]">
                          {entry.org}
                          <span className="text-[#94A3B8] font-normal"> — {entry.role}</span>
                        </h3>
                      </div>
                      <div className="tabular-mono text-xs text-[#94A3B8]">
                        {entry.period}
                        {entry.mode ? ` · ${entry.mode}` : ''}
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm leading-[1.5] text-[#94A3B8]">
                      {entry.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1">
                      {entry.tags.map((t) => (
                        <span key={t} className="tabular-mono text-xs text-[#8595AA]">
                          [ {t} ]
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tech Stack Matrix */}
            <motion.div {...cardReveal(1)} className="spotlight-card rounded-lg p-5 sm:p-6">
              <div className="tabular-mono text-xs text-[#F8FAFC] mb-4">
                // TECH STACK MATRIX
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category} className="border-t border-white/[0.08] pt-3">
                    <div className="tabular-mono text-xs text-[#94A3B8] mb-2">
                      {group.category}
                    </div>
                    <p className="text-sm text-[#F8FAFC]/90 leading-relaxed">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
