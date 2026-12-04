import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { BootSequence } from '@/components/hud/BootSequence';
import { CommandPalette } from '@/components/hud/CommandPalette';
import { CommsConsole } from '@/components/hud/CommsConsole';
import { FlightLog } from '@/components/hud/FlightLog';
import { HeroSection } from '@/components/hud/HeroSection';
import { ProjectsGrid } from '@/components/hud/ProjectsGrid';
import { TelemetryBento } from '@/components/hud/TelemetryBento';
import { TelemetryRail } from '@/components/hud/TelemetryRail';
import { TopNavbar } from '@/components/hud/TopNavbar';
import { SpaceCanvas } from '@/components/space/SpaceCanvas';
import type { SpaceTelemetryState } from '@/components/space/spaceState';
import { SECTORS, type SectorId } from '@/data/portfolio';

export default function App() {
  const telemetryRef = useRef<SpaceTelemetryState>({
    scrollProgress: 0,
    pointerX: 0,
    pointerY: 0,
    hoveredProjectIndex: null,
  });

  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [bootDone, setBootDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSector, setActiveSector] = useState(0);
  const [uiProgress, setUiProgress] = useState(0);

  // Detect OS reduced-motion preference dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setBootDone(true);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Single Lenis smooth-scroll loop + native scroll fallback telemetry
  useEffect(() => {
    const updateScrollTelemetry = (scrollY: number) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, scrollY / maxScroll));
      telemetryRef.current.scrollProgress = p;
      setUiProgress(p);

      // Determine active sector from actual section geometry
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

    if (reducedMotion) {
      lenisRef.current = null;
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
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
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener('scroll', onNativeScroll);
    };
  }, [reducedMotion]);

  // Pointer coordinates mapped subtly (-1..+1) for camera parallax without React re-renders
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
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#050608] text-[#F8FAFC]">
      {!bootDone && (
        <BootSequence
          reducedMotion={reducedMotion}
          onComplete={() => setBootDone(true)}
        />
      )}

      <SpaceCanvas telemetryRef={telemetryRef} reducedMotion={reducedMotion} />

      <TopNavbar
        activeSector={activeSector}
        onJumpSector={jumpToSector}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <TelemetryRail
        activeSector={activeSector}
        scrollProgress={uiProgress}
        reducedMotion={reducedMotion}
        onJumpSector={jumpToSector}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpSector={jumpToSector}
      />

      <main className="relative z-10">
        <HeroSection onJumpSector={jumpToSector} />
        <TelemetryBento />
        <ProjectsGrid telemetryRef={telemetryRef} />
        <FlightLog reducedMotion={reducedMotion} />
        <CommsConsole reducedMotion={reducedMotion} />
      </main>
    </div>
  );
}
