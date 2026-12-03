import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectFilters, projects, type ProjectCategory } from '../data/projects';
import { ProjectVisualPlate } from '../components/ProjectVisualPlate';
import { StageEyebrow } from '../components/StageEyebrow';
import { useOrbitalStage } from '../context/OrbitalStageContext';

export function ProjectsSection() {
  const { activeProjectId, setActiveProjectId, reducedMotion } = useOrbitalStage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [expandedSpec, setExpandedSpec] = useState<boolean>(false);
  const detailStageRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const el = detailStageRef.current;
    if (!el || reducedMotion) return;
    gsap.fromTo(
      el,
      { opacity: 0.12, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    );
  }, [activeProjectId, reducedMotion]);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeIndex = useMemo(() => {
    const idx = visibleProjects.findIndex((p) => p.id === activeProjectId);
    return idx >= 0 ? idx : 0;
  }, [visibleProjects, activeProjectId]);

  const activeProject = visibleProjects[activeIndex] ?? projects[0];

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    const nextList = category === 'all' ? projects : projects.filter((p) => p.category === category);
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeProjectId)) {
      setActiveProjectId(nextList[0].id);
    }
    setExpandedSpec(false);
  };

  const stepProject = (delta: number) => {
    if (visibleProjects.length <= 1) return;
    const nextIdx = (activeIndex + delta + visibleProjects.length) % visibleProjects.length;
    setActiveProjectId(visibleProjects[nextIdx].id);
    setExpandedSpec(false);
  };

  // Parabolic orbital curve offsets along the spatial archive bar (desktop aesthetic)
  const arcOffsets = ['lg:translate-y-2', 'lg:translate-y-0', 'lg:translate-y-0', 'lg:translate-y-2'];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 py-24 sm:py-32"
    >
      <div className="orbital-frame">
        {/* Archive Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 hairline-b" data-reveal>
          <div>
            <StageEyebrow stageId="projects" className="mb-4" />
            <h2
              id="projects-heading"
              className="font-editorial text-[length:var(--text-h2)] leading-[1.08] text-[var(--ink-primary)]"
            >
              Selected Systems
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by engineering category"
            className="flex flex-wrap items-center gap-2 sm:gap-5"
          >
            {projectFilters.map((filter) => {
              const selected = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(filter.id)}
                  className={`relative min-h-[44px] px-2 text-[0.875rem] cursor-pointer ${
                    selected
                      ? 'text-[var(--accent-solar)] font-medium'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {filter.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-2 right-2 bottom-2 h-[1px] bg-[var(--accent-solar)] transition-transform duration-300 origin-left ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Spatial Curved Orbital Trajectory Ribbon — full-title selector nodes along elliptical arc */}
        <div className="relative pt-6 pb-8 hairline-b">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 64"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-14 pointer-events-none"
          >
            <path
              d="M 20 52 Q 600 -10 1180 52"
              fill="none"
              stroke="rgba(218, 229, 240, 0.18)"
              strokeWidth="1"
            />
          </svg>

          <div
            data-reveal-group
            className="relative lg:-mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                stepProject(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                stepProject(-1);
              }
            }}
          >
            {visibleProjects.map((project, idx) => {
              const isCurrent = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-reveal-item
                  onClick={() => {
                    setActiveProjectId(project.id);
                    setExpandedSpec(false);
                  }}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`group flex flex-col justify-between text-left py-3 px-1.5 min-h-[96px] border-b transition-all duration-300 cursor-pointer ${
                    arcOffsets[idx % arcOffsets.length]
                  } ${
                    isCurrent
                      ? 'border-[var(--accent-solar)] opacity-100'
                      : 'border-[var(--line-hair)] opacity-70 hover:opacity-100 hover:border-[var(--line-strong)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-telemetry text-[0.75rem] tracking-[0.12em] uppercase">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full transition-colors ${
                            isCurrent
                              ? 'bg-[var(--accent-solar)] shadow-[0_0_8px_rgba(212,175,122,0.85)]'
                              : 'bg-[var(--line-strong)] group-hover:bg-[var(--ink-secondary)]'
                          }`}
                        />
                        <span className={isCurrent ? 'text-[var(--accent-solar)]' : 'text-[var(--ink-muted)]'}>
                          {project.code}
                        </span>
                      </span>
                      <span className="text-[var(--ink-muted)]">{project.year}</span>
                    </div>
                    <div className="mt-2 font-editorial text-[1.15rem] xl:text-[1.22rem] leading-[1.24] text-[var(--ink-primary)] group-hover:text-[var(--accent-solar)]">
                      {project.title}
                    </div>
                  </div>
                  <div className="mt-2 text-xs leading-snug text-[var(--ink-muted)]">{project.impact}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Archival Display Stage */}
        <div
          ref={detailStageRef}
          key={activeProject.id}
          className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-7">
            <div data-parallax>
              <ProjectVisualPlate project={activeProject} />
            </div>

            {/* Trajectory controls & position status */}
            <div className="mt-4 flex items-center justify-between">
              <span className="font-telemetry text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                Archive Item {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleProjects.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous project in orbital archive"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[var(--line-hair)] text-[var(--ink-secondary)] hover:border-[var(--accent-solar)] hover:text-[var(--accent-solar)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  aria-label="Next project in orbital archive"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[var(--line-hair)] text-[var(--ink-secondary)] hover:border-[var(--accent-solar)] hover:text-[var(--accent-solar)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 orbital-plate rounded-sm p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 font-telemetry text-xs tracking-[0.12em] uppercase text-[var(--accent-solar)]">
                <span>{activeProject.code}</span>
                <span className="text-[var(--ink-muted)]">·</span>
                <span className="text-[var(--ink-muted)]">{activeProject.categoryLabel}</span>
              </div>

              <h3 className="mt-3 font-editorial text-3xl sm:text-4xl text-[var(--ink-primary)] leading-tight">
                {activeProject.title}
              </h3>
              <p className="mt-1.5 text-[0.95rem] text-[var(--ink-muted)]">{activeProject.subtitle}</p>

              <p className="mt-4 text-[0.95rem] text-[var(--ink-secondary)] leading-[1.65]">
                {activeProject.description}
              </p>

              <dl className="mt-5 pt-4 hairline-t space-y-3.5 text-[0.9rem]">
                <div>
                  <dt className="font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--accent-ion)]">
                    Problem
                  </dt>
                  <dd className="mt-1 text-[var(--ink-secondary)] leading-[1.55]">{activeProject.problem}</dd>
                </div>
                <div className="pt-3 hairline-t">
                  <dt className="font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--accent-solar)]">
                    Solution
                  </dt>
                  <dd className="mt-1 text-[var(--ink-secondary)] leading-[1.55]">{activeProject.solution}</dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 hairline-t flex items-baseline justify-between gap-4">
                <span className="font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                  Verified Outcome
                </span>
                <span className="text-sm font-medium text-[var(--accent-solar)] text-right">
                  {activeProject.impact}
                </span>
              </div>

              <div className="mt-4 pt-4 hairline-t">
                <span className="block font-telemetry text-[0.75rem] tracking-[0.12em] uppercase text-[var(--ink-muted)] mb-2">
                  Technologies
                </span>
                <p className="text-[0.9rem] text-[var(--ink-primary)] leading-relaxed">
                  {activeProject.stack.join(' · ')}
                </p>
              </div>

              {/* Expandable technical architecture layers */}
              <div className="mt-4 pt-4 hairline-t">
                <button
                  type="button"
                  onClick={() => setExpandedSpec((prev) => !prev)}
                  aria-expanded={expandedSpec}
                  className="flex w-full items-center justify-between min-h-[44px] text-left text-sm text-[var(--ink-primary)] hover:text-[var(--accent-solar)] cursor-pointer"
                >
                  <span className="font-medium">Technical Architecture · Pipeline Layers</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${expandedSpec ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {expandedSpec && (
                  <ol className="mt-2.5 space-y-2 pb-2 pl-0 list-none">
                    {activeProject.architectureNodes.map((node, i) => (
                      <li key={node} className="flex items-baseline gap-3 text-sm text-[var(--ink-secondary)]">
                        <span className="font-telemetry text-xs text-[var(--accent-ion)]">
                          0{i + 1}
                        </span>
                        <span>{node}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>

            {activeProject.githubUrl ? (
              <div className="mt-6 pt-4 hairline-t">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-secondary w-full sm:w-auto justify-between"
                >
                  <span>Inspect Source on GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <div className="mt-6 pt-4 hairline-t flex items-center justify-between text-xs font-telemetry text-[var(--ink-muted)]">
                <span>Links &amp; Repository</span>
                <span>Available on Technical Walkthrough</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
