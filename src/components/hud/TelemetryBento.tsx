import { useState, type MouseEvent } from 'react';
import { CAPABILITIES, KPI_METRICS, PROFILE } from '@/data/portfolio';

function handleSpotlightMove(e: MouseEvent<HTMLDivElement>) {
  const cards = e.currentTarget.querySelectorAll<HTMLElement>('.spotlight-card');
  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
}

export function TelemetryBento() {
  const [activeCap, setActiveCap] = useState<number>(0);

  return (
    <section
      id="nebula"
      data-sector-index="1"
      className="relative min-h-[110vh] flex items-center py-28 px-6 sm:px-10 lg:pl-20 xl:pl-28"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-8">
          <div className="inline-block border border-white/12 rounded-sm px-2.5 py-1 tabular-mono text-xs text-[#94A3B8] mb-3">
            [ SIGNAL: ACTIVE // TELEMETRY ]
          </div>
          <h2 className="display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC]">
            SYSTEM CAPABILITIES
          </h2>
        </div>

        <div
          onMouseMove={handleSpotlightMove}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: About Bio + 2x2 Verified KPI Counters */}
          <div className="lg:col-span-5 space-y-5">
            <div className="spotlight-card rounded-lg p-6">
              <div className="tabular-mono text-xs text-[#8595AA] mb-2">
                // PROFILE BRIEF
              </div>
              <p className="text-[15px] leading-[1.65] text-[#94A3B8]">
                {PROFILE.aboutBio}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {KPI_METRICS.map((kpi) => (
                <div key={kpi.label} className="spotlight-card rounded-lg p-4">
                  <div className="font-display font-semibold text-2xl sm:text-3xl text-[#F8FAFC] tabular-nums">
                    {kpi.value}
                  </div>
                  <div className="mt-1.5 tabular-mono text-xs text-[#94A3B8] leading-snug">
                    {kpi.label}
                  </div>
                  {kpi.note && (
                    <div className="mt-1 text-xs text-[#8595AA] leading-tight">
                      {kpi.note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Capabilities System */}
          <div className="lg:col-span-7 spotlight-card rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <span className="tabular-mono text-xs text-[#F8FAFC]">
                // CAPABILITIES SYSTEM
              </span>
              <span className="tabular-mono text-xs text-[#8595AA]">
                04 MODULES
              </span>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {CAPABILITIES.map((cap, idx) => {
                const isOpen = activeCap === idx;
                return (
                  <button
                    key={cap.code}
                    type="button"
                    onClick={() => setActiveCap(idx)}
                    aria-expanded={isOpen}
                    className={`w-full text-left px-6 py-5 transition-colors ${
                      isOpen ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span className="tabular-mono text-xs text-[#8595AA]">
                          {cap.code}
                        </span>
                        <span className="font-display text-lg sm:text-xl font-medium text-[#F8FAFC]">
                          {cap.title}
                        </span>
                      </div>
                      <span className="tabular-mono text-xs text-[#94A3B8]">
                        {cap.subtitle}
                      </span>
                    </div>

                    {isOpen && (
                      <div className="mt-3 pl-0 sm:pl-7 space-y-3">
                        <p className="text-sm leading-[1.6] text-[#94A3B8]">
                          {cap.summary}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {cap.stack.map((tech) => (
                            <span
                              key={tech}
                              className="tabular-mono text-xs text-[#94A3B8]"
                            >
                              [ {tech.toUpperCase()} ]
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
