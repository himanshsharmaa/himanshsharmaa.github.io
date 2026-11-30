import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import ProjectPreview from './ProjectPreview';

export interface Project {
  title: string;
  description: string;
  tech?: string[];
  liveUrl?: string;
  githubUrl?: string;
  subtitle: string;
  impact: string;
  stack: string[];
  demoUrl?: string | null;
}

export interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

export default function ProjectCard({ project, index, className }: ProjectCardProps) {
  const technologies = project.tech ?? project.stack;
  const liveUrl = project.liveUrl ?? project.demoUrl;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className={`glass-panel spotlight-surface group flex h-full flex-col rounded-2xl text-left ${className ?? ''}`}
    >
      <div className="relative z-10 flex flex-col p-6">
        {/* Project number + title first */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-text-secondary/70">
              {project.subtitle}
            </span>
            <h3 className="font-display text-2xl font-medium tracking-tight text-text-main">{project.title}</h3>
          </div>
          <span className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-glacier-cyan">
            0{index + 1}
          </span>
        </div>

        {/* Resume-grounded project summary and evidence */}
        <div className="flex-grow space-y-4 font-body text-sm leading-relaxed text-text-secondary">
          <div className="space-y-1">
            <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-text-secondary/70">Summary</span>
            <p>{project.description}</p>
          </div>
          <div className="space-y-1">
            <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-text-secondary/70">Evidence</span>
            <span className="inline-flex max-w-full rounded-full border border-glacier-cyan/20 bg-glacier-cyan/[0.06] px-3 py-1 font-mono text-[10px] font-medium tracking-wide text-glacier-cyan">
              {project.impact}
            </span>
          </div>
        </div>

        {/* Technology badges */}
        <div className="mt-2 flex flex-wrap items-center justify-start gap-2 pt-2 border-t border-glacier-cyan/10">
          {technologies.map((tech: string, i: number) => (
            <span key={`${tech}-${i}`} className="whitespace-nowrap rounded-md border border-glacier-cyan/15 bg-deep-space/50 px-2.5 py-1 font-mono text-[11px] font-medium text-silver transition-colors hover:border-glacier-cyan/40 hover:text-glacier-cyan">
              {tech}
            </span>
          ))}
        </div>

        {/* Action icons */}
        <div className="mt-4 flex items-center gap-4 border-t border-glacier-cyan/10 pt-4">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-text-main transition-colors hover:text-glacier-cyan">
              Live Demo <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-text-secondary transition-colors hover:text-glacier-cyan">
              GitHub <FiGithub className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Preview panel at bottom */}
      <div className="relative z-10 overflow-hidden border-t border-glacier-cyan/10 h-48 w-full shrink-0">
        <ProjectPreview projectTitle={project.title} />
      </div>
    </motion.article>
  );
}