import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HEADER_HEIGHT,
  NAV_SCROLL_OFFSET,
  ORBITAL_STAGES,
  useOrbitalStage,
} from '../context/OrbitalStageContext';

gsap.registerPlugin(ScrollTrigger);

// Backwards-compatible exports for modules referencing stage metadata
export const STAGE_SECTION_IDS = ORBITAL_STAGES.map((s) => s.id);
export type StageId = (typeof ORBITAL_STAGES)[number]['id'];
export const STAGE_META = ORBITAL_STAGES.map((s) => ({
  id: s.id,
  index: s.index,
  label: s.hudLabel,
  navLabel: s.navLabel,
  eyebrow: s.eyebrow,
}));

interface MeasuredBoundaries {
  maxScroll: number;
  sectionTops: number[];
  anchorScrolls: number[];
}

export function ScrollMotionController({ children }: { children: React.ReactNode }) {
  const {
    lenisRef,
    cameraProgressRef,
    scrollProgressRef,
    progressBarRef,
    reducedMotion,
    setActiveStageFromController,
    setScrolledFromController,
  } = useOrbitalStage();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lastStageRef = useRef<number>(0);
  const lastScrolledRef = useRef<boolean>(false);
  const boundariesRef = useRef<MeasuredBoundaries>({
    maxScroll: 1,
    sectionTops: ORBITAL_STAGES.map((_, idx) => idx * 900),
    anchorScrolls: ORBITAL_STAGES.map((_, idx) => idx * 900),
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measureBoundaries = () => {
      const currentY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      const sectionTops: number[] = [];
      const anchorScrolls: number[] = [];

      ORBITAL_STAGES.forEach((stage, idx) => {
        const el = document.getElementById(stage.id);
        const rawTop = el
          ? Math.round(el.getBoundingClientRect().top + currentY)
          : idx === 0
            ? 0
            : (sectionTops[idx - 1] ?? 0) + 600;
        const monotonicTop = idx === 0 ? 0 : Math.max((sectionTops[idx - 1] ?? 0) + 120, rawTop);
        sectionTops.push(monotonicTop);

        const anchor =
          idx === 0
            ? 0
            : Math.min(maxScroll, Math.max(0, monotonicTop - NAV_SCROLL_OFFSET));
        anchorScrolls.push(
          idx === 0 ? 0 : Math.max((anchorScrolls[idx - 1] ?? 0) + 1, anchor),
        );
      });

      boundariesRef.current = { maxScroll, sectionTops, anchorScrolls };
    };

    const resolveStageFromScroll = (scrollY: number, prevStage: number): number => {
      const { maxScroll, sectionTops } = boundariesRef.current;
      const viewportH = window.innerHeight || 900;
      const activationLine =
        HEADER_HEIGHT + Math.round(Math.min(125, Math.max(56, viewportH * 0.13)));
      const hysteresis = 10;

      if (scrollY <= 2) return 0;
      if (scrollY >= maxScroll - 2) return ORBITAL_STAGES.length - 1;

      const probeY = scrollY + activationLine;
      let resolved = 0;

      for (let i = 1; i < sectionTops.length; i += 1) {
        const boundary = sectionTops[i];
        const threshold = i <= prevStage ? boundary - hysteresis : boundary + hysteresis;
        if (probeY >= threshold) {
          resolved = i;
        } else {
          break;
        }
      }

      return resolved;
    };

    const resolveCameraStageProgress = (scrollY: number): number => {
      const { anchorScrolls } = boundariesRef.current;
      const lastIdx = anchorScrolls.length - 1;
      if (lastIdx <= 0 || scrollY <= anchorScrolls[0]) return 0;
      if (scrollY >= anchorScrolls[lastIdx]) return 1;

      for (let i = 0; i < lastIdx; i += 1) {
        const start = anchorScrolls[i];
        const end = anchorScrolls[i + 1];
        if (scrollY <= end) {
          const span = Math.max(1, end - start);
          const local = (scrollY - start) / span;
          return (i + local) / lastIdx;
        }
      }
      return 1;
    };

    const syncFromScroll = (scrollY: number) => {
      const { maxScroll } = boundariesRef.current;
      const clampedY = Math.max(0, Math.min(maxScroll, scrollY));
      const docRatio = Math.max(0, Math.min(1, clampedY / maxScroll));

      scrollProgressRef.current = docRatio;
      cameraProgressRef.current = resolveCameraStageProgress(clampedY);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${docRatio})`;
      }

      const isScrolled = clampedY > 40;
      if (isScrolled !== lastScrolledRef.current) {
        lastScrolledRef.current = isScrolled;
        setScrolledFromController(isScrolled);
      }

      const nextStage = resolveStageFromScroll(clampedY, lastStageRef.current);
      if (nextStage !== lastStageRef.current) {
        lastStageRef.current = nextStage;
        setActiveStageFromController(nextStage);
      }
    };

    measureBoundaries();

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.088,
        smoothWheel: true,
        infinite: false,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', (instance: Lenis) => {
        ScrollTrigger.update();
        syncFromScroll(instance.scroll);
      });

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } else {
      lenisRef.current = null;
    }

    const onNativeScroll = () => {
      syncFromScroll(window.scrollY);
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      if (!reducedMotion && revealEls.length > 0) {
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18 },
            {
              y: 0,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            },
          );
        });
      }
    }, root);

    const handleRefreshAndMeasure = () => {
      measureBoundaries();
      ScrollTrigger.refresh();
      syncFromScroll(lenis ? lenis.scroll : window.scrollY);
    };

    window.addEventListener('resize', handleRefreshAndMeasure);

    const mainEl = root.querySelector('main');
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(() => {
            measureBoundaries();
            syncFromScroll(lenis ? lenis.scroll : window.scrollY);
          })
        : null;
    if (resizeObserver && mainEl) {
      resizeObserver.observe(mainEl);
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        measureBoundaries();
        ScrollTrigger.refresh();
        syncFromScroll(lenis ? lenis.scroll : window.scrollY);
      });
    }

    syncFromScroll(window.scrollY);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleRefreshAndMeasure);
      window.removeEventListener('scroll', onNativeScroll);
      resizeObserver?.disconnect();
      ctx.revert();
      if (tick) {
        gsap.ticker.remove(tick);
      }
      if (lenis) {
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, [
    lenisRef,
    cameraProgressRef,
    scrollProgressRef,
    progressBarRef,
    reducedMotion,
    setActiveStageFromController,
    setScrolledFromController,
  ]);

  return (
    <div ref={rootRef} data-scroll-root="true">
      {children}
    </div>
  );
}
