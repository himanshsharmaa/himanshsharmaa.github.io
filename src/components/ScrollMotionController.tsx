import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import type { MutableRefObject } from 'react';

const STAGE_SECTION_IDS = [
  'intro',
  'about',
  'projects',
  'experience',
  'skills',
  'recognition',
  'contact',
] as const;

const NAVBAR_OFFSET = 88;

interface ScrollMotionControllerProps {
  children: React.ReactNode;
  lenisRef: MutableRefObject<Lenis | null>;
  cameraProgressRef: MutableRefObject<number>;
  progressBarRef: MutableRefObject<HTMLDivElement | null>;
  onStageChange: (stageIndex: number) => void;
}

export default function ScrollMotionController({
  children,
  lenisRef,
  cameraProgressRef,
  progressBarRef,
  onStageChange,
}: ScrollMotionControllerProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (
      shouldReduceMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      cameraProgressRef.current = 0;
      onStageChange(0);
      return;
    }

    let disposed = false;
    let destroy: (() => void) | undefined;

    const initialize = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.08,
        smoothWheel: true,
        infinite: false,
      });
      lenisRef.current = lenis;

      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      let stagePositions: number[] = [];
      let currentStage = -1;

      const measureStages = () => {
        stagePositions = STAGE_SECTION_IDS.map((id) => {
          const section = document.getElementById(id);
          return section
            ? Math.max(
                0,
                section.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET,
              )
            : 0;
        });
      };

      const updateChoreography = (scrollPosition: number) => {
        if (!stagePositions.length) measureStages();
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const globalProgress = Math.min(1, Math.max(0, scrollPosition / maxScroll));
        cameraProgressRef.current = globalProgress;

        let nextStage = 0;
        for (let index = STAGE_SECTION_IDS.length - 1; index >= 0; index -= 1) {
          if (scrollPosition + 96 >= (stagePositions[index] ?? 0)) {
            nextStage = index;
            break;
          }
        }
        if (nextStage !== currentStage) {
          currentStage = nextStage;
          document.documentElement.dataset.stage = String(nextStage + 1);
          onStageChange(nextStage);
        }
      };

      const trigger = ScrollTrigger.create({
        start: 0,
        end: () => ScrollTrigger.maxScroll(window),
        onRefresh: (self) => {
          measureStages();
          updateChoreography(self.scroll());
          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, { scaleX: self.progress });
          }
        },
        onUpdate: (self) => {
          updateChoreography(self.scroll());
          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, { scaleX: self.progress });
          }
        },
      });

      const refreshAfterFonts = () => ScrollTrigger.refresh();
      if (document.fonts?.status === 'loaded') {
        refreshAfterFonts();
      } else {
        void document.fonts?.ready.then(refreshAfterFonts);
      }

      destroy = () => {
        trigger.kill();
        gsap.ticker.remove(tick);
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
        ScrollTrigger.clearScrollMemory();
        if (lenisRef.current === lenis) lenisRef.current = null;
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { clearProps: 'transform' });
        }
      };
    };

    void initialize();

    return () => {
      disposed = true;
      destroy?.();
    };
  }, [
    cameraProgressRef,
    lenisRef,
    onStageChange,
    progressBarRef,
    shouldReduceMotion,
  ]);

  return <>{children}</>;
}
