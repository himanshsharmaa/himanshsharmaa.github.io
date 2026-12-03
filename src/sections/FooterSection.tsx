import { ArrowUp } from 'lucide-react';
import { useOrbitalStage } from '../context/OrbitalStageContext';

export function FooterSection() {
  const { reducedMotion, toggleReducedMotion, activeStageMeta, returnToTop } = useOrbitalStage();

  return (
    <footer className="relative z-10 hairline-t orbital-footer-surface">
      <div className="orbital-frame py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.82rem] text-[var(--ink-muted)]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-[var(--ink-primary)] font-medium">Himansh Sharma</span>
          <span aria-hidden="true">·</span>
          <span>The Orbital Archive</span>
          <span aria-hidden="true">·</span>
          <span className="font-telemetry text-xs">© 2026</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={!reducedMotion}
            title="Toggle orbital motion and smooth-wheel trajectory"
            data-testid="footer-stage-status"
            className="inline-flex items-center min-h-[44px] font-telemetry text-[0.75rem] tracking-[0.1em] uppercase text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] cursor-pointer"
          >
            Stage {activeStageMeta.index} / 07 · {reducedMotion ? 'Motion: Reduced' : 'Trajectory: Active'}
          </button>

          <button
            type="button"
            onClick={returnToTop}
            className="inline-flex items-center gap-1.5 min-h-[44px] text-[var(--ink-secondary)] hover:text-[var(--accent-solar)] cursor-pointer"
          >
            <span>Return to Zenith</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
