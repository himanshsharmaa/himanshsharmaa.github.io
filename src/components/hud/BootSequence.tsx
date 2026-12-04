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

const MIN_RAMP_MS = 850;
const IRIS_DURATION_MS = 950;
const SAFETY_ASSET_TIMEOUT_MS = 2400;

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
      const minRampRatio = Math.min(1, elapsed / MIN_RAMP_MS);

      const hasStartedLoading = total > 0 || loaded > 0;
      const webglAssetsLoaded =
        !webglSupported ||
        (canvasReady && ((hasStartedLoading && !active && loaded >= total) || progress >= 100)) ||
        elapsed >= SAFETY_ASSET_TIMEOUT_MS;

      const rawProgress = webglAssetsLoaded ? 100 : Math.max(progress || 0, minRampRatio * 86);
      const clampedTarget = webglAssetsLoaded && elapsed >= MIN_RAMP_MS
        ? 100
        : Math.min(98, rawProgress * minRampRatio + (webglAssetsLoaded ? minRampRatio * 98 : 0));

      const nextVal = Math.min(100, Math.round(webglAssetsLoaded && elapsed >= MIN_RAMP_MS ? 100 : clampedTarget));
      setDisplayPct((prev) => Math.max(prev, nextVal));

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
  }, [active, progress, loaded, total, canvasReady, webglSupported, reducedMotion, onIrisStart]);

  useEffect(() => {
    if (!irisStarted || reducedMotion) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, IRIS_DURATION_MS + 40);
    return () => window.clearTimeout(doneTimer);
  }, [irisStarted, reducedMotion, onComplete]);

  if (reducedMotion) return null;

  const formattedPct = String(displayPct).padStart(2, '0');

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-10 flex flex-col items-center justify-center bg-[#050608] pointer-events-none select-none transition-opacity duration-300 ${
        irisStarted ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Concentric 1px orbital SVG reticle */}
      <div className="relative flex items-center justify-center w-40 h-40">
        <svg viewBox="0 0 160 160" className="w-full h-full">
          <circle
            cx="80"
            cy="80"
            r="74"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1"
          />
          <circle
            cx="80"
            cy="80"
            r="56"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1"
            strokeDasharray="6 6"
            className="origin-center animate-[spin_9s_linear_infinite]"
          />
          <circle
            cx="80"
            cy="80"
            r="34"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
        </svg>
        <span className="absolute w-1.5 h-1.5 rounded-full bg-[#F8FAFC]" />
      </div>

      <div className="mt-6 flex items-center gap-4 tabular-mono text-xs text-[#94A3B8]">
        <span>HS // ORBITAL TELEMETRY</span>
        <span className="text-[#F8FAFC]">{formattedPct}%</span>
      </div>

      {/* Live 1px hairline progress track */}
      <div className="mt-3 w-48 h-px bg-white/10 overflow-hidden">
        <div
          className="h-full bg-[#F8FAFC] transition-[width] duration-100 ease-out"
          style={{ width: `${displayPct}%` }}
        />
      </div>
    </div>
  );
}
