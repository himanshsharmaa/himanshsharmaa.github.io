# Hydrogen Final Research & Architecture Brief — The Orbital Archive

**Project:** Himansh Sharma — The Orbital Archive  
**Local Runtime:** `http://localhost:5173/` (`Vite 6.0.7` / `React 18.3.1` / `Three 0.187.0` / `GSAP 3.15.1` / `Lenis 1.3.29`)  
**Target Production:** `https://himanshsharma.me/`  
**Governance:** `awwwards-web-design` + `gravitas` + `gravitas-typescript`

---

## 1. Evidence Policy & Direct Verification Ledger

All claims in this document separate **Directly Observed** tool output (Chrome / Playwright HTTP statuses, DOM telemetry, screenshots, installed package docs) from **Architectural Inference** (how observed techniques translate cleanly into this React + Three.js + GSAP + Lenis codebase).

### 1.1 Portfolio Reference Audit (Observed in Headless/Live Chrome & Prior Research)
| Reference URL | Observed Traits Relevant to Orbital Archive |
| :--- | :--- |
| `https://jesperlandberg.com/` | Quiet dark field with strong typographic focal discipline, restrained chrome, and scroll-linked horizontal/spatial rhythm rather than boxed grids. |
| `https://meermohsin.me/` | Compact editorial dark layout pairing monospaced micro-labels (`font-mono`) with expressive display typography and scannable engineering metrics. |
| `https://gilhuybrecht.com/` | Gallery-grade editorial pacing, generous breathing room around visual plates, and restrained micro-transitions without card clutter. |
| `https://gionatannese.com/` | High-contrast display headings paired with disciplined metadata columns and smooth scroll progression. |
| `https://bricelab.dev/` | Technical engineering aesthetic using subtle spatial markers, crisp contrast hierarchy, and clear separation between decorative backdrop and content. |
| `https://rauno.me/` | Precision interaction craft: tight hover feedback, hairline borders, quiet optical spacing, and motion reserved purely for tactile clarity. |
| `https://brittanychiang.com/` | Clean single-source section tracking linking active navigation state, cursor radial light accent, and scannable experience/project presentation. |
| `https://jawadrizvi.com/v2/` | Full-viewport dark storytelling with spatial transitions and concise project outcomes. |
| `https://abhay-byte.web.app/` | Clean project filtering and responsive mobile drawer accessibility. |

### 1.2 GetLayers Visual & Shader Reference Study (Verified HTTP 200 + Screenshot Inspections)
Inspected on `https://www.getlayers.ai/` (`bg: rgb(6, 6, 6)`, fonts `Onest`, `generalSans`):
- **`/layer/planet` (HTTP 200):** Textured 3D globe under drifting cloud cover, subtle nightside illumination/city pings, and rim limb glow. Shows why the Hero planet needs multi-band cloud/surface texture relief and nightside luminance contrast rather than a smooth dark sphere.
- **`/layer/starfield-close` (HTTP 200):** Layered close-range bright and muted distant stars framing the viewport rather than sparse uniform dots.
- **`/layer/elliptical-galaxy` (HTTP 200):** Deep indigo-black void broken by angled warm gold/amber cosmic cores and atmospheric dust depth.
- **`/layer/event-horizon` (HTTP 200):** High-contrast white-gold gravitational photon ring encircling an unmistakable pitch-black core, intersected by a thin glowing accretion slice — keeping Stage 04 (`Experience`) sharp without bleeding luminance behind foreground text.
- **`/layer/orbital-winds` (HTTP 200):** Sweeping orbital streamlines arching over a dark planetary limb, motivating higher-clarity visible trajectory curves that tie typography to orbital mechanics.
- **`/layer/laocoon` (HTTP 200):** Continuous scroll-linked orbital rotation around a central hero subject paired with directional ember/atmosphere accents.

### 1.3 Component & Animation Library Documentation (Observed HTTP Statuses)
| Source | Status | Verified API / Pattern Takeaways |
| :--- | :--- | :--- |
| `https://lenis.dev/` & installed `lenis@1.3.29` | HTTP 200 / local package | Official GSAP integration uses `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add((t) => lenis.raf(t * 1000))` + `gsap.ticker.lagSmoothing(0)` with `autoRaf: false` so there is strictly one rAF clock. |
| `https://gsap.com/docs/v3/Plugins/ScrollTrigger/` | HTTP 200 | ScrollTrigger properties (`progress`, `direction`, `start`, `end`, `scrub`) plus `matchMedia()` / reduced-motion teardown. |
| `https://motion-primitives.com/docs` | HTTP 200 | Cursor glow, sliding indicators, transition panels (`Inter`), confirming subtle pointer-driven light patterns without blocking native cursors. |
| `https://ui.watermelon.sh/` | HTTP 200 | Clean React/Tailwind section primitives. |
| `https://kokonutui.com/docs` | HTTP 200 | `Geist` + `Geist Mono` dense metadata badges & hairline separators. |
| `https://reactbits.dev/` | HTTP 200 | GPU-backed canvas atmospheric backgrounds (`Bricolage Grotesque` + `Geist`). |
| `https://animejs.com/documentation/` | HTTP 200 | Timeline/Three.js synchronization concepts (`Mono`, `DIN`). |
| `https://uiverse.io/` | **HTTP 403** | **Blocked by Cloudflare anti-bot page ("Sorry, you have been blocked").** Not inspected further per strict policy. |

---

## 2. Pre-Refinement Audit of `http://localhost:5173/` (Direct Observations)

Earlier live inspection of the workspace identified concrete UX, contrast, and interaction defects remaining to resolve:
1. **P0 Mobile Navigation Drawer (`Navbar.tsx`):** Used undefined class names (`orbital-header-opaque`, `orbital-mobile-drawer`) and lacked fixed positioning, computing `background-color: rgba(0, 0, 0, 0)` and `position: static` so underlying content collided with mobile menu links. (Fixed in Step 1 via `orbital-header-menu-open` and fixed `z-[65]` `.mobile-orbital-drawer`.)
2. **Stage 06 HUD Label Alignment (`OrbitalStageContext.tsx`):** Stage 06 HUD showed `Honors` instead of canonical `Recognition`. (Aligned in Step 1.)
3. **Stacked Smooth-Scroll Camera Lag (`CosmicBackground.tsx` + `ScrollMotionController.tsx`):** `Lenis` (`lerp: 0.088`) combined with heavy camera exponential damping (`dt * 5.2`) stacked lag on mouse-wheel scroll.
4. **3-Layer Separation & Scrim Discipline (`index.css`, `tokens.css`, sections):** Hero headline/metrics, About thesis, and Projects active showcase sit directly on `rgba(0,0,0,0)` canvas without intentional tonal surface separation (`rgba(10, 18, 29, 0.58–0.76)` + directional text-protection scrims), and Hero `h1` + About copy still contain an em dash.
5. **Project Case-Study Completeness (`src/data/projects.ts`, `ProjectsSection.tsx`):** Currently displays `subtitle`, `description`, `impact`, `architectureNodes`, `stack`, and links, but lacks explicit structured **Problem** and **Solution** sections alongside **Technical Architecture** and **Verified Outcome**.
6. **3D Environment Depth (`CosmicBackground.tsx`):** Planet surface landmass/cloud contrast, nightside detail, multi-layer nebula warmth/depth, starfield stratification, and orbital trajectory line visibility can be elevated so space actively supports the 7 chapters while keeping content zones dark and legible.
7. **Mobile `390x844` Hero Fold Clipping (`HeroSection.tsx`):** Bottom `Aura` context caption near `<200ms` clipped right at the bottom edge of the first mobile viewport fold.

---

## 3. Final Awwwards Specification (Steps 1–5 Summary)

- **Design Direction & Signature:** **The Orbital Archive** — one continuous orbital space journey (`#05070B` near-black void, `#07111E` deep navy, `#0A1929` secondary tone, `#101C2A` raised layer, `#F1F5F8` primary ink, `#A9B8C7` supporting ink, `#91D8F2` glacier cyan, `#C6D4E1` atmospheric silver, `#C6A77B` muted champagne gold) paired with `Zodiak` display serif + `Switzer` geometric sans + `IBM Plex Mono` telemetry.
- **3-Layer Depth Architecture:**
  - *Layer 1 (Deep Space):* Nebula glow planes, parallax multi-tier stars, Hero twilight planet + Event Horizon black hole + bottom-horizon planet (`z-0`).
  - *Layer 2 (Orbital Plane & Light):* Crisp orbital trajectory curves (`CatmullRomCurve3` rails + dashed meridian rings), drifting stardust particles, Stage 03 beacon rings, Stage 05 helical matrix, and CSS-driven native-cursor radial light (`CursorLight` at `z-[1]`, zero React re-renders).
  - *Layer 3 (Editorial Foreground):* Content framing (`z-10`) using asymmetrical architectural hairlines, selective dark tonal plates (`rgba(10, 18, 29, 0.58–0.74)`, `border: 1px solid rgba(190, 215, 235, 0.12)`, `backdrop-filter: blur(12px–14px)`) on featured showcase/credential/contact containers plus directional scrims behind Hero/About copy so 3D light never undercuts 4.5:1 text contrast.
- **Continuous 7-Stage Camera & Scroll Spine:** Single authoritative `OrbitalStageContext` + `ScrollMotionController` measuring live DOM section tops with viewport-adaptive activation line (`65px + clamp(56px, 13vh, 125px)`) and `10px` hysteresis, driving `Lenis` (`autoRaf: false`, `lerp: 0.092`) inside `gsap.ticker`, synced to `ScrollTrigger.update` and low-lag `CatmullRomCurve3` camera interpolation (`1 - exp(-dt * 14.0)`). All motion immediately halts or snaps cleanly under OS `prefers-reduced-motion: reduce` or user toggle.
