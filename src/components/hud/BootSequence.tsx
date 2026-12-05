import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useProgress } from '@react-three/drei';

interface BootSequenceProps {
  reducedMotion: boolean;
  canvasReady: boolean;
  webglSupported: boolean;
  irisStarted: boolean;
  onIrisStart: () => void;
  onComplete: () => void;
  onUnlockAudio?: () => void;
}

const MIN_RAMP_MS = 1350;
const IRIS_DURATION_MS = 1200;
const SAFETY_ASSET_TIMEOUT_MS = 2800;

const TELEMETRY_STEPS = [
  { code: '[01]', text: 'COMPILING EARTH TERMINATOR SHADER', threshold: 0 },
  { code: '[02]', text: 'CALIBRATING ORBITAL SPLINE & AUDIO', threshold: 45 },
  { code: '[03]', text: 'OPENING SCENE APERTURE', threshold: 88 },
] as const;

export function BootSequence({
  reducedMotion,
  canvasReady,
  webglSupported,
  irisStarted,
  onIrisStart,
  onComplete,
  onUnlockAudio,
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

      // Deterministic smooth ramp gated on Earth shader & texture readiness
      const easedRamp = 1 - Math.pow(1 - rampRatio, 2.2);
      const assetCap = webglAssetsLoaded
        ? 100
        : Math.min(92, Math.max(progress || 0, easedRamp * 88));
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
  }, [
    active,
    progress,
    loaded,
    total,
    canvasReady,
    webglSupported,
    reducedMotion,
    onIrisStart,
    onComplete,
  ]);

  useEffect(() => {
    if (!irisStarted || reducedMotion) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, IRIS_DURATION_MS + 60);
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
      onClick={() => onUnlockAudio?.()}
      className={`fixed inset-0 z-50 overflow-hidden select-none ${
        irisStarted ? 'pointer-events-none' : 'pointer-events-auto cursor-pointer'
      }`}
    >
      {/* Top horizontal cinema shutter mask with crisp 1px lower aperture edge */}
      <motion.div
        initial={{ y: '0%' }}
        animate={irisStarted ? { y: '-100%' } : { y: '0%' }}
        transition={{
          duration: 1.15,
          delay: 0.08,
          ease: [0.77, 0, 0.175, 1],
        }}
        className="absolute top-0 inset-x-0 h-1/2 bg-[#050608] border-b border-white/[0.16] will-change-transform"
      />

      {/* Bottom horizontal cinema shutter mask with crisp 1px upper aperture edge */}
      <motion.div
        initial={{ y: '0%' }}
        animate={irisStarted ? { y: '100%' } : { y: '0%' }}
        transition={{
          duration: 1.15,
          delay: 0.08,
          ease: [0.77, 0, 0.175, 1],
        }}
        className="absolute bottom-0 inset-x-0 h-1/2 bg-[#050608] border-t border-white/[0.16] will-change-transform"
      />

      {/* Center horizon razor line splitting the two masks at aperture open */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0.65 }}
        animate={
          irisStarted
            ? { scaleX: 1, opacity: 0 }
            : { scaleX: displayPct / 100, opacity: 0.45 }
        }
        transition={{
          duration: irisStarted ? 0.55 : 0.12,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute top-1/2 inset-x-0 h-px -translate-y-1/2 origin-center will-change-transform"
        style={{
          background:
            'linear-gradient(90deg, rgba(248,250,252,0) 0%, rgba(248,250,252,0.75) 50%, rgba(248,250,252,0) 100%)',
        }}
      />

      {/* Concentric orbital preloader readout fading slightly before shutters part */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={irisStarted ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6"
      >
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
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
          </svg>
          <span className="w-1.5 h-1.5 rounded-full bg-[#F8FAFC] absolute" />
        </div>

        <div className="mt-6 flex items-center gap-5 tabular-mono text-xs text-[#94A3B8]">
          <span>HS // ORBITAL TELEMETRY</span>
          <span className="text-[#F8FAFC]">{formattedPct}%</span>
        </div>

        <div className="mt-3 w-56 h-px bg-white/10 overflow-hidden">
          <div className="h-full bg-[#F8FAFC]" style={{ width: `${displayPct}%` }} />
        </div>

        <div className="mt-4 tabular-mono text-[11px] text-[#94A3B8] tracking-[0.08em]">
          {activeStep.code} {activeStep.text}
        </div>
      </motion.div>
    </div>
  );
}
