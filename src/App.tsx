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
  const [uiProgress, setUiProgress] = useState(0);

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

  // Weighty Lenis smooth scroll + native scroll fallback telemetry
  useEffect(() => {
    let lastPct = -1;
    const updateScrollTelemetry = (scrollY: number) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, scrollY / maxScroll));
      telemetryRef.current.scrollProgress = p;
      const pct = Math.round(p * 100);
      if (pct !== lastPct) {
        lastPct = pct;
        setUiProgress(p);
      }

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
      setActiveSector(bestIdx);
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

    const lenis = new Lenis({
      lerp: 0.07,
      duration: 1.4,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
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

  const handleCanvasReady = useCallback(() => setCanvasReady(true), []);
  const handleIrisStart = useCallback(() => setIrisStarted(true), []);
  const handleBootComplete = useCallback(() => setBootComplete(true), []);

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
        />
      )}

      {/* GPU-composited 0.9s circular iris opener revealing scene and staggered hero */}
      <motion.div
        initial={reducedMotion ? false : { clipPath: 'circle(0% at 50% 50%)' }}
        animate={
          bootComplete
            ? { clipPath: 'none' }
            : irisStarted
            ? { clipPath: 'circle(150% at 50% 50%)' }
            : { clipPath: 'circle(0% at 50% 50%)' }
        }
        transition={{
          duration: reducedMotion || bootComplete ? 0 : 0.9,
          ease: [0.16, 1, 0.3, 1],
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
          onJumpSector={jumpToSector}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <TelemetryRail
          activeSector={activeSector}
          scrollProgress={uiProgress}
          irisStarted={irisStarted}
          reducedMotion={reducedMotion}
          onJumpSector={jumpToSector}
        />

        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            reducedMotion={reducedMotion}
            onClose={() => setPaletteOpen(false)}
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
