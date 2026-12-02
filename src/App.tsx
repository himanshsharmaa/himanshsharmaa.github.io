import { OrbitalStageProvider, useOrbitalStage } from './context/OrbitalStageContext';
import { CosmicBackground } from './components/CosmicBackground';
import { CursorLight } from './components/CursorLight';
import { ScrollMotionController } from './components/ScrollMotionController';
import { Navbar } from './components/Navbar';
import { OrbitalRail } from './components/OrbitalRail';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TimelineSection } from './sections/TimelineSection';
import { SkillsSection } from './sections/SkillsSection';
import { RecognitionSection } from './sections/RecognitionSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

function OrbitalArchiveShell() {
  const { progressBarRef } = useOrbitalStage();

  // Unknown subpath notice if navigated off root SPA route
  const isUnknownRoute =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  return (
    <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--ink-primary)] selection:bg-[var(--accent-solar)] selection:text-[var(--bg-void)]">
      <a href="#intro" className="skip-link">
        Skip to content
      </a>

      <div aria-hidden="true" className="scroll-progress-track">
        <div ref={progressBarRef} className="scroll-progress-fill" />
      </div>

      <CosmicBackground />
      <CursorLight />

      <Navbar />
      <OrbitalRail />

      {isUnknownRoute && (
        <div
          role="region"
          aria-label="Route notice"
          className="relative z-40 pt-20 orbital-frame"
        >
          <div className="py-3 px-4 border border-[var(--line-solar)] bg-[#080D15]/90 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span>
              Requested coordinate{' '}
              <code className="font-telemetry text-[var(--accent-solar)]">{window.location.pathname}</code> was not
              mapped. Showing primary Orbital Archive.
            </span>
            <a href="/" className="font-telemetry text-xs uppercase text-[var(--accent-solar)] underline">
              Reset Path
            </a>
          </div>
        </div>
      )}

      <ScrollMotionController>
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <TimelineSection />
          <SkillsSection />
          <RecognitionSection />
          <ContactSection />
        </main>
        <FooterSection />
      </ScrollMotionController>
    </div>
  );
}

export default function App() {
  return (
    <OrbitalStageProvider>
      <OrbitalArchiveShell />
    </OrbitalStageProvider>
  );
}
