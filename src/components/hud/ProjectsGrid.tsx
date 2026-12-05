import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MaskedReveal } from '@/components/hud/MaskedReveal';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import type { SpaceTelemetryRef } from '@/components/space/spaceState';

interface ProjectsGridProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
}

function ProjectMicroVisual({ visual }: { visual: ProjectItem['visual'] }) {
  if (visual === 'waveform') {
    return (
      <svg
        viewBox="0 0 112 60"
        className="w-28 h-14 shrink-0 text-[#94A3B8]"
        aria-hidden="true"
      >
        <rect x="0.5" y="0.5" width="111" height="59" rx="3" fill="none" stroke="rgba(255,255,255,0.08)" />
        <path
          d="M 8 34 Q 20 14, 32 34 T 56 30 T 80 36 T 104 26"
          fill="none"
          stroke="#F8FAFC"
          strokeOpacity="0.82"
          strokeWidth="1.2"
        />
        <path
          d="M 8 38 Q 22 22, 36 38 T 64 26 T 90 40 L 104 34"
          fill="none"
          stroke="#94A3B8"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line x1="8" y1="47" x2="104" y2="47" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
      </svg>
    );
  }

  if (visual === 'route') {
    return (
      <svg
        viewBox="0 0 112 60"
        className="w-28 h-14 shrink-0 text-[#94A3B8]"
        aria-hidden="true"
      >
        <rect x="0.5" y="0.5" width="111" height="59" rx="3" fill="none" stroke="rgba(255,255,255,0.08)" />
        <path
          d="M 14 44 L 36 30 L 62 34 L 96 16"
          fill="none"
          stroke="#F8FAFC"
          strokeOpacity="0.75"
          strokeWidth="1.15"
        />
        <path
          d="M 22 18 L 62 34 L 84 46"
          fill="none"
          stroke="#94A3B8"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="2 2"
        />
        <circle cx="36" cy="30" r="2.2" fill="#F8FAFC" />
        <circle cx="62" cy="34" r="2.2" fill="#F8FAFC" />
        <circle cx="96" cy="16" r="2.2" fill="#94A3B8" />
      </svg>
    );
  }

  if (visual === 'sphere') {
    return (
      <svg
        viewBox="0 0 112 60"
        className="w-28 h-14 shrink-0 text-[#94A3B8]"
        aria-hidden="true"
      >
        <circle cx="56" cy="30" r="22" fill="none" stroke="rgba(248,250,252,0.45)" strokeWidth="1" />
        <ellipse cx="56" cy="30" rx="22" ry="9" fill="none" stroke="rgba(148,163,184,0.4)" strokeWidth="0.8" />
        <ellipse cx="56" cy="30" rx="9" ry="22" fill="none" stroke="rgba(148,163,184,0.4)" strokeWidth="0.8" />
        <ellipse
          cx="56"
          cy="30"
          rx="22"
          ry="15"
          transform="rotate(-24 56 30)"
          fill="none"
          stroke="rgba(248,250,252,0.22)"
          strokeWidth="0.8"
        />
      </svg>
    );
  }

  // Examify +70% efficiency chart
  return (
    <svg
      viewBox="0 0 112 60"
      className="w-28 h-14 shrink-0 text-[#94A3B8]"
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="111" height="59" rx="3" fill="none" stroke="rgba(255,255,255,0.08)" />
      <text
        x="102"
        y="14"
        textAnchor="end"
        fill="#F8FAFC"
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
      >
        +70%
      </text>
      <path
        d="M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18 L 102 52 L 10 52 Z"
        fill="rgba(248,250,252,0.09)"
      />
      <path
        d="M 10 48 L 28 42 L 46 36 L 64 26 L 82 29 L 102 18"
        fill="none"
        stroke="#F8FAFC"
        strokeOpacity="0.82"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ProjectsGrid({ telemetryRef, reducedMotion }: ProjectsGridProps) {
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
      id="saturn"
      data-sector-index="2"
      className="relative min-h-[115vh] flex items-center pt-28 pb-32 px-6 sm:px-10 lg:pl-20 xl:pl-28 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Leave right 32% clear on desktop so 26.7deg Saturn stays visible just like sector-03.png */}
        <div className="lg:w-[68%] xl:w-[66%]">
          <MaskedReveal reducedMotion={reducedMotion} className="mb-5">
            <div className="inline-block border border-white/15 rounded-sm px-2.5 py-0.5 tabular-mono text-xs text-[#94A3B8] mb-2">
              SELECTED WORK (4)
            </div>
            <h2 className="display-title font-semibold text-3xl sm:text-5xl text-[#F8FAFC] tracking-tight">
              PROJECTS
            </h2>
          </MaskedReveal>

          <div
            onMouseMove={handleMouseMove}
            className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
          >
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                {...cardReveal(idx)}
                onMouseEnter={() => {
                  telemetryRef.current.hoveredProjectIndex = idx;
                }}
                onMouseLeave={() => {
                  telemetryRef.current.hoveredProjectIndex = null;
                }}
                onFocus={() => {
                  telemetryRef.current.hoveredProjectIndex = idx;
                }}
                onBlur={() => {
                  telemetryRef.current.hoveredProjectIndex = null;
                }}
                className="spotlight-card rounded-md p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-medium text-lg sm:text-xl text-[#F8FAFC]">
                      {project.name}
                    </h3>
                    <span className="tabular-mono text-[11px] text-[#94A3B8] text-right">
                      {project.tagline}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="tabular-mono text-[11px] text-[#8595AA]">
                        PROBLEM / SOLUTION / IMPACT
                      </div>
                      <p className="text-[13px] leading-[1.45] text-[#94A3B8]">
                        {project.solution} <span className="text-[#F8FAFC]">{project.impact}</span>
                      </p>
                    </div>
                    <ProjectMicroVisual visual={project.visual} />
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="tabular-mono text-[11px] text-[#94A3B8]"
                      >
                        [ {tag} ]
                      </span>
                    ))}
                  </div>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 tabular-mono text-xs text-[#F8FAFC] hover:underline underline-offset-4"
                    >
                      <span>REPO</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="tabular-mono text-xs text-[#8595AA]">
                      {project.status}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
