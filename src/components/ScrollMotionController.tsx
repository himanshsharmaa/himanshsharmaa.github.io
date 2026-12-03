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
    scrollVelocityRef,
    scrollTravelRef,
    progressBarRef,
    emitFrameTick,
    requestDemandRender,
    reducedMotion,
    setActiveStageFromController,
    setScrolledFromController,
  } = useOrbitalStage();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lastStageRef = useRef<number>(0);
  const lastScrolledRef = useRef<boolean>(false);
  const targetVelocityRef = useRef<number>(0);
  const lastScrollEventTimeRef = useRef<number>(0);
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

    const syncFromScroll = (scrollY: number, rawVelocity = 0) => {
      const { maxScroll } = boundariesRef.current;
      const clampedY = Math.max(0, Math.min(maxScroll, scrollY));
      const docRatio = Math.max(0, Math.min(1, clampedY / maxScroll));

      scrollProgressRef.current = docRatio;
      cameraProgressRef.current = resolveCameraStageProgress(clampedY);
      scrollTravelRef.current = cameraProgressRef.current * 6.0;

      // Normalize signed scroll velocity smoothly into [-1, 1]
      targetVelocityRef.current = Math.tanh(rawVelocity / 38);
      lastScrollEventTimeRef.current = performance.now();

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

      if (reducedMotion) {
        scrollVelocityRef.current = 0;
        requestDemandRender();
      }
    };

    measureBoundaries();

    let lenis: Lenis | null = null;
    let tick: ((time: number, deltaTime: number) => void) | null = null;
    let onNativeScroll: (() => void) | null = null;
    let elapsed = 0;

    if (!reducedMotion) {
      lenis = new Lenis({
        autoRaf: false,
        // Frame-rate independent exponential damping responds seamlessly to wheel, trackpad, and quick reversals
        lerp: 0.095,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.15,
        smoothWheel: true,
        infinite: false,
        stopInertiaOnNavigate: true,
        respectReducedMotion: false,
      });
      lenisRef.current = lenis;

      // Single authoritative scroll listener when Lenis is active
      lenis.on('scroll', (instance: Lenis) => {
        ScrollTrigger.update();
        syncFromScroll(instance.scroll, instance.velocity);
      });

      // Single authoritative GSAP ticker clock driving Lenis + velocity damping + WebGL scene
      // GSAP ticker callback signature: (timeInSeconds, deltaTimeInMs, frame)
      tick = (time: number, deltaTime: number) => {
        lenis?.raf(time * 1000);

        if (typeof document !== 'undefined' && document.hidden) return;

        // GSAP passes deltaTime in MILLISECONDS — convert cleanly to seconds
        const dt = Math.min(0.05, Math.max(0.001, deltaTime * 0.001));
        elapsed += dt;

        // Exponentially settle target velocity back toward zero shortly after scrolling stops
        const sinceScroll = performance.now() - lastScrollEventTimeRef.current;
        if (sinceScroll > 36) {
          targetVelocityRef.current *= Math.exp(-dt * 7.5);
          if (Math.abs(targetVelocityRef.current) < 0.002) {
            targetVelocityRef.current = 0;
          }
        }

        const velFactor = 1 - Math.exp(-dt * (Math.abs(targetVelocityRef.current) > Math.abs(scrollVelocityRef.current) ? 10.0 : 4.2));
        scrollVelocityRef.current += (targetVelocityRef.current - scrollVelocityRef.current) * velFactor;
        if (Math.abs(scrollVelocityRef.current) < 0.001 && targetVelocityRef.current === 0) {
          scrollVelocityRef.current = 0;
        }

        emitFrameTick(dt, elapsed);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } else {
      lenisRef.current = null;
      scrollVelocityRef.current = 0;
      onNativeScroll = () => {
        syncFromScroll(window.scrollY, 0);
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
    }

    const revealCtx = !reducedMotion
      ? gsap.context(() => {
          // Stage 01 Hero editorial stagger cascade
          const heroEls = gsap.utils.toArray<HTMLElement>('[data-hero-enter]', root);
          if (heroEls.length > 0) {
            gsap.fromTo(
              heroEls,
              { opacity: 0.01, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.72,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
            );
          }

          // Section blocks & typography reveal cleanly with opacity + restrained rise
          const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]', root);
          revealEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const alreadyInView = rect.top < window.innerHeight * 0.94;
            if (alreadyInView) {
              gsap.fromTo(
                el,
                { opacity: 0.01, y: 20 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
              );
            } else {
              gsap.set(el, { opacity: 0, y: 26 });
              ScrollTrigger.create({
                trigger: el,
                start: 'top 92%',
                once: true,
                onEnter: () => {
                  gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 0.72,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                  });
                },
              });
            }
          });

          // Progressive staggered item groups across pillars, timeline, skills, certifications, contact
          const groupEls = gsap.utils.toArray<HTMLElement>('[data-reveal-group]', root);
          groupEls.forEach((groupEl) => {
            const items = gsap.utils.toArray<HTMLElement>('[data-reveal-item]', groupEl);
            if (items.length === 0) return;
            const rect = groupEl.getBoundingClientRect();
            const alreadyInView = rect.top < window.innerHeight * 0.94;
            if (alreadyInView) {
              gsap.fromTo(
                items,
                { opacity: 0.01, y: 18 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.62,
                  stagger: 0.075,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
              );
            } else {
              gsap.set(items, { opacity: 0, y: 22 });
              ScrollTrigger.create({
                trigger: groupEl,
                start: 'top 90%',
                once: true,
                onEnter: () => {
                  gsap.to(items, {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    stagger: 0.075,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                  });
                },
              });
            }
          });

          // Subtle scrubbed parallax depth on featured visual frames
          const parallaxEls = gsap.utils.toArray<HTMLElement>('[data-parallax]', root);
          parallaxEls.forEach((el) => {
            gsap.fromTo(
              el,
              { y: 18 },
              {
                y: -18,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.65,
                },
              },
            );
          });
        }, root)
      : null;

    const handleRefreshAndMeasure = () => {
      measureBoundaries();
      ScrollTrigger.refresh();
      syncFromScroll(lenis ? lenis.scroll : window.scrollY, 0);
    };

    let refreshTimeout: number | null = null;
    const scheduleRefreshAndMeasure = () => {
      if (refreshTimeout !== null) window.clearTimeout(refreshTimeout);
      refreshTimeout = window.setTimeout(() => {
        refreshTimeout = null;
        handleRefreshAndMeasure();
      }, 80);
    };

    window.addEventListener('resize', scheduleRefreshAndMeasure, { passive: true });

    const mainEl = root.querySelector('main');
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainEl
        ? new ResizeObserver(scheduleRefreshAndMeasure)
        : null;
    if (resizeObserver && mainEl) {
      resizeObserver.observe(mainEl);
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        scheduleRefreshAndMeasure();
      });
    }

    syncFromScroll(window.scrollY, 0);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', scheduleRefreshAndMeasure);
      if (refreshTimeout !== null) window.clearTimeout(refreshTimeout);
      if (onNativeScroll) {
        window.removeEventListener('scroll', onNativeScroll);
      }
      resizeObserver?.disconnect();
      revealCtx?.revert();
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
    scrollVelocityRef,
    scrollTravelRef,
    progressBarRef,
    emitFrameTick,
    requestDemandRender,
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
