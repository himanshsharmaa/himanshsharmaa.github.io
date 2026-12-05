import { useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';

interface BootSequenceProps {
  reducedMotion: boolean;
  canvasReady: boolean;
  webglSupported: boolean;
  irisStarted: boolean;
  onIrisStart: () => void;
  onComplete: () => void;
}

const MIN_RAMP_MS = 1600;
const IRIS_DURATION_MS = 1100;
const SAFETY_ASSET_TIMEOUT_MS = 2800;

const TELEMETRY_STEPS = [
  { code: '[01]', text: 'COMPILING EARTH TERMINATOR SHADER', threshold: 0 },
  { code: '[02]', text: 'CALIBRATING ORBITAL SPLINE', threshold: 45 },
  { code: '[03]', text: 'TELEMETRY READY', threshold: 88 },
] as const;

export function BootSequence({
  reducedMotion,
  canvasReady,
  webglSupported,
  irisStarted,
  onIrisStart,
  onComplete,
}: BootSequenceProps) {
  const { active, progress, loaded, total } = useProgress();
  const [displayPct, setDisplayPct] = useState(0);
  const mountTimeRef = useRef<number>(typeof performance !== 'undefined' ? performance.now() : 0);
  const irisTriggeredRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      onIrisStart();
      onComplete();
      return;
    }

    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - mountTimeRef.current;
      const rampRatio = Math.min(1, elapsed / MIN_RAMP_MS);

      const hasStartedLoading = total > 0 || loaded > 0;
      const webglAssetsLoaded =
        !webglSupported ||
        (canvasReady && ((hasStartedLoading && !active && loaded >= total) || progress >= 100)) ||
        elapsed >= SAFETY_ASSET_TIMEOUT_MS;

      // Deterministic 1.6s smooth ramp capped strictly by asset readiness until both complete
      const easedRamp = 1 - Math.pow(1 - rampRatio, 2.2);
      const assetCap = webglAssetsLoaded ? 100 : Math.min(92, Math.max(progress || 0, easedRamp * 88));
      const targetPct = Math.round(easedRamp * assetCap);

      setDisplayPct((prev) => Math.max(prev, Math.min(100, targetPct)));

      if (webglAssetsLoaded && elapsed >= MIN_RAMP_MS && !irisTriggeredRef.current) {
        irisTriggeredRef.current = true;
        setDisplayPct(100);
        onIrisStart();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, progress, loaded, total, canvasReady, webglSupported, reducedMotion, onIrisStart, onComplete]);

  useEffect(() => {
    if (!irisStarted || reducedMotion) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, IRIS_DURATION_MS + 40);
    return () => window.clearTimeout(doneTimer);
  }, [irisStarted, reducedMotion, onComplete]);

  if (reducedMotion) return null;

  const formattedPct = String(displayPct).padStart(2, '0');
  const activeStep =
    displayPct >= 88
      ? TELEMETRY_STEPS[2]
      : displayPct >= 45
      ? TELEMETRY_STEPS[1]
      : TELEMETRY_STEPS[0];

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-10 flex flex-col items-center justify-center bg-[#050608] pointer-events-none select-none transition-opacity duration-500 ${
        irisStarted ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Concentric rotating 1px rgba(255,255,255,0.12) SVG orbital rings */}
      <div className="relative flex items-center justify-center w-44 h-44">
        <svg viewBox="0 0 180 180" className="w-full h-full">
          <circle
            cx="90"
            cy="90"
            r="84"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="10 6"
            className="origin-center animate-[spin_14s_linear_infinite]"
          />
          <circle
            cx="90"
            cy="90"
            r="64"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="origin-center animate-[spin_9s_linear_infinite_reverse]"
          />
          <circle
            cx="90"
            cy="90"
            r="40"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
        </svg>
        <span className="absolute w-1.5 h-1.5 rounded-full bg-[#F8FAFC]" />
      </div>

      <div className="mt-6 flex items-center gap-5 tabular-mono text-xs text-[#94A3B8]">
        <span>HS // ORBITAL TELEMETRY</span>
        <span className="text-[#F8FAFC]">{formattedPct}%</span>
      </div>

      {/* Live 1px white hairline progress bar */}
      <div className="mt-3 w-56 h-px bg-white/10 overflow-hidden">
        <div
          className="h-full bg-[#F8FAFC]"
          style={{ width: `${displayPct}%` }}
        />
      </div>

      {/* Live module boot status readout */}
      <div className="mt-4 tabular-mono text-[11px] text-[#94A3B8] tracking-[0.08em]">
        {activeStep.code} {activeStep.text}
      </div>
    </div>
  );
}
