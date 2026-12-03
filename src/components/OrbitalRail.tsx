import { useOrbitalStage } from '../context/OrbitalStageContext';

export function OrbitalRail() {
  const { stages, activeStage, activeStageMeta, navigateTo } = useOrbitalStage();

  return (
    <aside
      aria-label="Orbital stage progress"
      className="hidden xl:flex fixed right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 select-none"
    >
      <div
        className="font-telemetry text-[0.75rem] tracking-[0.14em] uppercase text-[var(--ink-muted)] flex items-center gap-1"
        data-testid="hud-stage-counter"
      >
        <span className="text-[var(--accent-solar)]">{activeStageMeta.index}</span>
        <span>/</span>
        <span>07</span>
      </div>

      <nav aria-label="Jump to orbital stage" className="flex flex-col items-end gap-1">
        {stages.map((stage) => {
          const active = stage.stageIndex === activeStage;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => navigateTo(stage.id)}
              aria-label={`Jump to stage ${stage.index}: ${stage.hudLabel}`}
              aria-current={active ? 'step' : undefined}
              className="group relative flex items-center justify-end py-1.5 pl-4 min-h-[28px] cursor-pointer"
            >
              <span
                className={`pointer-events-none mr-3 font-telemetry text-[0.75rem] tracking-[0.1em] uppercase transition-opacity duration-200 ${
                  active
                    ? 'opacity-95 text-[var(--accent-solar)]'
                    : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 text-[var(--ink-muted)]'
                }`}
              >
                {stage.hudLabel}
              </span>
              <span
                aria-hidden="true"
                className={`block h-[1px] transition-all duration-300 ${
                  active
                    ? 'w-6 bg-[var(--accent-solar)]'
                    : 'w-2.5 bg-[var(--line-strong)] group-hover:w-5 group-hover:bg-[var(--ink-secondary)]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
