import { MotionConfig, useReducedMotion } from 'framer-motion';
import { type MouseEvent, useCallback, useRef, useState } from 'react';
import type Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import CosmicBackground from './components/CosmicBackground';
import SpaceLayout from './components/SpaceLayout';
import Navbar from './components/Navbar';
import PortfolioAssistant from './components/PortfolioAssistant';
import ScrollMotionController from './components/ScrollMotionController';
import StageHud from './components/StageHud';

import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import TimelineSection from './sections/TimelineSection';
import AboutSection from './sections/AboutSection';
import EngineeringFocusSection from './sections/EngineeringFocusSection';
import RecognitionSection from './sections/RecognitionSection';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const cameraProgressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const handleStageChange = useCallback((stageIndex: number) => {
    setCurrentStage(stageIndex);
  }, []);

  const STAGE_IDS = [
    'intro',
    'about',
      'engineering-focus',
    'projects',
    'experience',
    'skills',
    'recognition',
    'contact',
  ];
  const activeSection = STAGE_IDS[currentStage];

  const handleNavigate = (event: MouseEvent<HTMLElement>, hash: string) => {
    const targetId = hash.startsWith('#') ? hash.slice(1) : hash;
    const target =
      targetId === '' || targetId === 'home' || targetId === 'intro'
        ? document.getElementById('intro')
        : document.getElementById(targetId);

    if (!target) return;

    event.preventDefault();
    setMobileMenuOpen(false);
    window.history.replaceState(null, '', `#${target.id}`);

    if (
      shouldReduceMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 0.9 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen w-full overflow-x-clip bg-transparent">
        <CustomCursor />
        <CosmicBackground progressRef={cameraProgressRef} />

        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[80] rounded-lg bg-slate-50 px-4 py-2 text-sm font-semibold text-[#06080D] focus:not-sr-only focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-sky-300"
        >
          Skip to content
        </a>

        <div
          ref={progressBarRef}
          className="scroll-progress fixed left-0 top-0 z-[60] h-px w-full origin-left bg-sky-200"
          aria-hidden="true"
        />

        <Navbar
          activeSection={activeSection}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={() => setMobileMenuOpen((value) => !value)}
          onNavigate={handleNavigate}
        />
        <StageHud currentStage={currentStage} onNavigate={handleNavigate} />

        <div className="relative z-20">
          <SpaceLayout>
            <ScrollMotionController
              lenisRef={lenisRef}
              cameraProgressRef={cameraProgressRef}
              progressBarRef={progressBarRef}
              onStageChange={handleStageChange}
            >
              <main
                id="main-content"
                tabIndex={-1}
                className="relative z-10 w-full divide-y divide-white/[0.06] bg-transparent"
              >
                <HeroSection onNavigate={handleNavigate} />
                <AboutSection />
                <EngineeringFocusSection />
                <ProjectsSection />
                <TimelineSection />
                <SkillsSection />
                <RecognitionSection />
                <ContactSection />
              </main>
            </ScrollMotionController>
          </SpaceLayout>
        </div>

        <FooterSection />
        <PortfolioAssistant />
      </div>
    </MotionConfig>
  );
}
