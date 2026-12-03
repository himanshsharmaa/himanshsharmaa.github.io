import React, {
  createContext,
  MutableRefObject,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import type { ProjectEntry } from '../data/projects';

export const HEADER_HEIGHT = 65;
export const NAV_SCROLL_OFFSET = 64;

export type StageId =
  | 'intro'
  | 'about'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'recognition'
  | 'contact';

export interface OrbitalStageMeta {
  stageIndex: number;
  index: string;
  id: StageId;
  hudLabel: string;
  navLabel: string;
  eyebrow: string;
  showInNav: boolean;
}

export const ORBITAL_STAGES: readonly OrbitalStageMeta[] = [
  {
    stageIndex: 0,
    index: '01',
    id: 'intro',
    hudLabel: 'Origin',
    navLabel: 'Hero',
    eyebrow: 'Stage 01 · AI / ML Engineer & Systems Builder',
    showInNav: false,
  },
  {
    stageIndex: 1,
    index: '02',
    id: 'about',
    hudLabel: 'Thesis',
    navLabel: 'About',
    eyebrow: 'Stage 02 · Thesis & Focus',
    showInNav: true,
  },
  {
    stageIndex: 2,
    index: '03',
    id: 'projects',
    hudLabel: 'Archive',
    navLabel: 'Work',
    eyebrow: 'Stage 03 · Orbital Project Archive',
    showInNav: true,
  },
  {
    stageIndex: 3,
    index: '04',
    id: 'experience',
    hudLabel: 'Trajectory',
    navLabel: 'Experience',
    eyebrow: 'Stage 04 · Engineering Trajectory',
    showInNav: true,
  },
  {
    stageIndex: 4,
    index: '05',
    id: 'skills',
    hudLabel: 'Systems',
    navLabel: 'Stack',
    eyebrow: 'Stage 05 · Capabilities & Stack',
    showInNav: true,
  },
  {
    stageIndex: 5,
    index: '06',
    id: 'recognition',
    hudLabel: 'Recognition',
    navLabel: 'Recognition',
    eyebrow: 'Stage 06 · Recognition & Credentials',
    showInNav: true,
  },
  {
    stageIndex: 6,
    index: '07',
    id: 'contact',
    hudLabel: 'Horizon',
    navLabel: 'Contact',
    eyebrow: 'Stage 07 · Horizon Finale',
    showInNav: true,
  },
] as const;

export const STAGE_BY_ID: Record<StageId, OrbitalStageMeta> = ORBITAL_STAGES.reduce(
  (acc, stage) => {
    acc[stage.id] = stage;
    return acc;
  },
  {} as Record<StageId, OrbitalStageMeta>,
);

export const HEADER_NAV_STAGES = ORBITAL_STAGES.filter((stage) => stage.showInNav);

export interface StageBoundary {
  id: StageId;
  top: number;
  anchorScrollY: number;
}

export interface SharedPointerState {
  nx: number;
  ny: number;
  active: number;
  clientX: number;
  clientY: number;
}

export type FrameTickCallback = (dt: number, elapsed: number) => void;

export interface OrbitalStageContextValue {
  stages: readonly OrbitalStageMeta[];
  activeStage: number;
  activeStageMeta: OrbitalStageMeta;
  scrolled: boolean;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  activeProjectId: ProjectEntry['id'];
  setActiveProjectId: (id: ProjectEntry['id']) => void;
  lenisRef: MutableRefObject<Lenis | null>;
  cameraProgressRef: MutableRefObject<number>;
  scrollProgressRef: MutableRefObject<number>;
  scrollVelocityRef: MutableRefObject<number>;
  scrollTravelRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<SharedPointerState>;
  progressBarRef: MutableRefObject<HTMLDivElement | null>;
  registerFrameTick: (cb: FrameTickCallback) => () => void;
  emitFrameTick: (dt: number, elapsed: number) => void;
  requestDemandRender: () => void;
  setActiveStageFromController: (stageIndex: number) => void;
  setScrolledFromController: (isScrolled: boolean) => void;
  navigateTo: (targetId: string) => void;
  returnToTop: () => void;
}

const OrbitalStageContext = createContext<OrbitalStageContextValue | null>(null);

export function OrbitalStageProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const cameraProgressRef = useRef<number>(0);
  const scrollProgressRef = useRef<number>(0);
  const scrollVelocityRef = useRef<number>(0);
  const scrollTravelRef = useRef<number>(0);
  const pointerRef = useRef<SharedPointerState>({
    nx: 0,
    ny: 0,
    active: 0,
    clientX: 0,
    clientY: 0,
  });
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const frameSubscribersRef = useRef<Set<FrameTickCallback>>(new Set());

  const [activeStage, setActiveStage] = useState<number>(0);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [activeProjectId, setActiveProjectId] = useState<ProjectEntry['id']>('aura');
  const [osReducedMotion, setOsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [motionOverride, setMotionOverride] = useState<'system' | 'active' | 'reduced'>('system');

  const reducedMotion =
    motionOverride === 'system' ? osReducedMotion : motionOverride === 'reduced';

  const toggleReducedMotion = useCallback(() => {
    setMotionOverride((prev) => {
      const currentlyReduced = prev === 'system' ? osReducedMotion : prev === 'reduced';
      return currentlyReduced ? 'active' : 'reduced';
    });
  }, [osReducedMotion]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.motion = reducedMotion ? 'reduce' : 'full';
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setOsReducedMotion(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const registerFrameTick = useCallback((cb: FrameTickCallback) => {
    frameSubscribersRef.current.add(cb);
    return () => {
      frameSubscribersRef.current.delete(cb);
    };
  }, []);

  const emitFrameTick = useCallback((dt: number, elapsed: number) => {
    frameSubscribersRef.current.forEach((cb) => cb(dt, elapsed));
  }, []);

  const requestDemandRender = useCallback(() => {
    frameSubscribersRef.current.forEach((cb) => cb(0, 0));
  }, []);

  // Lock document scroll & pause Lenis while mobile INDEX drawer is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    const body = document.body;

    if (menuOpen) {
      lenisRef.current?.stop();
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
      lenisRef.current?.start();
    }

    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
      lenisRef.current?.start();
    };
  }, [menuOpen]);

  const navigateTo = useCallback(
    (targetId: string) => {
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      // Ensure scroll is unlocked before scrolling
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();

      const offset = targetId === 'intro' ? 0 : -NAV_SCROLL_OFFSET;

      if (!reducedMotion && lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, {
          offset,
          duration: 1.05,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        const top =
          targetId === 'intro'
            ? 0
            : targetEl.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
      }
    },
    [reducedMotion],
  );

  const returnToTop = useCallback(() => {
    if (!reducedMotion && lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [reducedMotion]);

  const activeStageMeta = ORBITAL_STAGES[activeStage] ?? ORBITAL_STAGES[0];

  const value = useMemo<OrbitalStageContextValue>(
    () => ({
      stages: ORBITAL_STAGES,
      activeStage,
      activeStageMeta,
      scrolled,
      reducedMotion,
      toggleReducedMotion,
      menuOpen,
      setMenuOpen,
      activeProjectId,
      setActiveProjectId,
      lenisRef,
      cameraProgressRef,
      scrollProgressRef,
      scrollVelocityRef,
      scrollTravelRef,
      pointerRef,
      progressBarRef,
      registerFrameTick,
      emitFrameTick,
      requestDemandRender,
      setActiveStageFromController: setActiveStage,
      setScrolledFromController: setScrolled,
      navigateTo,
      returnToTop,
    }),
    [
      activeStage,
      activeStageMeta,
      scrolled,
      reducedMotion,
      toggleReducedMotion,
      menuOpen,
      activeProjectId,
      registerFrameTick,
      emitFrameTick,
      requestDemandRender,
      navigateTo,
      returnToTop,
    ],
  );

  return <OrbitalStageContext.Provider value={value}>{children}</OrbitalStageContext.Provider>;
}

export function useOrbitalStage(): OrbitalStageContextValue {
  const ctx = useContext(OrbitalStageContext);
  if (!ctx) {
    throw new Error('useOrbitalStage must be used within OrbitalStageProvider');
  }
  return ctx;
}
