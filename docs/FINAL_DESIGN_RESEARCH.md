# FINAL DESIGN RESEARCH — THE ORBITAL ARCHIVE

**Date:** 2026-12-01  
**Methodology:** Live Chromium Playwright probes (`1440x900` desktop + wheel scroll + `390x844` mobile), Awwwards corpus teardowns (`awwwards-web-design`), direct inspection of `Satori-web` & `abhay-byte/threejs_portfolio` source repositories, and live inspection of `himanshsharma.me` + `GetLayers AI` cosmic scenes. Every entry below strictly separates **directly observed evidence** from **inferred behavior**.

---

## 1. Live Portfolio Research & Observations

### A. Jesper Landberg (`https://jesperlandberg.com/`) — Priority: Very High
- **Observed DOM & Technical Signals:**
  - Single-viewport fixed WebGL shell (`docHeight: 900`, `canvases: [{1440x900, absolute}]`), pure `#000` black ground (`rgb(0,0,0)`), crisp white ink (`rgb(255,255,255)`).
  - Typographic hierarchy uses one expressive sans family (`sans`, weight range `200..1000`): H1 `"Jesper Landberg — design engineer"` at `26.88px` (weight `700`), H2 `"Featured work"` / `"Elsewhere"` at `20.16px` (`700`), project titles (`"Nathan Riley"`, `"Casa Di Solare"`, `"The Lookback"`) at `17.28px` (`-0.864px` tight tracking), body at `13.44px`.
  - Navigation stripped to two architectural mode switches (`FEATURED`, `FULL`) — zero pill clutter.
  - Both desktop & mobile Playwright captures showed a centered black loader screen (`desktop_00..04` progress bar advancing slowly behind an active asset load while DOM text remained populated in background).
- **Separated Inference / Design Decision Extracted:**
  - *Keep:* Extreme typographic restraint (`#000` void + sharp contrast type), minimal 2-mode project filter (`FEATURED` / `ARCHIVE`), and curved spatial work browsing without boxed UI clutter.
  - *Reject:* Blocking initial paint behind a fullscreen black preloader wall; we will follow Awwwards "visible by default" so Hero copy and procedural WebGL render immediately on frame 1.

### B. Meer Mohsin (`https://www.meermohsin.me/`) — Priority: Very High
- **Observed (`mobile_00.png`, `mobile_01.png`, DOM probe):**
  - High-contrast dramatic editorial composition (`rgb(0,0,0)` base, deep crimson `#990000` / `#D60407` focal accents, full-bleed rim-lit portrait behind giant stencil display type `"IT WAS ALWAYS GOING TO BE THIS WAY."` rendered in `light-font` / `ruthie`).
  - Bottom fixed ruler-style progress indicator (`+ TENSION + IMMERSION + IMPACT +`) marks narrative beats across `19,496px` virtual scroll height.
  - Heavy desktop WebGL preload caused `22s` timeout on `domcontentloaded` + Playwright screenshot font lock; mobile degraded cleanly with zero horizontal overflow (`mobileOverflow: false`).
- **Design Decision Extracted:**
  - *Keep:* Theatrical rim-lighting contrast, disciplined narrative ruler/index bar at the edge instead of generic floating side panels, and asymmetric foreground/background layering between display type and subject.
  - *Reject:* Red-on-black comic/horror saturation (`#990000` low contrast on small text in `mobile_01`), multi-canvas bloat that locks first load, and placeholder copy (`LOREM IPSUM` seen in mobile DOM).

### C. Gil Huybrecht (`https://gilhuybrecht.com/`) — Priority: Very High
- **Observed (`mobile_00.png`, Playwright desktop `probe.json`, + verified `gil-huybrecht.json` teardown):**
  - Pure `#000` canvas with razor-sharp single-family medium sans (`16.32px` desktop / `17px` mobile), zero border radii, zero frosted cards.
  - Fixed minimal header (`Gil Huybrecht` left, `Profile, Email me` right). No box, no backdrop blur, no pill container.
  - Mobile (`390px`) omits WebGL cleanly (`canvases: []`) and renders project pairs (`Studio DADO`, `The Lookback`, `DoThings`, `Ray®`, etc.) as crisp 2-up horizontal frames separated by generous negative black space (`docHeight: 4440` on desktop; `mobileOverflow: false`).
  - Per verified Awwwards teardown (`gil-huybrecht.json`), desktop pairs DOM accessibility mirrors with shader-deformed WebGL planes that isolate hovered projects (dimming siblings to `0.2`) and bow on velocity (`paper-bow` shader). Desktop probe stayed at `0%` overlay after `7s` waiting for KTX2 texture download.
- **Design Decision Extracted:**
  - *Keep:* Pure dark negative space (`15–30%` breathing room), edge-pinned unboxed header (`Name` left, sparse index links right), unboxed visual project surfaces, focus isolation on hover, and disabling heavy 3D complexity cleanly on constrained/mobile viewports without breaking layout.
  - *Reject:* Gating the entire desktop viewport behind a `0%` WebGL asset counter.

### D. Gionatan Nese (`https://www.gionatannese.com/`) — Priority: High
- **Observed (`probe.json`):**
  - Light gallery mode (`rgb(255,255,255)` ground, `rgb(0,0,0)` ink) pairing `LayGrotesk` (`16px`) with editorial serif `Teodor` (`400`) inside a fixed `900px` single-viewport presentation.
  - Rich semantic structure (`h1` thesis statement -> `h2 Selected work` -> `h3` project titles `Tengile MalaMala Collection`, `Anchor`, `Ferrari 330 P4 Concept` -> `h2 Explorations`). Zero horizontal overflow on mobile.
  - Initial viewport remained visually masked on a single minimal square trigger (`desktop_00..04` white field with top-right trigger).
- **Design Decision Extracted:**
  - *Keep:* Clean serif + grotesk pairing (serif display voice for editorial inflection paired with disciplined grotesk for specifications and index metadata) and ultra-concise project thesis sentences.

### E. Brice Deguigne (`https://www.bricelab.dev/`) — Priority: High
- **Observed (`desktop_00.png`, `desktop_03.png`, `probe.json`):**
  - Precision Swiss instrument framing: `1px` architectural hairline gridlines with crisp corner crosshair ticks, vertical rotated telemetry caption (`SESSION 0X7F3A-BD` at `14px` in `PP Supply Sans Ultralight`), crisp tabular progress readout (`35%` at `96px`). Three WebGL canvases (`1440x900` + two micro-previews). Zero mobile overflow.
  - Stalled at `35%` preloader during headless desktop capture.
- **Design Decision Extracted:**
  - *Keep:* Hairline architectural crosshairs, tabular orbital telemetry stamps (`01 / 07`, sector coordinates), and crisp engineering precision — kept **whisper-quiet** (`<=12%` rule opacity) so it elevates rather than fights the editorial typography.

### F. Rauno Freiberg (`https://rauno.me/`) — Priority: Medium-High
- **Observed (`desktop_00.png`, `desktop_02.png`, `mobile_00.png`):**
  - Extreme restraint & horizontal artifact browsing: light architectural rail (`#ECECEC` ground with pure `#FFFFFF` frames), oversized geometric statement card opening (`"Rauno Freiberg is an Estonian interaction designer..."`), single center-top tick-mark minimap gauge (`▯ |||||||||||`) indicating exact track index without noisy navigation text.
- **Design Decision Extracted:**
  - *Keep:* Single linear tick-mark / orbital progress trajectory indicator replacing bulky HUD sidebars, and generous scale contrast between statement typography and index metadata.

### G. Brittany Chiang (`https://brittanychiang.com/`) — Priority: Medium-High
- **Observed (`desktop_00.png`, `desktop_02.png`, `mobile_00.png`):**
  - Deep slate surface (`~#0F172A`), sticky left identity rail (`Brittany Chiang` `48px`, `Frontend Engineer`, 1-sentence thesis, extending hairline nav `—— ABOUT` / `—— EXPERIENCE` / `—— PROJECTS`, bottom icon row) paired with a scrollable right column.
  - Experience entries (`JULY — DEC 2015` · `Creative Technologist Co-op · MullenLowe U.S.`) use **borderless open typography rows** with quiet subtle background highlight on hover instead of heavy outlined cards — making it effortless for recruiters/engineering managers to scan role, timeframe, impact, and tech stack (`14px` / `16px` crisp contrast).
- **Design Decision Extracted:**
  - *Keep:* Recruiter-grade scanability in Experience & Education (date column + role/company/outcomes column with hairline divider rows instead of nested glass boxes) and sticky/calm active section orientation.

### H. Syed Jawad Haider Rizvi (`https://jawadrizvi.com/v2/`) & Abhay Raj (`https://abhay-byte.web.app/`)
- **Observed:**
  - `jawadrizvi.com/v2/` (`mobile_00/01.png`, `#05060A` bg, `Space Grotesk` + `Inter`): Clean timeline hierarchy (`2018`, `2016`), but suffers from generic developer-template cues (gradient cyan-purple headline, 2x2 stat grid in Hero, `SCROLL` line footer). Avoid those template tropes.
  - `abhay-byte.web.app` & `abhay-byte/threejs_portfolio` source (`HeroCanvas.jsx`, `IntroScene.jsx`, `ContactCanvas.jsx`): Uses R3F + multiple heavy `.glb` models (`/models/Planet1.glb`, `/models/car.glb`, `/models/planets.glb`) causing an `89% Loading Models...` stall in headless Chrome and `0% -> 7%` desktop freeze. Source inspection shows `SunMaterial` (FBM solar granulation + Fresnel corona additive quad) and `NebulaMaterial` (plane at `z=-30`).
- **Design Decision Extracted:**
  - Do **NOT** load heavy external `.glb` meshes or stack 5 independent WebGL `<Canvas>` instances. Maintain **one persistent Three.js WebGL context** using procedural GLSL shaders and GPU-instanced geometry so Stage 01 paints instantaneously with zero loading lock.

### I. Satori Web (`NoesisNous/Satori-web` Source Inspection)
- **Observed (`src/components/Scene3D.jsx`):**
  - Lightweight single `<Canvas dpr={[1,2]}>`, spherical starfield distribution (`r = 4 + Math.random() * 9`, `PointMaterial depthWrite={false}`), pointer-responsive rotation damping (`mouse.current.x * 0.4`). Confirms keeping one persistent fixed canvas is the right architectural base (our existing vanilla `Three.js` + `Lenis` + `GSAP ScrollTrigger` engine in `CosmicBackground.tsx` and `ScrollMotionController.tsx` is already cleaner and avoids React-Reconciler per-frame overhead).

### J. GetLayers AI Cosmic References (`getlayers.ai/layer/*`) & Live `himanshsharma.me` Audit
- **GetLayers Observed (`desktop_00.png` captures):**
  - **`Orbital Winds`:** Deep shadow planet limb against near-black void, thin bright grazing solar horizon glow rising on the upper arc, luminous combed orbital streamlines wrapping the dark sphere surface. *Direct visual blueprint for our Hero Earth-limb / Stage 07 horizon finale!*
  - **`Event Horizon`:** *"Glowing white-gold ring of lensed light circles a perfectly black void on clean space, a thin orange/gold disc slicing across it"* — razor-sharp Einstein photon ring around a pure black shadow sphere on deep indigo/void `#05070B` (zero soupy mist!). *Direct blueprint for Stage 04 black hole.*
  - **`Starfield Close` & `Elliptical Galaxy`:** Warm amber/champagne dust points and subtle mint/bone stars floating across a dark indigo void rather than washed-out cyan smog.
- **Current Live `https://himanshsharma.me/` & Local Repo Comparison:**
  - Live `himanshsharma.me` runs an older `EB Garamond` + `Inter` site (`an Full-Stack|` typo in Hero, pill nav with `Services`/`Testimonials`, heavy particle swirl, glass cards).
  - Local repo (`3e58588` + Nemotron working changes) fixed content accuracy (`AI/ML Engineer`, real projects/experience) and added `CosmicBackground` + `Lenis`/`GSAP ScrollTrigger`, **but** failed visually due to: (1) 6 stacked additive terms in `nebulaFragmentShader` creating grey-blue fog, (2) `0.74` ambient floor on the sphere turning it into a flat grainy ball, (3) repetitive frosted `glass-panel` boxes across all sections, (4) fake macOS UI cards in `ProjectPreview.tsx`, and (5) Nemotron's broken TypeScript `Mission*/Sector*` rewrite.

---

## 2. Licensing & Asset Hygiene Decisions
- **Fonts (Self-Hosted):** ITF Fontshare open-license typefaces (`Zodiak` Regular + Italic for sculptural editorial serif display; `Switzer` Regular/Medium/Semibold for crisp Swiss neo-grotesque body & UI), downloaded directly to `public/fonts/` so zero third-party font requests can hang or fail. System monospace (`ui-monospace`, `SFMono-Regular`, `Consolas`) with `font-variant-numeric: tabular-nums` exclusively for compact orbital index/date/latency stamps.
- **Shaders & 3D Code:** 100% bespoke GLSL shaders and Three.js procedural geometry authored in this workspace (fixing `CosmicBackground.tsx` & integrating clean black-hole shader principles without copying third-party templates).
- **Imagery:** Only verified assets belonging to Himansh Sharma (`public/images/project/Examify.png`, `public/images/project/keplor.png` if scoped to Keplor work, crisp interactive canvas/SVG architectural telemetry diagrams for `Aura`, `Ghost`, and `SentimentAI` avoiding fake OS/chat chrome; explicitly excluding unrelated template `public/images/project/project-image.png`).
