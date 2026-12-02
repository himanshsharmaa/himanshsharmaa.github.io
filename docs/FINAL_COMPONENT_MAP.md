# FINAL COMPONENT MAP — THE ORBITAL ARCHIVE

**Objective:** Replace Nemotron's broken/uncommitted `Mission*` / `Sector*` files AND replace the committed repetitive `glass-panel` sections with a lean, strictly typed, editorial architecture while preserving the verified scroll engine and data modules.

---

## 1. File Disposition Plan

### Keep & Refine (Core Infrastructure & Verified Data)
| File | Action | Reason |
|---|---|---|
| `src/data/profile.ts` | Keep & verify types | Authoritative metrics, social, Email/Phone/WhatsApp links |
| `src/data/projects.ts` | Refine | Add concise `architectureLayers` / `metricsLabel` metadata strictly derived from verified project facts (keep existing exports intact) |
| `src/data/skills.ts` | Keep | Verified 4 capability domains |
| `src/data/timeline.ts` | Keep | Verified experience (`Astor AI`, `Keplor Tech`, `IBM / Edunet`, `GFG IKGPTU`), education, and certifications |
| `src/components/ScrollMotionController.tsx` | Refactor cleanly | Align `STAGE_SECTION_IDS` to 7 stages (`intro`, `about`, `projects`, `experience`, `skills`, `recognition`, `contact`), preserve Lenis+GSAP sync, support `prefers-reduced-motion` |
| `src/components/CosmicBackground.tsx` | **Major Shader & Pose Rebuild** | Keep persistent Three.js engine & single camera controller; fix haze/fog shader (`nebulaFragmentShader`), physically grounded planetary crescent + Fresnel atmosphere rim, orbital trajectory ribbon arc, offset Stage 04 Black Hole + Einstein ring (`x: +2.9`), Stage 07 horizon sunrise, WebGL context-loss / no-WebGL poster tier |
| `src/shaders/blackHoleFragment.ts` | Integrate or clean | Keep clean Keplerian/Schwarzschild shader principles unified inside `CosmicBackground.tsx` (avoid dead unused imports) |
| `public/Resume.pdf` | Overwrite from root `Resume.pdf` | Sync canonical 1-page `Astor AI` resume |

### New / Rewritten Core Components & Stage Modules
| Component / File | Role |
|---|---|
| `src/styles/tokens.css` & `src/index.css` | Self-hosted `@font-face` (`Zodiak` + `Switzer`), color/type/spacing tokens, hairline layout utilities, zero-clutter focus rings, `.cosmic-poster` fallback |
| `src/components/Navbar.tsx` | Unboxed top editorial header (`Himansh Sharma` left, 5 section links + `Resume ↗` right, accessible mobile drawer, `1px` orbital progress hairline) |
| `src/components/OrbitalRail.tsx` | Quiet right-margin `01/07`..`07/07` orbital trajectory tick index for desktop navigation & position orientation |
| `src/components/ProjectVisualPlate.tsx` | Renders authentic `Examify.png` frame for Examify and bespoke crisp architectural telemetry/pipeline SVG canvases (zero fake OS window controls!) for `Aura`, `Ghost`, and `SentimentAI` |
| `src/sections/HeroSection.tsx` | **Stage 01 (`#intro`):** Asymmetric editorial serif headline, value prop, open hairline impact metrics strip, CTA + resume + direct links |
| `src/sections/AboutSection.tsx` | **Stage 02 (`#about`):** Consolidated `About & Engineering Focus` — prose column + numbered 3-pillar engineering breakdown + concise verified highlight strip |
| `src/sections/ProjectsSection.tsx` | **Stage 03 (`#projects`):** Signature **Orbital Archive** — curved spatial index rail (`01..04`) + filter + wide archival showcase pane with keyboard/wheel/click switching & expandable architecture specs |
| `src/sections/TimelineSection.tsx` | **Stage 04 (`#experience`):** Editorial timeline rows (`Astor AI`, `Keplor Tech`, `IBM`, `GFG`) + separated Education hairline ledger framed against offset Black Hole |
| `src/sections/SkillsSection.tsx` | **Stage 05 (`#skills`):** 4-domain typographic capabilities matrix delimited by thin rules (no fake bars, no pill soup) |
| `src/sections/RecognitionSection.tsx` | **Stage 06 (`#recognition`):** Orchestrate'26 showcase + 4 technical certification ledger rows |
| `src/sections/ContactSection.tsx` | **Stage 07 (`#contact`):** Luminous orbital sunrise finale — Formspree form (`xwpbardz`) + copyable Email/Phone + direct social/Resume actions |
| `src/sections/FooterSection.tsx` | Grounded minimal colophon (`Himansh Sharma · AI/ML Engineer · 2026`, `Return to Zenith ↑`, Reduced-Motion / Telemetry status) |
| `src/App.tsx` & `src/main.tsx` | Root assembly of 7 semantic `<section>` stages + `CosmicBackground` + `ScrollMotionController` + `SkipLink` + fallback `<RouteFallback>` if unknown hash/path |

### Remove Dead / Broken / Legacy Artifacts
- **Remove broken uncommitted Nemotron files:** `MissionInitLoader.tsx`, `MissionControl.tsx`, `MissionBriefing.tsx`, `CrewDossier.tsx`, `OrbitalSystems.tsx`, `ArchiveVault.tsx`, `MissionLog.tsx`, `SpecificationsBay.tsx`, `HonorsDeck.tsx`, `CommsArray.tsx`, `MissionCompleteFooter.tsx`, `OrbitalDiagram.tsx`, `SignalLost404.tsx`, `OrbitalState.tsx` (replaced by clean lean prop/context state without broken `audioEnabled`/`activeSector` drift), `src/hooks/index.ts`.
- **Remove legacy/clutter components superseded by redesign:** `EngineeringFocusSection.tsx` (merged into Stage 02), `ServicesSection.tsx`, `TestimonialsSection.tsx` (fabricated content), `ProjectPreview.tsx` (fake macOS traffic lights), `ProjectCard.tsx`, `PortfolioAssistant.tsx`, `StageHud.tsx`, `CustomCursor.tsx`, `SpaceLayout.tsx`, `AmbientBackground.tsx`.
- **Remove unrelated asset:** `public/images/project/project-image.png` (or ensure excluded from `dist` / move to scratch/remove cleanly — let's delete or verify never referenced!).
