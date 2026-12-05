import { memo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { SpaceTelemetryRef } from '@/components/space/spaceState';
import { SECTORS, type SectorId } from '@/data/portfolio';

interface TelemetryRailProps {
  activeSector: number;
  telemetryRef: SpaceTelemetryRef;
  irisStarted: boolean;
  reducedMotion: boolean;
  onJumpSector: (id: SectorId) => void;
}

const RULER_TICKS = Array.from({ length: 29 }, (_, idx) => idx);
// Tick height (1px) + vertical gap-1.5 (6px) = 7px pitch across 28 intervals (196px total travel)
const RULER_TRAVEL_PX = (RULER_TICKS.length - 1) * 7;

export const TelemetryRail = memo(function TelemetryRail({
  activeSector,
  telemetryRef,
  irisStarted,
  reducedMotion,
  onJumpSector,
}: TelemetryRailProps) {
  const current = SECTORS[activeSector] ?? SECTORS[0];
  const revealed = reducedMotion || irisStarted;

  const percentTextRef = useRef<HTMLSpanElement>(null);
  const needleRef = useRef<HTMLSpanElement>(null);

  // Drive millimeter depth indicator and percentage via DOM refs at native rAF rate (zero React re-renders)
  useEffect(() => {
    let rafId = 0;
    let lastRenderedProgress = -1;
    let lastRenderedPctText = '';

    const syncRail = () => {
      const p = telemetryRef.current.scrollProgress;
      if (Math.abs(p - lastRenderedProgress) > 0.0005) {
        lastRenderedProgress = p;
        const pctLabel = `${String(Math.round(p * 100)).padStart(3, '0')}% // DEPTH`;
        if (percentTextRef.current && pctLabel !== lastRenderedPctText) {
          lastRenderedPctText = pctLabel;
          percentTextRef.current.textContent = pctLabel;
        }
        if (needleRef.current) {
          needleRef.current.style.transform = `translate3d(0, ${(p * RULER_TRAVEL_PX).toFixed(2)}px, 0)`;
        }
      }
      rafId = window.requestAnimationFrame(syncRail);
    };

    rafId = window.requestAnimationFrame(syncRail);
    return () => window.cancelAnimationFrame(rafId);
  }, [telemetryRef]);

  return (
    <>
      {/* Left vertical millimeter ruler coordinate rail matching Sector 01 reference */}
      <motion.aside
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{
          duration: reducedMotion ? 0 : 0.72,
          delay: reducedMotion ? 0 : 0.28,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none flex-col items-center gap-4"
      >
        <span
          ref={percentTextRef}
          className="tabular-mono text-[11px] text-[#8595AA] [writing-mode:vertical-rl] rotate-180"
        >
          000% // DEPTH
        </span>

        <div className="relative flex flex-col items-start gap-1.5 py-2 border-l border-white/10 pl-1.5">
          {/* GPU-composited sliding active millimeter indicator */}
          <span
            ref={needleRef}
            className="absolute left-1.5 top-2 block h-px w-3.5 bg-[#F8FAFC] will-change-transform"
          />
          {RULER_TICKS.map((tick) => {
            const major = tick % 7 === 0;
            return (
              <div key={tick} className="flex items-center gap-1.5">
                <span
                  className={`block h-px ${
                    major ? 'w-2.5 bg-white/35' : 'w-1.5 bg-white/12'
                  }`}
                />
              </div>
            );
          })}
        </div>

        <span className="tabular-mono text-[11px] text-[#94A3B8] [writing-mode:vertical-rl] rotate-180">
          {current.telemetry}
        </span>
      </motion.aside>

      {/* Bottom 5-sector horizontal scrubber matching Sector 03 reference */}
      <motion.nav
        aria-label="Orbital sector scrubber"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{
          duration: reducedMotion ? 0 : 0.72,
          delay: reducedMotion ? 0 : 0.28,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="fixed bottom-4 inset-x-0 z-30 px-2 sm:px-3 flex justify-center pointer-events-none"
      >
        <div className="pointer-events-auto hull-glass rounded-full px-3 sm:px-6 py-2 flex items-center gap-2 sm:gap-4 max-w-full overflow-x-auto no-scrollbar">
          {SECTORS.map((sector, idx) => {
            const isActive = idx === activeSector;
            return (
              <div key={sector.anchorId} className="flex items-center gap-2 sm:gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => onJumpSector(sector.anchorId)}
                  aria-label={`${sector.code} ${sector.label}`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative pb-1 tabular-mono text-[10px] sm:text-xs transition-colors duration-300 whitespace-nowrap ${
                    isActive ? 'text-[#F8FAFC]' : 'text-[#8595AA] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>
                    {sector.code} {sector.label}
                  </span>
                  {isActive &&
                    (reducedMotion ? (
                      <span className="absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]" />
                    ) : (
                      <motion.span
                        layoutId="active-scrubber-line"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute left-0 right-0 bottom-0 h-px bg-[#F8FAFC]"
                      />
                    ))}
                </button>
                {idx < SECTORS.length - 1 && (
                  <span
                    className="hidden sm:inline-block w-4 h-px bg-white/15"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
});
