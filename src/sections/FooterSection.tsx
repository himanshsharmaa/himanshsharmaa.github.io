import { ArrowUp } from 'lucide-react';
import { useOrbitalStage } from '../context/OrbitalStageContext';

export function FooterSection() {
  const { reducedMotion, activeStageMeta, returnToTop } = useOrbitalStage();

  return (
    <footer className="relative z-10 hairline-t bg-[#05070B]/90">
      <div className="orbital-frame py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.82rem] text-[var(--ink-muted)]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-[var(--ink-primary)] font-medium">Himansh Sharma</span>
          <span aria-hidden="true">·</span>
          <span>The Orbital Archive</span>
          <span aria-hidden="true">·</span>
          <span className="font-telemetry text-xs">© 2026</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-telemetry text-[0.7rem] tracking-[0.1em] uppercase" data-testid="footer-stage-status">
            Stage {activeStageMeta.index} / 07 · {reducedMotion ? 'Motion: Reduced' : 'Trajectory: Active'}
          </span>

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
