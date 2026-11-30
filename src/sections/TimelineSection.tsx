import { motion } from 'framer-motion';
import { useMemo, useState, type KeyboardEvent } from 'react';
import SectionHeading from '../components/SectionHeading';
import Container from '../components/Container';
import { timelineTabs } from '../data/timeline';

export default function TimelineSection() {
  const [activeTab, setActiveTab] = useState(timelineTabs[0].id);
  const currentTab = useMemo(() => timelineTabs.find((tab) => tab.id === activeTab) ?? timelineTabs[0], [activeTab]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % timelineTabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + timelineTabs.length) % timelineTabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = timelineTabs.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    const nextTab = timelineTabs[nextIndex];
    setActiveTab(nextTab.id);
    document.getElementById(`timeline-tab-${nextTab.id}`)?.focus();
  };

  return (
    <section id="experience" className="w-full bg-transparent py-24" aria-labelledby="experience-heading">
      <Container>
        <SectionHeading
          id="experience-heading"
          title="Work, education, and certifications"
          description="A concise timeline of hands-on roles, academic milestones, and certifications that shaped my product and engineering approach."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel mt-2 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full p-1.5"
          role="tablist"
          aria-label="Timeline categories"
        >
          {timelineTabs.map((tab) => (
            <motion.button
              key={tab.id}
              id={`timeline-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={tab.id === activeTab}
              aria-controls={tab.id === activeTab ? `timeline-panel-${tab.id}` : undefined}
              tabIndex={tab.id === activeTab ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, timelineTabs.indexOf(tab))}
              className={`relative rounded-full px-4 py-2 font-body text-xs font-semibold tracking-wide transition-colors sm:px-5 ${
                tab.id === activeTab ? 'text-main' : 'text-secondary hover:text-main'
              }`}
            >
              {tab.id === activeTab && (
                <motion.span
                  layoutId="timeline-tab-active"
                  className="absolute inset-0 rounded-full border border-glacier-cyan/30 bg-glacier-cyan/10 shadow-[0_0_20px_rgba(145,216,242,0.18)]"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          ))}
        </motion.div>

        <div className="mt-10 w-full" id={`timeline-panel-${currentTab.id}`} role="tabpanel" aria-labelledby={`timeline-tab-${currentTab.id}`}>
          <div className="relative flex flex-col gap-6 before:absolute before:bottom-4 before:left-[5px] before:top-4 before:w-px before:bg-gradient-to-b before:from-glacier-cyan/50 before:via-silver/15 before:to-transparent">
            {currentTab.items.map((item, index) => (
              <article
                key={`${currentTab.id}-${item.year}-${item.title}-${index}`}
                className="group relative w-full pl-6 sm:pl-9"
              >
                <span className="absolute left-[1px] top-2 h-2.5 w-2.5 rounded-full border border-glacier-cyan/60 bg-glacier-cyan shadow-[0_0_14px_rgba(145,216,242,0.35)] transition-colors duration-300 group-hover:bg-glacier-cyan/80" />
                <div className="glass-panel flex h-full w-full flex-col rounded-2xl p-5 text-left md:p-7">
                  <div className="mb-4 flex flex-col justify-between gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-center">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">{item.year}</span>
                    {item.company && <span className="font-body text-[11px] font-medium text-silver">{item.company}</span>}
                  </div>
                  <h3 className="mb-3 font-display text-2xl font-medium tracking-tight text-main">{item.title}</h3>
                  {item.bullets.length > 0 && (
                    <ul className="flex-grow space-y-2 font-body text-sm leading-relaxed text-silver">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-glacier-cyan/80" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
