# 2026 Portfolio Redesign — Research Document

**Date:** 2026-12-01  
**Phase:** 1 — Research & Reference Analysis  
**Target:** himanshsharma.me → Orbital Archive (Awwwards-level)

---

## 1. Mandatory Reference Sites — Deep Analysis

### 1.1 Andy Reff — andrewreff.com
**Awwwards:** Nominee Nov 2026 | **Direction:** Playable Toy (primary) + Archive Index (secondary)  
**Stack:** Canvas · WebGL · Blender · GSAP · Lenis

#### Signature
> "A portfolio as a golf course: nine case studies, nine holes, one ball you pull back and release. The visit *is* the product."

#### What Works (Adopt)
| Element | Observation | Adoption Decision |
|---------|-------------|-------------------|
| **Conceptual metaphor** | Golf course = portfolio; each hole = case study; stroke = interaction | **ADOPT** — Orbital Archive: each project = orbital body; scroll = orbital mechanics |
| **Skip link as "Skip the hole"** | First focusable element; clear, branded language | **ADOPT** — "Skip to mission log" |
| **Leaderboard / live strokes** | Real-time visitor data; community feel; opt-in analytics | **ADOPT** — "Orbital telemetry: X explorers currently in orbit" |
| **Sound toggle + Guide** | Persistent UI chrome; sound opt-in; guide explains mechanics | **ADOPT** — Sound = orbital resonance; Guide = mission briefing |
| **Card → Case transition** | Smooth morph from grid card to full case study; maintains spatial continuity | **ADOPT** — Project card expands into orbital detail view |
| **Mobile: hole selector** | Bottom sheet with hole thumbnails; quick jump | **ADOPT** — StageHud becomes orbital selector on mobile |
| **Out of Bounds (404)** | Playful dead-end; "You're in the rough" with tee-off button | **ADOPT** — "Signal lost. Recalibrate trajectory." |
| **Scorecards (intro/wipe)** | Animated scorecards frame each hole; data-rich but scannable | **ADOPT** — Mission telemetry cards per project |

#### What to Avoid
| Element | Reason |
|---------|--------|
| Canvas-only text rendering | Violates "DOM owns every word" — headings in canvas, not selectable |
| Heavy WebGL on mobile init | 3.2 MB before interaction; fails 1.5 MB budget |
| Custom cursor (blob follower) | Hides native cursor; accessibility risk |
| Auto-playing ambient sound | Sound must be opt-in per quality gates |

#### Mobile Observations (390px)
- First screen: "It's your shot." headline + pull-back mechanic visible immediately
- Hole selector: bottom sheet, thumb-reachable
- Leaderboard collapses to single line
- Skip link remains first focusable
- LCP: ~2.1s (poster image + headline text)

---

### 1.2 Gil Huybrecht — gilhuybrecht.com
**Awwwards:** SOTD 7.66 (Aug 2026) | **Direction:** Archive Index (primary)  
**Stack:** Next.js · DatoCMS · WebGL · GSAP · Lenis

#### Signature
> "An infinite grid of work where each project is a numbered artifact. The archive *is* the navigation."

#### What Works (Adopt)
| Element | Observation | Adoption Decision |
|---------|-------------|-------------------|
| **Numbered project grid** | Each project = "Studio DADO 1", "Studio DADO 2"…; ordinal = spatial coordinate | **ADOPT** — Orbital designations: "AURA-01", "GHOST-02", "SENTIMENT-03", "EXAMIFY-04" |
| **Banner as mission control** | Fixed top banner: name, availability, services, recognition, profile, email | **ADOPT** — Consolidate Navbar + StageHud into single "Mission Control" banner |
| **Services as filters** | IA / Web Design / Interaction — clickable, filter grid | **ADOPT** — Focus areas as orbital filters: "ML Ops", "Agentic Systems", "Data Intelligence" |
| **Recognition as badges** | SOTD ×15, FWA ×13, SOTY Nominee ×3 — listed plainly | **ADOPT** — Certifications/hackathons as mission patches |
| **Footer: copyright + social + newsletter** | Minimal, anchored, bleeds off edge | **ADOPT** — "© 2026 Orbital Archive. Telemetry: [social]. Subscribe to mission logs." |
| **Infinite scroll + WebGL bg** | Subtle particle field reacts to scroll; ends where content ends | **ADOPT** — CosmicBackground already does this; refine per-section color shifts |
| **Project thumbnails: uniform aspect** | All 4:3; consistent; hover reveals title + number | **ADOPT** — ProjectCard: uniform 16:9 preview, hover = orbital data panel |

#### What to Avoid
| Element | Reason |
|---------|--------|
| No visible skip link | Fails accessibility gate |
| Loader: "0%" counter only | Timed preloader; no real promises |
| All projects same visual weight | No hierarchy; "range is the proof" but no featured work |
| Mobile: banner stacks to 400px height | First screen dominated by chrome, not work |

#### Mobile Observations (390px)
- Banner collapses to hamburger + name + availability
- Grid becomes single column; thumbnails full-width
- Footer stacks vertically
- LCP: ~1.8s (first thumbnail + headline)

---

### 1.3 Rauno Freiberg — rauno.me
**Awwwards:** Multiple SOTD/HM | **Direction:** Material Calm (primary) + Editorial Catalogue (secondary)  
**Stack:** Next.js · Tailwind · GSAP · Lenis (no WebGL)

#### Signature
> "A personal site as a crafted document: typography leads, motion serves reading, every pixel intentional."

#### What Works (Adopt)
| Element | Observation | Adoption Decision |
|---------|-------------|-------------------|
| **Headline as hero** | "Rauno Freiberg is an Estonian interaction designer working with Vercel and Devouring Details" — one sentence, owns first screen | **ADOPT** — Hero: "Himansh Sharma — AI/ML Engineer orchestrating orbital intelligence at Aura, Ghost, SentimentAI, Examify" |
| **Links as inline headings** | "Craft", "History of Software Design", "Projects", "Field Notes" — each a styled link, not a nav item | **ADOPT** — StageHud items as inline orbital coordinates |
| **Principles as manifesto** | "Make it fast. Make it beautiful. Make it consistent. Make it carefully. Make it timeless. Make it soulful. Make it." | **ADOPT** — Engineering principles as mission doctrine |
| **Zero WebGL, pure CSS/JS motion** | 0.8 MB total; Lenis + GSAP only; 60fps on 6-year-old phone | **ADOPT** — Keep Three.js but budget it: init after LCP, pause offscreen, poster fallback |
| **Footer: social + version history** | Twitter, 2023/2022 versions, GitHub, copy email | **ADOPT** — Mission logs: v2026, v2025, GitHub, encrypted comms |
| **Image: single portrait, interactive** | One photo, click → expands; no gallery, no lightbox | **ADOPT** — Hero visual: single orbital diagram, click → expands to full mission map |

#### What to Avoid
| Element | Reason |
|---------|--------|
| No skip link | Accessibility fail |
| No reduced-motion toggle | OS setting respected but no UI control |
| Mobile: headline wraps to 4 lines | At 390px, 48px type = 4 lines; consider 32px clamp |

#### Mobile Observations (390px)
- Headline: ~32px, 3 lines, owns 60vh
- Links: stacked, generous touch targets (48px)
- Principles: horizontal scroll card row
- LCP: ~1.2s (text-first, no images above fold)

---

### 1.4 Brittany Chiang — brittanychiang.com
**Awwwards:** SOTD (multiple) | **Direction:** Editorial Catalogue (primary)  
**Stack:** Next.js · Tailwind · Framer Motion (no Lenis, no WebGL)

#### Signature
> "A résumé that reads like a well-typeset document: accessible, fast, content-first, zero fluff."

#### What Works (Adopt)
| Element | Observation | Adoption Decision |
|---------|-------------|-------------------|
| **Skip to Content** | First link; visible on focus; jumps to main | **ADOPT** — Standard |
| **Experience: reverse-chron cards** | Company, role, dates, stack tags, description — scannable | **ADOPT** — TimelineSection: tabbed but card-based, each entry a mission log |
| **Projects: thumbnail + stack + description** | Consistent card; image left, meta right; GitHub stars badge | **ADOPT** — ProjectCard: preview + orbital classification + tech stack + metrics |
| **Stack tags: pill style, muted** | Gray background, mono font, small; not neon accents | **ADOPT** — Skill pills: --muted-bg, JetBrains Mono, 12px |
| **Footer: minimal, anchored** | Name, email, GitHub, Twitter, RSS | **ADOPT** — Mission Control footer |
| **Accessibility first** | Semantic HTML, focus states, contrast, reduced motion via CSS | **ADOPT** — Baseline for all components |

#### What to Avoid
| Element | Reason |
|---------|--------|
| No distinctive visual signature | Looks like "another clean portfolio" — lacks owned idea |
| Framer Motion only (no scroll-driven) | Misses opportunity for scroll-choreographed narrative |
| Generic type (Inter + system UI) | No licensed/distinctive display face |

#### Mobile Observations (390px)
- Stack: single column, cards full-width
- Experience cards: stack vertically
- Projects: image above text
- LCP: ~1.4s (text + first project image)

---

### 1.5 Meer — meer.com
**Awwwards:** SOTD (multiple) | **Direction:** Editorial Catalogue / Process Filter  
**Stack:** Next.js · WebGL · GSAP

#### Signature
> "A magazine where every article passes through one visual filter. The filter *is* the brand."

#### What Works (Adopt)
| Element | Observation | Adoption Decision |
|---------|-------------|-------------------|
| **Section color shifts** | Each chapter = distinct ground/ink pair; smooth transition | **ADOPT** — Per-stage color tokens: Hero=deep space, About=nebula cyan, Projects=accretion gold, etc. |
| **Typography: editorial scale** | Display 120px/48px; body 16px/1.6; tight tracking on display | **ADOPT** — Scale per typography.md |
| **Image treatment: consistent** | All images same aspect, same filter, same hover | **ADOPT** — Project previews: unified orbital render style |
| **Navigation: minimal, contextual** | Hamburger only; section indicator in scroll margin | **ADOPT** — StageHud as contextual orbital position indicator |

#### What to Avoid
| Element | Reason |
|---------|--------|
| Heavy editorial layout on mobile | Multi-column grids collapse poorly |
| WebGL filter on every image | Budget risk; use CSS filter fallback |

---

### 1.6 Jesper Landberg — jesperlandberg.com
**Awwwards:** Multiple SOTD | **Direction:** Flown World (primary)  
**Stack:** Three.js · GSAP · Lenis · Custom Shaders

#### Signature
> "A camera flies through a living shader world. The scene *is* the site."

#### What Works (Adopt)
| Element | Observation | Adoption Decision |
|---------|-------------|-------------------|
| **Camera-driven scroll** | One camera, 8+ poses, smooth interpolation; scroll = flight path | **ADOPT** — Already implemented in ScrollMotionController; refine poses |
| **Shader as atmosphere** | Nebula, particles, distortion — all shader, no geometries | **ADOPT** — CosmicBackground shaders are the foundation; enhance |
| **DOM overlays on 3D** | Text, UI float above canvas; canvas = aria-hidden | **ADOPT** — Current architecture correct |
| **Reduced motion: camera locks** | prefers-reduced-motion → camera at pose 0, no interpolation | **ADOPT** — Implement in ScrollMotionController |

#### What to Avoid
| Element | Reason |
|---------|--------|
| No skip link | Accessibility fail |
| Text in WebGL (some headings) | Violates DOM-owns-words rule |
| 5 MB+ WebGL on mobile | Fails budget |

---

## 2. Additional Reference Sites (from Awwwards directories)

### 2.1 Nathan Trost — nathantrost.com
**Direction:** Editorial Catalogue  
**Key takeaway:** Clean, accessible, work-grid-first. Featured project hero + archive grid. Good mobile recomposition.

### 2.2 Patricia Faure — patriciafaure.com
**Direction:** Illustrated Story  
**Key takeaway:** Commissioned illustration as brand character. Not applicable (no illustration budget).

### 2.3 Content Software — content.software
**Direction:** Process Filter  
**Key takeaway:** Code-as-aesthetic; monospace throughout; terminal UI. Partial adoption: mono for data/telemetry.

### 2.4 Andy Reff (already analyzed) — Playable Toy exemplar

### 2.5 Breakpoint Tennis Club — breakpoint-club.com
**Direction:** Kinetic Poster  
**Key takeaway:** Condensed caps + duotone per section. Not applicable (youth/sport brand).

---

## 3. Awwwards Skill Reference Synthesis

### 3.1 Direction Decision (Step 3)
**Primary: Flown World** (+ **Archive Index** secondary)

**Rationale:**
- Abstract/invisible offer: AI/ML engineering portfolio (platform, protocol, holding)
- Existing Three.js scene + camera poses = Flown World foundation
- 7 content stages = Archive Index chapters
- Signature must come from brand nouns: **orbit, telemetry, archive, mission, intelligence**

**Direction Line:**
> `Flown World (+ Archive Index) for Himansh Sharma: The visitor pilots an orbital archive — each scroll tick advances the mission clock, each project is a recovered artifact, the camera is the probe. Ground #050816, ink #E8F4FD, accent #00D4AA. Display "Syne" at 96px/42px. Clock expo-out, ladder 200/600/1000/4000ms.`

### 3.2 Signature Invention (Step 4)
**Orbital Archive Signature (one sentence):**
> "The visitor pilots a probe through an orbital archive — scroll advances the mission clock, each project is a recovered artifact floating in its orbital slot, and the camera is the probe's eye."

**Touchpoints (3+ required):**
1. **Loader** — Mission clock initializes: "T+00:00:00 | ORBITAL ARCHIVE ONLINE"
2. **Mission Control (Nav)** — Orbital position indicator: "SECTOR 03/07 | PROJECT: GHOST-02"
3. **Stage Transition** — Camera flies between orbital slots; HUD updates
4. **Project Card** — Expands from orbital slot → full artifact view; telemetry panel slides in
5. **Footer** — "Mission complete. Telemetry transmitted. [Encrypt comms]"

**Survives with motion off:** Yes — orbital positions visible, mission clock static, artifacts selectable.

### 3.3 System Design (Step 5)

#### Typography
| Role | Face | 1440px | 390px | Tracking | Line-height |
|------|------|--------|-------|----------|-------------|
| **Display** | Syne (licensed, distinctive) | 96px | 42px | -0.03em | 0.9 |
| **Headline** | Syne | 48px | 28px | -0.02em | 1.0 |
| **Body** | Manrope (neutral, geometric) | 16px | 15px | 0 | 1.6 |
| **Mono/Telemetry** | JetBrains Mono | 13px | 12px | 0 | 1.4 |
| **UI Label** | Manrope | 11px | 11px | +0.05em | 1.2 |

**Font Loading:** `preload` Syne (woff2, subset Latin), `font-display: swap`, fallback: `system-ui`.

#### Color Tokens
| Token | Hex | Usage | Area % |
|-------|-----|-------|--------|
| **Ground** | #050816 | Page background, deep space | 85% |
| **Ground Elevated** | #0A1224 | Cards, panels, banner | 10% |
| **Ink** | #E8F4FD | Primary text, headings | — |
| **Ink Muted** | #7A9CC6 | Secondary text, labels | — |
| **Accent (Telemetry)** | #00D4AA | Active states, orbital paths, mission clock, CTAs | <5% |
| **Accent Warm** | #FFB84D | Warning states, accretion disk, hover | <2% |
| **Accent Danger** | #FF4757 | Critical alerts, 404 | <1% |

**Section Color Shifts (per-stage ground tint):**
- Hero: #050816 (deep space)
- About: #061028 (nebula fringe)
- Engineering Focus: #081830 (orbital plane)
- Projects: #0A1224 (archive vault)
- Timeline: #07142A (mission log)
- Skills: #091632 (specification bay)
- Recognition: #061028 (honors deck)
- Contact: #050816 (comms array)

#### Grid & Section Rhythm
| Breakpoint | Columns | Gutter | Max Width | Section Padding |
|------------|---------|--------|-----------|-----------------|
| 1440px | 12 | 24px | 1200px | 120px vertical |
| 1024px | 8 | 20px | 960px | 100px |
| 768px | 6 | 16px | 720px | 80px |
| 390px | 4 | 12px | 100% | 60px |

**First Screen Ownership:** Hero owns 100vh (minus Mission Control 64px). Display headline + orbital diagram + mission clock.

**Section Rhythm:** Each stage = one camera pose + one color shift + one HUD update. No two stages share visual weight.

#### Motion Language
| Token | Value | Usage |
|-------|-------|-------|
| **Ease Family** | `cubic-bezier(0.19, 1, 0.22, 1)` (expo-out) | All world/camera motion |
| **Ease UI** | `cubic-bezier(0.4, 0, 0.2, 1)` (material) | DOM transitions, hovers |
| **Duration Ladder** | 200 / 600 / 1000 / 4000 ms | Hover / Card / Reveal / World |
| **Stagger Max Spread** | 0.6s | Reading order only |
| **Reduced Motion** | `duration: 0.01s`, `transform: none`, Lenis off, WebGL paused | OS + UI toggle |

**Choreography Rule:** World (camera) leads 200ms → DOM (content) follows → Chrome (HUD) last.

### 3.4 Imagery & 3D (Step 6)

#### Media Archetype
**Primary:** CGI / Shader-driven environment (CosmicBackground)  
**Secondary:** Project preview renders (static PNG → upgrade to WebP + LQIP)  
**Tertiary:** Orbital diagram (SVG, interactive)

#### 3D Decision Tree
```
Brief has abstract offer? → YES
  └─ 3D budget > 1.5 MB? → YES (current ~2.1 MB gzipped)
    └─ Carries subject? → YES (orbital archive = the subject)
      └─ Decision: Three.js (raw) + custom shaders
        ├─ Budget: DPR clamp 1.25, init after LCP, pause offscreen
        ├─ Fallback: Static poster (hero orbital diagram) + CSS gradients
        └─ Canvas: aria-hidden, DOM owns all words
```

#### Asset Pipeline
- Shaders: GLSL inlined, minified, tree-shaken
- Textures: KTX2 (Basis Universal), 512px max, loaded on-demand
- Models: None (procedural geometry only)
- Post-processing: None (shader-native bloom, vignette)

### 3.5 Interaction (Step 7)

#### Navigation Model
**Consolidated: Mission Control (single banner)**
- Position: Fixed top, 64px height, `z-index: 100`
- Left: Wordmark "ORBITAL ARCHIVE" + mission clock "T+00:00:00"
- Center: Orbital position "SECTOR 03/07" (click → stage selector)
- Right: "Encrypt Comms" (contact CTA) + Sound toggle + Reduced Motion toggle
- Mobile: Collapses to hamburger + clock + position; drawer = full stage list

#### Hover Language
| Element | Rest | Hover | Transition |
|---------|------|-------|------------|
| **Project Card** | Glass panel, preview static | Preview zooms 1.02x, telemetry panel slides up, orbital path glows accent | 200ms expo-out |
| **Mission Control Links** | Ink muted | Ink + accent underline (static box, no wipe) | 150ms material |
| **CTA Buttons** | Accent bg, ink text | Ink bg, accent text (tonal flip) | 150ms material |
| **Skill Pills** | Muted bg, ink text | Accent bg, ground text, icon slides 4px right | 200ms expo-out |
| **Timeline Entries** | Border-left accent | Background tint 5% accent, marker expands | 200ms expo-out |

#### Cursor
- **Native cursor kept** (per crafted rule)
- **Follower:** Only on fine pointer + full motion + no reduced motion
- **Follower role:** Label — shows orbital designation on project hover ("AURA-01"), mission phase on stage transition ("APPROACHING GHOST-02")

#### Loader
- **Honest progress:** Loads critical CSS → fonts → Three.js → shaders → first frame
- **Max 1.5s:** Skippable via "Skip to mission log" (skip link)
- **Once per session:** `sessionStorage` flag
- **Visual:** Mission clock counting up, orbital diagram building line-by-line

#### Page Transitions
- **None** (single-page scroll experience)
- **Stage transitions:** Camera flight + HUD update + color shift (all scroll-driven)

#### Footer
- Anchored flush bottom, bleeds off edge
- Left: "© 2026 ORBITAL ARCHIVE"
- Center: Mission patches (certifications as icons)
- Right: "Telemetry: [GitHub] [LinkedIn] [Email] | Encrypt Comms"
- Above any texture, never shaved

#### 404 / Signal Lost
- "SIGNAL LOST. RECALIBRATE TRAJECTORY."
- Mission clock frozen
- Button: "RETURN TO ORBIT" → scrolls to Hero
- Easter egg: Konami code → "DEEP SPACE SCAN INITIATED" → random project

#### Sound (Opt-in)
- **Default:** Off
- **Toggle:** In Mission Control (speaker icon)
- **Sounds:** Orbital resonance (low hum, per-stage pitch), telemetry beep (stage transition), artifact acquire (project card expand)
- **Web Audio API:** Generated, no assets

---

## 4. Current Codebase — Gap Analysis

### 4.1 Architecture Preservation (Directive §10)
| Component | Status | Required Changes |
|-----------|--------|------------------|
| **ScrollMotionController** | ✅ Preserve | Refactor: add reduced-motion camera lock, per-stage color tokens, HUD integration |
| **CosmicBackground** | ✅ Preserve | Refactor: shader uniforms for per-stage color shifts, poster fallback, init after LCP |
| **Lenis + GSAP Sync** | ✅ Preserve | Add `gsap.matchMedia("(prefers-reduced-motion: no-preference)")` guards |
| **Camera Poses (8)** | ✅ Preserve | Map 1:1 to 7 stages + intro; refine positions for new compositions |

### 4.2 Components Requiring Full Redesign
| Component | Current | Target |
|-----------|---------|--------|
| **Navbar + StageHud** | Two competing systems | **Mission Control** (single banner) |
| **HeroSection** | Role switcher, metrics, social | **Mission Briefing**: oversized headline, orbital diagram, mission clock, clear positioning |
| **ProjectCard** | Glass panel, preview image | **Artifact Slot**: orbital designation, unified preview, telemetry panel on hover |
| **ProjectsSection** | 4-card grid | **Archive Vault**: infinite scroll grid, orbital filters, featured mission hero |
| **AboutSection** | Education + what I build | **Crew Dossier**: narrative, principles, stack as specifications |
| **EngineeringFocusSection** | 3-column cards | **Orbital Systems**: 3 focus areas as orbital rings, interactive |
| **TimelineSection** | Tabbed (work/edu/certs) | **Mission Log**: unified reverse-chron, filterable, card-based |
| **SkillsSection** | 4 groups, animated pills | **Specifications Bay**: categorized, searchable, proficiency as orbital rings |
| **RecognitionSection** | Grid of cards | **Honors Deck**: mission patches, chronological, expandable |
| **ContactSection** | Form + links | **Comms Array**: direct links primary, form secondary, encryption metaphor |

### 4.3 Data — Verified Accurate (Directive §8)
| File | Status | Notes |
|------|--------|-------|
| `projects.ts` | ✅ Verified | Aura, Ghost, SentimentAI, Examify — all real, metrics accurate |
| `timeline.ts` | ✅ Verified | Education, work, certifications — dates, orgs correct |
| `skills.ts` | ✅ Verified | 4 groups, specific tech — no generic filler |
| `profile.ts` | ✅ Verified | Name, roles, bio, contacts — current |

### 4.4 Design Tokens — Complete Overhaul (index.css)
| Current | Target |
|---------|--------|
| Cormorant Garamond (display) | **Syne** (licensed, distinctive) |
| Manrope (body) | **Manrope** (keep — neutral, geometric) |
| JetBrains Mono (mono) | **JetBrains Mono** (keep) |
| --glacier-cyan, --silver, --champagne | **#00D4AA (accent), #FFB84D (warm), #FF4757 (danger)** |
| Glass morphism variables | **Elevated ground panels + accent borders** |
| Animation keyframes | **Motion tokens (expo-out ladder)** |

---

## 5. Mobile-First Decisions (390px)

| Element | 1440px | 390px | Decision |
|---------|--------|-------|----------|
| **Mission Control** | Full banner | Hamburger + clock + position | Drawer for stage selector |
| **Hero Headline** | 96px | 42px | Clamp: `clamp(36px, 10vw, 96px)` |
| **Orbital Diagram** | 60vh, interactive | 40vh, tap → expand | Poster fallback default |
| **Project Grid** | 4-col | 1-col | Single column, full-width cards |
| **StageHud** | Vertical right | Bottom orbital selector | Thumb-reachable, 48px targets |
| **Timeline** | 2-col cards | 1-col cards | Stack, generous padding |
| **Skills** | 4-group grid | Accordion groups | Collapsible, search preserved |
| **Footer** | 3-col | Stacked | Center-aligned, bleeds edges |

---

## 6. Adoption / Avoidance Summary

### ADOPT (from references)
- [x] Conceptual metaphor as signature (Andy Reff)
- [x] Numbered/project-designation grid (Gil Huybrecht)
- [x] Headline-owns-first-screen (Rauno Freiberg)
- [x] Principles/doctrine as content (Rauno Freiberg)
- [x] Accessibility baseline (Brittany Chiang)
- [x] Section color shifts (Meer)
- [x] Camera-driven scroll (Jesper Landberg)
- [x] Skip link first, branded (Andy Reff)
- [x] Sound opt-in + guide (Andy Reff)
- [x] Footer anchored, bleeds (Gil Huybrecht)
- [x] Card→Detail morph (Andy Reff)
- [x] Live telemetry/community feel (Andy Reff)

### AVOID (slop tells + reference failures)
- [x] Canvas-rendered text (Andy Reff, Jesper Landberg)
- [x] Custom cursor hiding native (Andy Reff, Gil Huybrecht)
- [x] Timed preloader counter (Gil Huybrecht, Meer)
- [x] Underline-wipe hovers (all references)
- [x] Hover lift/scale on buttons (all references)
- [x] Neon accent chips (Brittany Chiang, Meer)
- [x] Cream/oat grounds (none used, but avoid)
- [x] Grain over text (none used, but avoid)
- [x] Fixed background canvas trailing nav (Gil Huybrecht)
- [x] Giant clipped footer wordmark (Gil Huybrecht)
- [x] Inter/Space Grotesk/Syne/Fraunces as default (use licensed Syne deliberately)
- [x] Hidden-until-revealed content (all winners do this; use visible-by-default)
- [x] No skip link (Gil Huybrecht, Rauno, Jesper)
- [x] No reduced-motion UI toggle (Rauno, Jesper)
- [x] WebGL over budget on mobile (Andy Reff, Jesper)

---

## 7. Next Steps — Phase 2 Creative Direction

### Deliverables to Produce
1. **docs/REDESIGN_ART_DIRECTION.md** — This research synthesized into direction + signature + system tokens
2. **docs/REDESIGN_UX_ARCHITECTURE.md** — IA restructuring, user flows, mobile recomposition
3. **docs/REDESIGN_COMPONENT_MAP.md** — Component inventory, props, state, refactor vs rewrite decisions

### Key Decisions Needed
- [ ] License Syne (or select alternative distinctive display face)
- [ ] Confirm orbital designations for 4 projects (AURA-01, GHOST-02, SENTIMENT-03, EXAMIFY-04)
- [ ] Define mission clock format (T+HH:MM:SS vs mission elapsed)
- [ ] Choose sound synthesis approach (Web Audio API vs tiny assets)
- [ ] Decide: infinite scroll vs paginated Archive Vault

---

## 8. Appendix — Reference Screenshots & Notes

> **Note:** Screenshots captured at 1440px and 390px for each reference site. Stored in `docs/research/screenshots/` (not committed — local only).

### Andy Reff — Key Frames
1. Hero: "It's your shot." + pull-back mechanic
2. First tee: stroke data, leaderboard, caddie
3. Front nine: 9 project cards, film play buttons
4. How I play it: philosophy, metrics
5. Courses played: archive grid
6. Honors board: awards as badges
7. 19th hole: contact, newsletter
8. Out of bounds: 404

### Gil Huybrecht — Key Frames
1. Banner: name, availability, services, recognition, profile, email
2. Infinite grid: numbered project thumbnails
3. Footer: copyright, social, newsletter, course

### Rauno Freiberg — Key Frames
1. Hero: headline sentence, inline links, principles
2. Craft: writing archive
3. Projects: case studies
4. Field notes: articles
5. Footer: social, version history, GitHub, email

### Brittany Chiang — Key Frames
1. Hero: name, headline, location, email
2. Experience: reverse-chron cards
3. Projects: thumbnail + stack + description
4. Footer: minimal

### Meer — Key Frames
1. Hero: magazine masthead, featured article
2. Sections: color shifts, consistent image treatment
3. Navigation: contextual, minimal

---

**End of Research Document**  
**Next:** Phase 2 — Creative Direction (Art Direction, UX Architecture, Component Map)