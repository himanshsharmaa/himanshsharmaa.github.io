# FINAL REDESIGN BASELINE — Himansh Sharma Portfolio (`Orbital Archive`)

**Date:** 2026-12-01  
**Branch:** `main` (ahead of `origin/main` by 1 commit; HEAD `3e58588 Refactor code structure for improved readability and maintainability`)  
**Workspace:** `d:\Projects\projects\Websites\Portfolio\Work Portfolio\Himansh`  
**Directive Governance:** Awwwards Web Design Skill + Gravitas Engineering Reliability Runtime

---

## 1. Policy Record (Gravitas)

```json
{
  "planning": "deep",
  "context_depth": "repository",
  "verification_depth": "full",
  "delegation": "research-and-browser-only",
  "reason_codes": [
    "full-visual-and-ux-redesign",
    "broken-uncommitted-rewrite",
    "shader-and-camera-recalibration",
    "multi-viewport-browser-qa"
  ]
}
```

- `gravitas` doctor check: `gravitas_core_detected: true`, `native_hooks_available: false`. Gravitas invariants are enforced manually and verified via TypeScript, ESLint, Vite production build, Playwright browser tests, and `docs/GRAVITAS_EXECUTION_LOG.md`.
- `awwwards-web-design` skill is installed at `C:\Users\xploit\.agents\skills\awwwards-web-design` (v1.0.0, `owenisas/awwwards-web-design`).

---

## 2. Git & Working Tree Audit

### Modified Tracked Files (Uncommitted)
| File | What Changed |
|---|---|
| `src/App.tsx` | Replaced committed 8-section editorial layout (`Navbar`, `StageHud`, `HeroSection`..`FooterSection`, `PortfolioAssistant`) with Nemotron's `MissionInitLoader` gating `{showApp && ...}` and broken sector components (`MissionBriefing`..`MissionCompleteFooter`). |
| `src/main.tsx` | Wrapped `<App />` in `<OrbitalProvider>` from `src/context/OrbitalState.tsx` and swapped `./index.css` import for `./styles/tokens.css`. |
| `src/components/CosmicBackground.tsx` | Added `SECTOR_COLORS` (8-sector array), `uSectorColor` uniform, particle `Points` system (`800` particles), `setTimeout(100)` post-load delay, `window.__orbitalSubscribe` / `orbital:sector-change` event bridge, and DPR clamp `1.25`. |
| `src/components/ScrollMotionController.tsx` | Renamed `STAGE_SECTION_IDS` (`intro`..`contact`) to `SECTOR_SECTION_IDS` (`sector-01`..`sector-08`), changed `NAVBAR_OFFSET` `88 -> 72`, added `window.__orbitalSubscribe` + `orbital:sector-change` dispatch. |
| `src/components/SectionHeading.tsx` | Minor formatting/CSS class edit. |
| `dist/*` | Uncommitted stale build artifacts (`dist/index.html`, `dist/assets/*`). |

### Untracked Files (Uncommitted Nemotron Additions)
- `src/context/OrbitalState.tsx` — Context + reducer (`SectorNumber = 1..8`, `missionClock`, `reducedMotion`, `soundEnabled`, `missionControlOpen`, filters, `loaderComplete`, `sessionStorage` persistence).
- `src/styles/tokens.css` — 2,200-line stylesheet mixing design tokens (`--ground: #050816`, `--accent: #00D4AA`, `--font-display: 'Syne'`) with component CSS for the Mission/Sector components and `.cosmic-poster` fallback.
- `src/components/MissionInitLoader.tsx`, `MissionControl.tsx`, `MissionBriefing.tsx`, `CrewDossier.tsx`, `OrbitalSystems.tsx`, `ArchiveVault.tsx`, `MissionLog.tsx`, `SpecificationsBay.tsx`, `HonorsDeck.tsx`, `CommsArray.tsx`, `MissionCompleteFooter.tsx`, `OrbitalDiagram.tsx`, `SignalLost404.tsx`.
- `src/hooks/index.ts` (0 bytes, empty).
- `docs/2026_PORTFOLIO_RESEARCH.md`, `docs/REDESIGN_ART_DIRECTION.md`, `docs/REDESIGN_UX_ARCHITECTURE.md`, `docs/REDESIGN_COMPONENT_MAP.md`.

### Original Committed Foundation (Still on Disk in `src/sections/` & `src/components/`)
- `src/sections/`: `HeroSection.tsx`, `AboutSection.tsx`, `EngineeringFocusSection.tsx`, `ProjectsSection.tsx`, `TimelineSection.tsx`, `SkillsSection.tsx`, `RecognitionSection.tsx`, `ContactSection.tsx`, `FooterSection.tsx`, `ServicesSection.tsx`, `TestimonialsSection.tsx`.
- `src/components/`: `Navbar.tsx`, `StageHud.tsx`, `ProjectCard.tsx`, `ProjectPreview.tsx`, `CustomCursor.tsx`, `MagneticButton.tsx`, `PortfolioAssistant.tsx`, `SpaceLayout.tsx`, `Container.tsx`, `AmbientBackground.tsx`, `SectionHeading.tsx`, `CosmicBackground.tsx`, `ScrollMotionController.tsx`.
- `src/shaders/`: `blackHoleVertex.ts`, `blackHoleFragment.ts` (unused by `CosmicBackground.tsx` currently, which defines inline GLSL strings).

---

## 3. Baseline Build & Typecheck Status

- **`npx tsc --noEmit`:** **FAILS** in current working tree with dozens of TypeScript errors:
  - `src/App.tsx` imports default exports (`CrewDossier`, `OrbitalSystems`, `ArchiveVault`, `MissionLog`, `SpecificationsBay`, `HonorsDeck`, `CommsArray`, `MissionCompleteFooter`) that only export named symbols.
  - `CrewDossier.tsx`, `OrbitalSystems.tsx`, `ArchiveVault.tsx`, `MissionLog.tsx`, `SpecificationsBay.tsx`, `HonorsDeck.tsx`, `CommsArray.tsx` call nonexistent `OrbitalContextValue` members (`activeSector`, `registerSector`, `unregisterSector`).
  - `MissionCompleteFooter.tsx` and `SignalLost404.tsx` read nonexistent `audioEnabled` (actual property is `soundEnabled`).
  - `SignalLost404.tsx` imports `Link` from `react-router-dom` (not in `package.json`).
  - `HonorsDeck.tsx` assigns `string` to `'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE'`.
- **ESLint:** No `eslint.config.*` or `.eslintrc*` exists in repo root; `eslint` is not listed in `package.json` `devDependencies` (available via `npx eslint` if configured).
- **Automated Tests:** `detect_project.py` confirms `has_tests: false`, `validators: []`.

---

## 4. Technical & Visual Failure Audit (Why Both Previous Versions Fail the Brief)

### A. Committed Version (`3e58588`, observed in `docs/visual-*.png` and `docs/qa-verified-*.png`)
1. **Washed-out grey-blue haze & poor contrast depth:** `nebulaFragmentShader` in `CosmicBackground.tsx` adds six bright additive layers (`cyanGlow * clouds1 * 0.5 + silverGlow * clouds2 * 0.35 + warmGlow * clouds3 * 0.2 + champagneGlow * galacticCenter * 0.35 + cyanGlow * spiralMask * 0.3 + vec3(0.1,0.15,0.2) * volumetric * 0.4`) on top of `deepSpace`, flooding shadows into flat grey-blue fog.
2. **Oversized grainy planet:** `planetFragmentShader` applies high-frequency 3D noise (`vPosition * 24.0`, `36.0`) with `0.74 + diffuse * 0.26` ambient lift — leaving 74% lit floor even on the shadow side, destroying the dramatic planetary terminator and crisp atmospheric scattering.
3. **Repetitive frosted-glass card dashboard:** Every section uses the exact same `glass-panel` rounded box pattern (4 stat cards in Hero, 2 identical cards in About, 3 cards in Focus, 2x2 grid in Projects, card list in Timeline, 2x2 Bento in Skills, 2x2 cards in Recognition, 2 equal cards in Contact).
4. **Fake macOS/UI previews:** `ProjectPreview.tsx` renders fake macOS 3-dot window headers (`verification_flow`, `sentiment_pipeline`, `role_access`) instead of authentic spatial previews or real project visuals.
5. **Competing navigation & floating chrome:** Top floating pill `Navbar` + right vertical `StageHud` (plus bottom mobile capsule) + bottom-right `PortfolioAssistant` FAB + `CustomCursor` glass ring all compete simultaneously.
6. **Code bugs in committed code:** `HeroSection.tsx` sets `href={contactLinks.email}` without `mailto:` and `href={contactLinks.phone}` without `tel:`.
7. **Unused/template assets:** `public/images/project/project-image.png` is an unrelated `"Erudito — Award-winning design studio in Sydney, Australia"` screenshot and must not be displayed.

### B. Uncommitted Nemotron Rewrite (Current Working Tree)
1. **Fails Visible-by-Default & LCP:** `src/App.tsx` hides the entire application behind `{showApp && ...}` until `MissionInitLoader` completes (~3.5s timer).
2. **Severe Content Fabrication (Direct Violation of Brief & Awwwards Rule 14):**
   - `MissionBriefing.tsx` fabricates `"23 OPS"`, `"147 Models Deployed"`, `"2.4 PFLOPS"`, `"8,742 HRS"`, `"6+ years across defense, aerospace, and commercial sectors"`, `"reduce model deployment latency by 94%"`, and `"tracking objects at 17,500 mph"`.
   - `OrbitalSystems.tsx` fabricates `SentimentAI` accuracy `"94.2%"`.
   - `SpecificationsBay.tsx` invents skill percentages (`95, 90, 85, 88`).
   - `CrewDossier.tsx` fictionalizes Himansh's projects into sci-fi crew members (`Aura Core`, `YOLOv8 Sentinel`, `Ghost Auditor`).
3. **Template/Gaming Aesthetic:** Uses `Syne` display font (explicitly flagged in Awwwards skill typography rules) + `#00D4AA` neon teal/cyan + emoji icons (`🎯👤⚙️🗄️📋🔧🏅📡`) + military/sci-fi labels (`SECTOR 01`, `CLEARANCE: LEVEL 4`, `CLASSIFICATION: RESTRICTED`).
4. **Broken Section Mapping:** `ArchiveVault.tsx` renders `timelineTabs` (Experience/Education/Certifications) instead of Projects, while `OrbitalSystems.tsx` renders Projects instead of Engineering Focus.
5. **Flawed Research Doc (`docs/2026_PORTFOLIO_RESEARCH.md`):** Researched `meer.com` (the magazine) instead of `meermohsin.me`, omitted `jesperlandberg.com`, `gionatannese.com`, and `bricelab.dev`, and listed unverified claims about Gil Huybrecht and Brittany Chiang.

---

## 5. Content & Asset Conflicts Discovered (Reported Without Guessing)

1. **`Resume.pdf` (repo root) vs `public/Resume.pdf` (served at `/Resume.pdf`):**
   - Root `Resume.pdf` (SHA256 `293BD167...`) is the up-to-date 1-page resume matching Part VIII of the directive (`Astor AI`, `Keplor Tech`, `IBM / Edunet Foundation`, `GeeksforGeeks Student Chapter`, `Aura`, `Ghost Data Deletion Audit Agent`, `SentimentAI`, `Examify`, `Orchestrate'26`, and all 4 certifications).
   - `public/Resume.pdf` (SHA256 `94313B3B...`) is an older 2-page draft spelling the employer as **`ASTRA AI`** and omitting Keplor Tech, GeeksforGeeks Student Chapter, Ghost Data Deletion Audit Agent, SentimentAI, and Orchestrate'26.
   - **Action needed:** Preserve the directive's factual wording (`Astor AI` employer, `U.N.C.L.E. Software` project context) and update `public/Resume.pdf` from root `Resume.pdf` so the downloadable `/Resume.pdf` matches the portfolio! (Note: inspect before overwriting; `Resume.pdf` at root is already the canonical up-to-date copy.)
2. **Stage Count (`7` vs `8`):**
   - Committed `App.tsx` had 8 `<section>` blocks (`intro`, `about`, `engineering-focus`, `projects`, `experience`, `skills`, `recognition`, `contact`), while `ScrollMotionController.tsx` tracked 7 stages (`intro`, `about`, `projects`, `experience`, `skills`, `recognition`, `contact`) and Part VI §13 explicitly defines **7 cinematic camera stages** (`01 Hero` 0.00–0.14, `02 About & Engineering Focus` 0.14–0.28, `03 Selected Projects` 0.28–0.48, `04 Experience & Education` 0.48–0.66, `05 Core Skills & Stack` 0.66–0.78, `06 Recognition & Certifications` 0.78–0.89, `07 Contact` 0.89–1.00).
   - **Resolution:** Consolidate `About & Engineering Focus` into Stage 02 (`0.14–0.28`) so the 7 camera stages, HUD indicators (`01/07`–`07/07`), and DOM sections map 1:1 cleanly.
3. **Existing Project Visuals in `public/`:**
   - `public/images/project/Examify.png`: Authentic Examify UI screenshot (`Welcome to Examify`).
   - `public/images/project/keplor.png`: Keplor Tech screenshot (`AI SaaS Solutions Engineered for Everyone`).
   - `public/images/project/project-image.png`: Unrelated `"Erudito"` studio mockup — **exclude**.
   - `public/aura-preview.svg`: Simple stylized SVG illustration — evaluate whether to replace with an authentic architectural/multimodal telemetry visual or real GitHub repo visual.

---

## 6. Architecture to Preserve & Refine

1. **Preserve:**
   - Single persistent Three.js WebGL scene (`CosmicBackground.tsx`) with one `WebGLRenderer`, one continuous camera rig, and no remounting between sections.
   - Authoritative scroll-progress source (`ScrollMotionController.tsx`) coupling `Lenis` (`autoRaf: false`) to `gsap.ticker` (`lagSmoothing(0)`) + `ScrollTrigger`, updating `cameraProgressRef` (0..1) cleanly in forward and reverse scroll.
   - `MotionConfig reducedMotion="user"` and CSS/JS reduced-motion parity.
   - Real Formspree contact form endpoint (`https://formspree.io/f/xwpbardz`) and verified data modules (`src/data/profile.ts`, `projects.ts`, `skills.ts`, `timeline.ts`).
2. **Refactor / Replace:**
   - Remove Nemotron's fabricated sci-fi game dashboard components (`MissionBriefing`, `CrewDossier`, `OrbitalSystems`, `ArchiveVault`, `MissionLog`, `SpecificationsBay`, `HonorsDeck`, `CommsArray`, `MissionCompleteFooter`, `MissionInitLoader`) after checking `OrbitalState.tsx` / `tokens.css` for useful patterns (we can replace `OrbitalState` + `tokens.css` cleanly with a real editorial Orbital Archive design system aligned with Awwwards `tokens.css` structure and palette!).
   - Rebuild `CosmicBackground.tsx` shaders (deep midnight space `#05070B`, physically believable planet terminator + limb scattering + cloud layer + subtle orbital trajectory rings/ribbon cues, dark structured nebula, multi-depth starfield, dramatic non-obstructing Schwarzschild black hole + Doppler accretion disk, smooth 7-stage camera choreography).
