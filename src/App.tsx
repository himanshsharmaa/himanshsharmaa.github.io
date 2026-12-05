import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { BootSequence } from '@/components/hud/BootSequence';
import { HeroSection } from '@/components/hud/HeroSection';
import { TelemetryBento } from '@/components/hud/TelemetryBento';
import { TelemetryRail } from '@/components/hud/TelemetryRail';
import { TopNavbar } from '@/components/hud/TopNavbar';
import { SpaceCanvas } from '@/components/space/SpaceCanvas';
import type { SpaceTelemetryState } from '@/components/space/spaceState';
import { SECTORS, type SectorId } from '@/data/portfolio';
import { useOrbitalAudio } from '@/hooks/useOrbitalAudio';

import { ProjectsGrid } from '@/components/hud/ProjectsGrid';
const FlightLog = lazy(() =>
  import('@/components/hud/FlightLog').then((m) => ({ default: m.FlightLog }))
);
const CommsConsole = lazy(() =>
  import('@/components/hud/CommsConsole').then((m) => ({ default: m.CommsConsole }))
);
const CommandPalette = lazy(() =>
  import('@/components/hud/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

export default function App() {
  const telemetryRef = useRef<SpaceTelemetryState>({
    scrollProgress: 0,
    pointerX: 0,
    pointerY: 0,
    hoveredProjectIndex: null,
    fogDensity: 0.012,
  });

  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [canvasReady, setCanvasReady] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [irisStarted, setIrisStarted] = useState(reducedMotion);
  const [bootComplete, setBootComplete] = useState(reducedMotion);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSector, setActiveSector] = useState(0);

  // Sync OS reduced-motion preference dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setIrisStarted(true);
        setBootComplete(true);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Weighty Lenis smooth scroll + native scroll fallback telemetry (zero React state churn per frame)
  useEffect(() => {
    let lastSectorIdx = -1;
    const updateScrollTelemetry = (scrollY: number) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, scrollY / maxScroll));
      telemetryRef.current.scrollProgress = p;

      let bestIdx = 0;
      const midpoint = window.innerHeight * 0.45;
      for (let i = 0; i < SECTORS.length; i++) {
        const el = document.getElementById(SECTORS[i].anchorId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midpoint) {
          bestIdx = i;
        }
      }
      if (bestIdx !== lastSectorIdx) {
        lastSectorIdx = bestIdx;
        setActiveSector(bestIdx);
      }
    };

    const onNativeScroll = () => updateScrollTelemetry(window.scrollY);
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    onNativeScroll();

    const resizeObserver = new ResizeObserver(() => {
      updateScrollTelemetry(window.scrollY);
    });
    resizeObserver.observe(document.documentElement);

    if (reducedMotion) {
      lenisRef.current = null;
      return () => {
        resizeObserver.disconnect();
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    // Pure exponential lerp damping with luxury inertia tail for fluid mouse-wheel & trackpad scrolling
    const lenis = new Lenis({
      lerp: 0.052,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      updateScrollTelemetry(scroll);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener('scroll', onNativeScroll);
    };
  }, [reducedMotion]);

  // Pointer coordinates mapped subtly (-1..+1) for CameraRig damped parallax
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      telemetryRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      telemetryRef.current.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const jumpToSector = useCallback(
    (id: SectorId) => {
      const performScroll = (target: HTMLElement) => {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(target, {
            duration: 1.6,
            easing: (t: number) => 1 - Math.pow(1 - t, 4),
          });
        } else {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      };

      const target = document.getElementById(id);
      if (target) {
        performScroll(target);
        return;
      }

      let attempts = 0;
      const retry = () => {
        const mounted = document.getElementById(id);
        if (mounted) {
          performScroll(mounted);
          return;
        }
        attempts += 1;
        if (attempts < 120) {
          window.requestAnimationFrame(retry);
        }
      };
      window.requestAnimationFrame(retry);
    },
    [reducedMotion]
  );

  const handleOpenPalette = useCallback(() => setPaletteOpen(true), []);
  const handleClosePalette = useCallback(() => setPaletteOpen(false), []);
  const handleCanvasReady = useCallback(() => setCanvasReady(true), []);
  const handleIrisStart = useCallback(() => setIrisStarted(true), []);
  const handleBootComplete = useCallback(() => setBootComplete(true), []);

  const {
    isPlaying: audioPlaying,
    isMuted: audioMuted,
    toggleAudio,
    unlockAudio,
  } = useOrbitalAudio(irisStarted);

  return (
    <div className="relative min-h-screen bg-[#050608] text-[#F8FAFC]">
      {!bootComplete && (
        <BootSequence
          reducedMotion={reducedMotion}
          canvasReady={canvasReady}
          webglSupported={webglSupported}
          irisStarted={irisStarted}
          onIrisStart={handleIrisStart}
          onComplete={handleBootComplete}
          onUnlockAudio={unlockAudio}
        />
      )}

      {/* GPU-composited 1.15s horizontal cinema gate mask synchronized with shutter opener */}
      <motion.div
        initial={reducedMotion ? false : { clipPath: 'inset(50% 0% 50% 0%)' }}
        animate={
          bootComplete
            ? { clipPath: 'none' }
            : irisStarted
            ? { clipPath: 'inset(0% 0% 0% 0%)' }
            : { clipPath: 'inset(50% 0% 50% 0%)' }
        }
        transition={{
          duration: reducedMotion || bootComplete ? 0 : 1.15,
          ease: [0.77, 0, 0.175, 1],
        }}
        className="relative z-20 min-h-screen"
      >
        <SpaceCanvas
          telemetryRef={telemetryRef}
          reducedMotion={reducedMotion}
          irisStarted={irisStarted}
          onCanvasReady={handleCanvasReady}
          onWebGLStatus={setWebglSupported}
        />

        <TopNavbar
          activeSector={activeSector}
          irisStarted={irisStarted}
          reducedMotion={reducedMotion}
          audioPlaying={audioPlaying}
          audioMuted={audioMuted}
          onToggleAudio={toggleAudio}
          onJumpSector={jumpToSector}
          onOpenPalette={handleOpenPalette}
        />

        <TelemetryRail
          activeSector={activeSector}
          telemetryRef={telemetryRef}
          irisStarted={irisStarted}
          reducedMotion={reducedMotion}
          onJumpSector={jumpToSector}
        />

        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            reducedMotion={reducedMotion}
            onClose={handleClosePalette}
            onJumpSector={jumpToSector}
          />
        </Suspense>

        <main className="relative z-10">
          <HeroSection
            irisStarted={irisStarted}
            reducedMotion={reducedMotion}
            onJumpSector={jumpToSector}
          />
          <TelemetryBento reducedMotion={reducedMotion} />
          <ProjectsGrid telemetryRef={telemetryRef} reducedMotion={reducedMotion} />
          <Suspense fallback={null}>
            <FlightLog reducedMotion={reducedMotion} />
          </Suspense>
          <Suspense fallback={null}>
            <CommsConsole reducedMotion={reducedMotion} />
          </Suspense>
        </main>
      </motion.div>
    </div>
  );
}
