import type { MouseEvent } from 'react';

const STAGES = [
  { label: 'Intro', href: '#intro' },
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#engineering-focus' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Recognition', href: '#recognition' },
  { label: 'Contact', href: '#contact' },
];

interface StageHudProps {
  currentStage: number;
  onNavigate: (event: MouseEvent<HTMLElement>, hash: string) => void;
}

export default function StageHud({ currentStage, onNavigate }: StageHudProps) {
  return (
    <>
    <nav
      className="stage-hud fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 rounded-2xl border border-white/10 bg-[var(--bg)]/80 px-3 py-4 backdrop-blur-2xl xl:block"
      aria-label="Eight-stage page navigation"
    >
      <div className="absolute bottom-4 left-[10px] top-4 w-px bg-white/10">
        <span
          className="stage-hud-progress absolute left-0 top-0 block w-px bg-[var(--glacier-cyan)]/80"
          style={{ height: `${(currentStage / (STAGES.length - 1)) * 100}%` }}
        />
      </div>
      <ol className="relative flex flex-col gap-4">
        {STAGES.map((stage, index) => {
          const isCurrent = currentStage === index;
          const stageNum = String(index + 1).padStart(2, '0');
          return (
            <li key={stage.href}>
              <a
                href={stage.href}
                onClick={(event) => onNavigate(event, stage.href)}
                aria-label={`${stageNum}: ${stage.label}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`group flex min-h-7 items-center gap-3 rounded-full px-2 transition-colors ${
                  isCurrent ? 'text-[var(--text-main)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                <span
                  className={`relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[9px] font-medium ${
                    isCurrent
                      ? 'border-[var(--glacier-cyan)]/60 bg-[var(--glacier-cyan)]/10 text-[var(--glacier-cyan)]'
                      : 'border-white/10 bg-white/5 text-[var(--text-secondary)] group-hover:border-white/30 group-hover:bg-white/10'
                  }`}
                  aria-hidden="true"
                >
                  {stageNum}
                </span>
                <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-200 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:opacity-100 font-body text-sm">
                  {stage.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
    <nav
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/10 bg-[var(--bg)]/90 px-4 py-2 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-2xl xl:hidden"
      aria-label="Mobile page stage navigation"
    >
      <a
        href={STAGES[currentStage]?.href}
        onClick={(event) => onNavigate(event, STAGES[currentStage]?.href)}
        className="flex min-h-11 items-center gap-3 rounded-full px-4"
      >
        <span className="font-mono text-[10px] font-semibold text-[var(--glacier-cyan)]">
          {String(currentStage + 1).padStart(2, '0')} / {String(STAGES.length).padStart(2, '0')}
        </span>
        <span className="min-w-24 text-sm font-semibold text-[var(--text-main)] font-body">
          {STAGES[currentStage]?.label}
        </span>
      </a>
    </nav>
    </>
  );
}
