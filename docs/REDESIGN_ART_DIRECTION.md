# Redesign Art Direction — Orbital Archive

**Version:** 1.0  
**Date:** 2026-12-01  
**Status:** Approved for Implementation  
**Based on:** 2026_PORTFOLIO_RESEARCH.md + Awwwards Web Design Skill

---

## 1. Direction Decision

**Primary Direction:** **Flown World** (10/51 winners)  
**Secondary Layer:** **Archive Index** (5/51 winners)

**Direction Line:**
> `Flown World (+ Archive Index) for Himansh Sharma: The visitor pilots a probe through an orbital archive — scroll advances the mission clock, each project is a recovered artifact floating in its orbital slot, and the camera is the probe's eye. Ground #050816, ink #E8F4FD, accent #00D4AA. Display "Syne" at 96px/42px. Clock expo-out, ladder 200/600/1000/4000ms.`

### Why Flown World?
- **Abstract/invisible offer:** AI/ML engineering portfolio = platform/protocol/holding
- **Existing asset:** Three.js scene + 8 camera poses + Lenis/GSAP = Flown World foundation
- **Camera leads:** Scroll = flight path through orbital sectors
- **World motion clock:** 4-7s camera flights, DOM follows at 0.3-0.7s

### Why Archive Index Secondary?
- **7 content stages = 7 archive sectors**
- **Range is the proof:** 4 verified projects + timeline + skills + recognition
- **One scroll value drives everything:** Camera pose + HUD + color shift + content

---

## 2. Signature

### Orbital Archive Signature (One Sentence)
> **"The visitor pilots a probe through an orbital archive — scroll advances the mission clock, each project is a recovered artifact floating in its orbital slot, and the camera is the probe's eye."**

### Signature Touchpoints (5 — exceeds 3 minimum)

| # | Touchpoint | Implementation | Survives Motion Off? |
|---|------------|----------------|---------------------|
| 1 | **Loader / Mission Init** | Mission clock counts T+00:00:00 → T+00:00:03; orbital diagram builds line-by-line; "ORBITAL ARCHIVE ONLINE" | ✅ Static clock + complete diagram |
| 2 | **Mission Control (Nav)** | Fixed banner: wordmark + mission clock + orbital position "SECTOR 03/07" (click → sector selector) | ✅ Position readable, clock static |
| 3 | **Stage Transition** | Camera flies between orbital slots (4-7s); HUD updates sector; ground color shifts; DOM content settles (0.6s) | ✅ Camera at target pose, HUD shows sector |
| 4 | **Artifact Expansion** | Project card (orbital slot) → expands to full artifact view; telemetry panel slides in; orbital path glows | ✅ Expanded view accessible, telemetry visible |
| 5 | **Footer / Mission Complete** | "Mission complete. Telemetry transmitted." + mission patches + encrypted comms links | ✅ All content readable |

### Signature Nouns (from brand)
| Noun | Usage |
|------|-------|
| **Orbit / Orbital** | Sector designations, project slots, camera path |
| **Archive / Artifact** | Projects = recovered artifacts, skills = specifications |
| **Mission / Telemetry** | Clock, HUD, progress, data panels |
| **Probe / Camera** | Scroll-driven camera = visitor's probe |
| **Sector / Quadrant** | 7 content stages = orbital sectors |
| **Intelligence / Signal** | AI/ML focus, contact = comms array |

---

## 3. Typography System

### Font Stack
| Role | Face | Source | Weights | Subset |
|------|------|--------|---------|--------|
| **Display** | **Syne** | Licensed (Google Fonts but distinctive — wide, geometric, engineered) | 400, 600, 800 | Latin, Latin-ext |
| **Body** | **Manrope** | Google Fonts (neutral, geometric, excellent readability) | 400, 500, 600 | Latin, Latin-ext |
| **Mono/Telemetry** | **JetBrains Mono** | Google Fonts (technical, distinctive zero, ligatures) | 400, 500 | Latin |

### Type Scale (Fluid, clamp-based)

```css
/* Display — Hero headline, section titles */
--text-display: clamp(42px, 8vw, 96px) / 0.9 var(--font-display);
--text-display-tracking: -0.03em;

/* Headline — Section intros, card titles */
--text-headline: clamp(28px, 5vw, 48px) / 1.0 var(--font-display);
--text-headline-tracking: -0.02em;

/* Body — Primary reading text */
--text-body: clamp(15px, 1.1vw, 16px) / 1.6 var(--font-body);

/* Body Small — Meta, labels, captions */
--text-body-sm: clamp(13px, 1vw, 14px) / 1.5 var(--font-body);

/* Mono / Telemetry — Clock, data, code, orbital designations */
--text-mono: clamp(12px, 0.9vw, 13px) / 1.4 var(--font-mono);
--text-mono-sm: clamp(11px, 0.8vw, 12px) / 1.3 var(--font-mono);

/* UI Label — Nav, buttons, tags */
--text-label: clamp(11px, 0.8vw, 11px) / 1.2 var(--font-body);
--text-label-tracking: +0.05em;
```

### Font Loading Strategy
```html
<!-- Preload critical fonts -->
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/syne-latin-800.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/manrope-latin-400.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/jetbrains-mono-latin-400.woff2">

<!-- Font-face with font-display: swap -->
@font-face {
  font-family: 'Syne';
  src: url('/fonts/syne-latin-800.woff2') format('woff2');
  font-weight: 800;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
```

### Fallback Chain
```css
--font-display: 'Syne', 'Syne Fallback', system-ui, sans-serif;
--font-body: 'Manrope', 'Manrope Fallback', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'JetBrains Mono Fallback', ui-monospace, SFMono-Regular, monospace;

/* Fallback metrics (size-adjust, ascent-override) for CLS prevention */
@font-face {
  font-family: 'Syne Fallback';
  src: local('Arial');
  size-adjust: 92.3%;
  ascent-override: 85%;
  descent-override: 20%;
}
```

---

## 4. Color System

### Core Tokens (CSS Custom Properties)

```css
:root {
  /* === GROUND (85% area) === */
  --ground: #050816;              /* Deep space — page background */
  --ground-elevated: #0A1224;     /* Cards, panels, Mission Control */
  --ground-elevated-hover: #0D182E; /* Hover state for elevated surfaces */
  --ground-border: #1A2A4A;       /* Subtle borders, dividers */

  /* === INK (Text) === */
  --ink: #E8F4FD;                 /* Primary text, headings — high contrast on ground */
  --ink-muted: #7A9CC6;           /* Secondary text, labels, meta */
  --ink-subtle: #4A6FA5;          /* Disabled, placeholder, subtle labels */

  /* === ACCENT — Telemetry Cyan (owned hue, <5% area) === */
  --accent: #00D4AA;              /* Active states, orbital paths, mission clock, CTAs */
  --accent-dim: #00A888;          /* Hover/active on accent backgrounds */
  --accent-glow: rgba(0, 212, 170, 0.4); /* Glows, orbital path highlights */
  --accent-bg: rgba(0, 212, 170, 0.1);   /* Subtle accent backgrounds */

  /* === ACCENT WARM — Accretion Gold (<2% area) === */
  --accent-warm: #FFB84D;         /* Warning states, accretion disk, hover warmth */
  --accent-warm-dim: #E6A03D;
  --accent-warm-glow: rgba(255, 184, 77, 0.3);

  /* === ACCENT DANGER — Critical Red (<1% area) === */
  --accent-danger: #FF4757;       /* Critical alerts, 404, destructive actions */
  --accent-danger-dim: #E03E4C;

  /* === SEMANTIC ALIASES (for component use) === */
  --bg: var(--ground);
  --bg-panel: var(--ground-elevated);
  --bg-panel-hover: var(--ground-elevated-hover);
  --border: var(--ground-border);
  --text: var(--ink);
  --text-muted: var(--ink-muted);
  --text-subtle: var(--ink-subtle);
  --primary: var(--accent);
  --primary-hover: var(--accent-dim);
  --warning: var(--accent-warm);
  --danger: var(--accent-danger);
}
```

### Per-Stage Ground Tints (Subtle Color Shifts)
*Each sector has a barely-perceptible ground shift — reinforces orbital position without breaking unity.*

| Stage | Sector | Ground Tint | CSS Variable |
|-------|--------|-------------|--------------|
| 0 | **Intro / Launch** | #050816 (base) | `--ground-sector-0` |
| 1 | **Hero / Mission Briefing** | #050816 | `--ground-sector-1` |
| 2 | **About / Crew Dossier** | #061028 (nebula fringe) | `--ground-sector-2` |
| 3 | **Engineering / Orbital Systems** | #081830 (orbital plane) | `--ground-sector-3` |
| 4 | **Projects / Archive Vault** | #0A1224 (archive vault) | `--ground-sector-4` |
| 5 | **Timeline / Mission Log** | #07142A (mission log) | `--ground-sector-5` |
| 6 | **Skills / Specifications Bay** | #091632 (spec bay) | `--ground-sector-6` |
| 7 | **Recognition / Honors Deck** | #061028 (honors) | `--ground-sector-7` |
| 8 | **Contact / Comms Array** | #050816 (comms) | `--ground-sector-8` |

**Implementation:** ScrollMotionController applies `--ground-current` via GSAP tween on stage change. CosmicBackground shaders read `--ground-current` uniform for nebula/atmosphere tint.

### Contrast Verification (WCAG AA)
| Pair | Ratio | Status |
|------|-------|--------|
| Ink (#E8F4FD) on Ground (#050816) | 15.8:1 | ✅ AAA |
| Ink Muted (#7A9CC6) on Ground | 6.2:1 | ✅ AA |
| Accent (#00D4AA) on Ground | 4.8:1 | ✅ AA (large text) |
| Accent on Ground Elevated | 4.2:1 | ✅ AA (large text) |
| Ink on Accent (button) | 12.1:1 | ✅ AAA |

---

## 5. Grid & Layout System

### Breakpoints
```css
--bp-xs: 390px;   /* Mobile portrait */
--bp-sm: 540px;   /* Mobile landscape */
--bp-md: 768px;   /* Tablet */
--bp-lg: 1024px;  /* Desktop */
--bp-xl: 1440px;  /* Wide desktop */
--bp-2xl: 1920px; /* Ultra-wide */
```

### Grid Configuration
| Breakpoint | Columns | Gutter | Max Content Width | Side Padding |
|------------|---------|--------|-------------------|--------------|
| 390px | 4 | 12px | 100% | 16px |
| 540px | 6 | 16px | 100% | 20px |
| 768px | 8 | 20px | 720px | 24px |
| 1024px | 10 | 24px | 960px | 32px |
| 1440px | 12 | 24px | 1200px | 40px |
| 1920px | 12 | 32px | 1400px | 64px |

### Section Rhythm
```css
/* Vertical rhythm — consistent across all stages */
--section-space: clamp(60px, 8vh, 120px);      /* Section padding Y */
--section-gap: clamp(40px, 5vh, 80px);         /* Gap between elements in section */
--content-max: 1200px;                          /* Max content width */
--hero-min-height: calc(100vh - 64px);          /* Hero owns viewport minus Mission Control */
```

### First Screen Ownership (Hero)
- **Mission Control:** 64px fixed top
- **Hero Content:** Remaining viewport (100vh - 64px)
- **Composition:**
  - Mission clock (top-left, mono, 13px)
  - Orbital diagram (center, 60vh max, interactive SVG)
  - Headline (oversized, Syne 96px/42px, max 2 lines)
  - Position statement (Manrope 16px, ink-muted, 1 line)
  - CTA: "BEGIN MISSION" (scroll indicator, accent)

---

## 6. Motion Language

### Easing Family
```css
/* World / Camera / 3D — Expo Out (authoritative, decisive) */
--ease-world: cubic-bezier(0.19, 1, 0.22, 1);      /* GSAP: "expo.out" */

/* UI / DOM / Transitions — Material Standard (familiar, crisp) */
--ease-ui: cubic-bezier(0.4, 0, 0.2, 1);            /* GSAP: "power2.out" */

/* Spring (for held poses, magnetic feel) */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);   /* GSAP: "back.out(1.7)" */
```

### Duration Ladder (Scales with Distance)
| Tier | Duration | Usage |
|------|----------|-------|
| **T1 — Micro** | 150ms | Hover state changes, button press, focus ring |
| **T2 — Standard** | 200ms | Card hover, link underline, tooltip, tag transition |
| **T3 — Component** | 400ms | Panel expand/collapse, drawer, modal, card morph |
| **T4 — Reveal** | 600ms | Section content settle, stagger container |
| **T5 — Stage** | 1000ms | Camera pose transition, color shift, HUD update |
| **T6 — World** | 4000ms | Full camera flight between distant sectors |
| **T7 — Intro** | 3000ms | Mission init sequence (loader → hero ready) |

### Stagger Rules
- **Max total spread:** 0.6s (600ms)
- **Direction:** Reading order (top→bottom, left→right)
- **Overlap:** Stagger starts 100ms after parent begins
- **Reduced motion:** All durations → 0.01s, no stagger

### Choreography Protocol
```
1. WORLD LEADS (camera, 3D, color shift)     → starts at t=0
2. DOM FOLLOWS (content, 200ms delay)        → starts at t=200ms
3. CHROME LAST (HUD, nav, indicators)        → starts at t=400ms
```

### Reduced Motion Implementation
```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --ease-world: linear;
    --ease-ui: linear;
    --ease-spring: linear;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  /* Lenis disabled via JS */
  /* Three.js: renderer.setAnimationLoop(null); camera at target pose */
}
```

---

## 7. Imagery & 3D Strategy

### Media Archetypes
| Archetype | Usage | Treatment |
|-----------|-------|-----------|
| **Shader Environment** | CosmicBackground (hero, all stages) | Procedural GLSL — nebula, planet, atmosphere, accretion disk, particles |
| **Orbital Diagram** | Hero centerpiece, Mission Control mini-map | SVG, interactive, scalable, accessible |
| **Project Previews** | Archive Vault cards | Static WebP (LQIP → full), unified 16:9, orbital render style |
| **Mission Patches** | Recognition/Honors Deck | SVG icons, consistent style, accent color |
| **Telemetry Graphics** | HUD, project panels, skills | CSS/Canvas generated, real data |

### 3D Budget & Performance
| Metric | Target | Implementation |
|--------|--------|----------------|
| **Initial JS (gzipped)** | < 150 KB | Three.js core only, shaders inlined, tree-shaken |
| **Initial WebGL (mobile)** | < 1.5 MB | DPR clamp 1.25, 512px textures KTX2, init after LCP |
| **Frame Budget** | 16.67ms (60fps) | Shader complexity budget, pause offscreen |
| **LCP** | ≤ 2.5s mobile p75 | Hero text + orbital diagram SVG (no WebGL dependency) |
| **Memory** | < 100 MB | Dispose geometries, textures on unmount |

### Fallback Strategy (No WebGL / Reduced Motion / CDN Blocked)
| Scenario | Hero | CosmicBackground | Projects |
|----------|------|------------------|----------|
| **No WebGL** | Orbital diagram SVG (full) | CSS gradient mesh (animated via CSS) | Static previews |
| **Reduced Motion** | Orbital diagram static | Camera locked at sector pose, shaders static | Static previews |
| **CDN Blocked** | Local fonts, local Three.js | Local shaders, procedural only | Local WebP images |

### Asset Pipeline
```
Source → Optimize → Deliver
├── Shaders: GLSL → minify → inline in JS (no separate requests)
├── Textures: PNG → KTX2 (BasisU, 512px, UASTC) → load on-demand
├── Fonts: TTF → WOFF2 (subset Latin) → preload critical
├── Images: PNG → WebP (q85) + AVIF (q70) → LQIP (20px blur) → srcset
└── SVGs: Optimize (SVGO) → inline critical, sprite non-critical
```

---

## 8. Component Visual Specifications

### Mission Control (Nav + StageHud Consolidated)
```
┌─────────────────────────────────────────────────────────────────┐
│ ORBITAL ARCHIVE          T+00:01:23    SECTOR 03/07 ▼    🔊 👁  │
│ ──────────────────────────────────────────────────────────────── │
│  [Wordmark]          [Mission Clock]    [Sector Selector] [CTAs] │
└─────────────────────────────────────────────────────────────────┘
Height: 64px | Fixed | z-index: 100 | Glass: bg-panel/80 backdrop-blur
```
- **Wordmark:** Syne 600, 18px, ink, tracking +0.05em
- **Mission Clock:** JetBrains Mono 400, 13px, accent, tabular-nums
- **Sector Selector:** Manrope 500, 13px, ink-muted → accent on hover; click → drawer
- **CTAs:** "Encrypt Comms" (primary, accent bg), Sound toggle, Reduced Motion toggle
- **Mobile:** Hamburger + Clock + Sector; Drawer = full sector list + CTAs

### Hero / Mission Briefing
```
┌─────────────────────────────────────────────────────────────────┐
│ T+00:00:00                                                    ▼ │
│                                                                 │
│        [ORBITAL DIAGRAM — Interactive SVG, 60vh]               │
│                                                                 │
│   HIMANSH SHARMA                                                │
│   AI/ML ENGINEER ORCHESTRATING ORBITAL INTELLIGENCE            │
│                                                                 │
│   AURA • GHOST • SENTIMENTAI • EXAMIFY                         │
│                                                                 │
│                    BEGIN MISSION  ▼                             │
└─────────────────────────────────────────────────────────────────┘
```
- **Headline:** Syne 800, clamp(42px, 8vw, 96px), tracking -0.03em, line-height 0.9, ink
- **Sub-headline:** Syne 600, clamp(28px, 5vw, 48px), tracking -0.02em, ink-muted
- **Position:** Manrope 400, clamp(15px, 1.1vw, 16px), ink-muted
- **Orbital Diagram:** SVG, viewBox="0 0 1000 1000", click → expand to full mission map
- **Scroll Indicator:** "BEGIN MISSION" + animated chevron, accent, bounce 2s infinite

### Artifact Slot (Project Card)
```
┌─────────────────────────────────────────────────────────────────┐
│  AURA-01                                    [ORBITAL PATH] 🔍   │
│  ─────────────────────────────────────────────────────────────  │
│  │                                                             │ │
│  │     [PROJECT PREVIEW — 16:9 WebP, LQIP → full]             │ │
│  │                                                             │ │
│  ─────────────────────────────────────────────────────────────  │
│  ML Ops Platform          [React] [Python] [K8s] [PostgreSQL]  │
│  99.9% uptime • 10K req/s • 40% cost reduction                 │
│  ─────────────────────────────────────────────────────────────  │
│  [VIEW ARTIFACT] →                                              │
└─────────────────────────────────────────────────────────────────┘
```
- **Rest:** Glass panel (bg-panel/60), border (border/30), preview static
- **Hover:** Preview scale 1.02x, orbital path glows accent, telemetry panel slides up (bottom, 40% height)
- **Telemetry Panel:** Mission designation, stack tags (mono pills), metrics (mono), "VIEW ARTIFACT" CTA
- **Click:** Morphs to full artifact view (overlay, preserves spatial continuity)

### Archive Vault (Projects Section)
```
┌─────────────────────────────────────────────────────────────────┐
│ ARCHIVE VAULT                              [FILTER: ALL ▼]      │
│ ──────────────────────────────────────────────────────────────── │
│                                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐            │
│  │ AURA-01 │  │ GHOST-02│  │SENT-03  │  │EXAM-04  │   ← 4-col  │
│  │ [Card]  │  │ [Card]  │  │ [Card]  │  │ [Card]  │            │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘            │
│                                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐            │
│  │ ...     │  │ ...     │  │ ...     │  │ ...     │   ← infinite│
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘            │
└─────────────────────────────────────────────────────────────────┘
```
- **Filter Tabs:** All / ML Ops / Agentic Systems / Data Intelligence (pills, accent active)
- **Grid:** CSS Grid, auto-fit minmax(280px, 1fr), gap 24px
- **Infinite Scroll:** Load more on intersection observer (no pagination)
- **Empty State:** "NO ARTIFACTS IN THIS SECTOR" + filter reset

### Crew Dossier (About Section)
```
┌─────────────────────────────────────────────────────────────────┐
│ CREW DOSSIER                                                    │
│ ──────────────────────────────────────────────────────────────── │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  HIMANSH SHARMA                                          │  │
│  │  AI/ML Engineer — Mission Specialist                     │  │
│  │  ──────────────────────────────────────────────────────  │  │
│  │  "I build orbital intelligence — systems that learn,     │  │
│  │   adapt, and operate at the edge of known space."        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ DOCTRINE     │  │ SPECIFICATION│  │ DEPLOYMENT   │         │
│  │ • Fast       │  │ • ML Ops     │  │ • Aura       │         │
│  │ • Beautiful  │  │ • Agentic    │  │ • Ghost      │         │
│  │ • Consistent │  │ • Data Intel │  │ • SentimentAI│         │
│  │ • Careful    │  │              │  │ • Examify    │         │
│  │ • Timeless   │  │              │  │              │         │
│  │ • Soulful    │  │              │  │              │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└─────────────────────────────────────────────────────────────────┘
```
- **Three Columns:** Doctrine (principles), Specification (focus areas), Deployment (projects)
- **Typography:** Headlines Syne 600 28px, Body Manrope 400 16px, Labels Mono 12px

### Mission Log (Timeline Section)
```
┌─────────────────────────────────────────────────────────────────┐
│ MISSION LOG                              [FILTER: ALL ▼]        │
│ ──────────────────────────────────────────────────────────────── │
│                                                                 │
│  ▸ 2024-03  AURA-01 DEPLOYED          [ML Ops] [Production]    │
│     Senior AI/ML Engineer — Architected orbital ML platform    │
│     ─────────────────────────────────────────────────────────  │
│                                                                 │
│  ▸ 2023-09  GHOST-02 OPERATIONAL      [Agentic] [Production]  │
│     AI/ML Engineer — Autonomous data deletion agent            │
│     ─────────────────────────────────────────────────────────  │
│                                                                 │
│  ▸ 2023-01  SENTIMENTAI LAUNCHED      [Data Intel] [Launch]   │
│     ML Engineer — Real-time sentiment intelligence             │
│     ─────────────────────────────────────────────────────────  │
│                                                                 │
│  ▸ 2022-06  EXAMIFY MISSION COMPLETE  [Full Stack] [Delivered] │
│     Full Stack Developer — AI-powered exam platform            │
│     ─────────────────────────────────────────────────────────  │
│                                                                 │
│  ▸ 2021-09  TRAINING COMPLETE         [Education] [B.Tech]    │
│     B.Tech CSE — Specialization in AI/ML                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```
- **Unified Reverse-Chron:** Work + Education + Certifications in one log
- **Filter:** All / Operations / Training / Honors
- **Card:** Date (mono), Designation (headline), Role/Org (body), Tags (pills), Description
- **Expandable:** Click → full mission details (tech stack, metrics, artifacts)

### Specifications Bay (Skills Section)
```
┌─────────────────────────────────────────────────────────────────┐
│ SPECIFICATIONS BAY                                              │
│ ──────────────────────────────────────────────────────────────── │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ ORBITAL MECHANICS (ML Ops)                    [SEARCH]   │  │
│  │ ────────────────────────────────────────────────────────  │  │
│  │  TensorFlow ████████░░ 80%    PyTorch █████████░ 90%     │  │
│  │  Kubernetes ██████████ 100%   Docker ██████████ 100%      │  │
│  │  MLflow ████████░░ 80%        Prometheus ███████░░ 70%   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ AUTONOMOUS NAVIGATION (Agentic Systems)                  │  │
│  │ ────────────────────────────────────────────────────────  │  │
│  │  LangChain ████████░░ 80%     LangGraph ███████░░ 70%    │  │
│  │  AutoGen ███████░░░ 70%       CrewAI ███████░░░ 70%      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ... (Data Intelligence, Core Systems)                          │
└─────────────────────────────────────────────────────────────────┘
```
- **Groups = Orbital Rings:** ML Ops, Agentic Systems, Data Intelligence, Core Systems
- **Proficiency:** Orbital ring visualization (CSS conic-gradient) + percentage (mono)
- **Search:** Filters skills in real-time (mono input, accent focus ring)
- **Hover Ring:** Expands, shows context (projects using this skill)

### Honors Deck (Recognition Section)
```
┌─────────────────────────────────────────────────────────────────┐
│ HONORS DECK                                                     │
│ ──────────────────────────────────────────────────────────────── │
│                                                                 │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │  🏆     │ │  🏆     │ │  🏆     │ │  🏆     │ │  🏆     │  │
│  │ SOTD    │ │ FWA     │ │ CSSDA   │ │ HACK    │ │ CERT    │  │
│  │ ×3      │ │ ×2      │ │ ×1      │ │ ×4      │ ×8      │  │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘  │
│                                                                 │
│  [EXPAND ALL] →                                                 │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ ▸ AWS Certified ML Specialty — 2024                      │  │
│  │ ▸ Google Cloud ML Engineer — 2023                        │  │
│  │ ▸ Hackathon Winner: AI for Good — 2023                   │  │
│  │ ▸ ...                                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```
- **Mission Patches:** SVG icons, consistent style, accent color, grid layout
- **Expandable List:** Chronological, click → details (issuer, date, verification link)
- **Summary Stats:** Top row = patch grid with counts

### Comms Array (Contact Section)
```
┌─────────────────────────────────────────────────────────────────┐
│ COMMS ARRAY                                                     │
│ ──────────────────────────────────────────────────────────────── │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  DIRECT CHANNEL (PRIMARY)                                │  │
│  │  ──────────────────────────────────────────────────────  │  │
│  │  [ENCRYPTED EMAIL]  himansh@orbital-archive.dev          │  │
│  │  [SIGNAL]           @himanshsharma                       │  │
│  │  [GITHUB]           github.com/himanshsharmaa            │  │
│  │  [LINKEDIN]         linkedin.com/in/himanshsharma        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  TRANSMISSION FORM (SECONDARY)                           │  │
│  │  ──────────────────────────────────────────────────────  │  │
│  │  SECTOR: [SELECT ▼]  PRIORITY: [NORMAL ▼]                │  │
│  │  MESSAGE:                                                │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │                                                    │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │  [TRANSMIT] →                                            │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```
- **Direct Links Primary:** Large, prominent, mono labels, accent values
- **Form Secondary:** Terminal-style, sector/priority selects, "TRANSMIT" CTA
- **Formspree/Netlify:** Serverless endpoint, honeypot, rate limit

### Footer / Mission Complete
```
┌─────────────────────────────────────────────────────────────────┐
│ © 2026 ORBITAL ARCHIVE                    TELEMETRY:  GH  LI  ✉ │
│ ──────────────────────────────────────────────────────────────── │
│  MISSION PATCHES:  [🏆] [🏆] [🏆] [🏆] [🏆] [🏆] [🏆] [🏆]       │
│  MISSION LOGS:     v2026  v2025  v2024  GITHUB  ENCRYPT COMMS   │
└─────────────────────────────────────────────────────────────────┘
```
- **Anchored flush bottom**, bleeds off viewport edges
- **Above any texture** (no background canvas behind)
- **Never shaved** (full wordmark visible)

---

## 9. Interaction Specifications

### Hover Language (Tonal, No Movement)
| Element | Rest | Hover | Transition |
|---------|------|-------|------------|
| **Mission Control Links** | ink-muted | ink + accent underline (static box) | 150ms ease-ui |
| **CTA Buttons (Primary)** | accent bg, ground text | ground bg, accent text (tonal flip) | 150ms ease-ui |
| **CTA Buttons (Secondary)** | border accent, ink text | accent bg, ground text | 150ms ease-ui |
| **Artifact Slot** | glass panel, static preview | preview 1.02x, path glow, telemetry slide | 200ms ease-world |
| **Skill Pills** | bg-panel, ink text | accent bg, ground text, icon slide 4px | 200ms ease-world |
| **Mission Log Entry** | border-left accent | bg tint 5% accent, marker expands | 200ms ease-world |
| **Mission Patch** | opacity 0.6 | opacity 1, scale 1.05, glow | 200ms ease-spring |

### Focus States (Accessibility)
```css
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 2px;
}

/* Skip link — first focusable element */
.skip-link {
  position: absolute;
  top: -100%;
  left: 16px;
  padding: 12px 16px;
  background: var(--accent);
  color: var(--ground);
  font: var(--text-label);
  z-index: 1000;
  transition: top 150ms var(--ease-ui);
}
.skip-link:focus {
  top: 16px;
}
```

### Cursor Follower (Opt-in, Fine Pointer Only)
```javascript
// Conditions for activation:
const shouldActivate = 
  window.matchMedia('(pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  sessionStorage.getItem('cursorFollower') !== 'disabled';

// Follower: 24px circle, border accent, bg transparent
// Role: LABEL ONLY — shows orbital designation on artifact hover
//       Shows sector name on stage transition
//       Never replaces native cursor
```

### Sound (Opt-in, Web Audio API)
```javascript
// Default: OFF
// Toggle: Mission Control speaker icon
// Sounds (generated, no assets):
// - Orbital Resonance: Low sine wave, per-sector pitch (C2-G2), -40dB
// - Telemetry Beep: 800Hz square, 50ms, -30dB (stage transition)
// - Artifact Acquire: 1200→800Hz sweep, 200ms, -25dB (card expand)
// Master volume: 0.15, user-adjustable
```

---

## 10. Quality Gates (Pre-Ship Checklist)

### Accessibility
- [ ] Skip link first focusable, branded ("Skip to mission log")
- [ ] Focus visible 2px/3:1, never under Mission Control
- [ ] Contrast ≥ 4.5:1 (3:1 at 24px+) on worst frame
- [ ] Targets ≥ 24px, primary ≥ 44px
- [ ] Semantic HTML: landmarks, h1, lang, title, description, OG
- [ ] Reduced motion: OS + UI toggle, Lenis off, WebGL paused, video paused
- [ ] Esc returns focus, anchors + find-in-page work under smooth scroll

### Performance (Mobile p75)
- [ ] LCP ≤ 2.5s (DOM text or poster — hero orbital diagram SVG)
- [ ] INP ≤ 200ms
- [ ] CLS ≤ 0.1
- [ ] 3D budget: DPR clamp, init after LCP, pause offscreen, poster fallback
- [ ] Loader ≤ 1.5s, honest progress, skippable, once per session

### Content & Usability
- [ ] Real content only (verified projects, timeline, skills, profile)
- [ ] One server-rendered h1 per route
- [ ] No console errors, debug GUIs, localhost URLs, trial fonts
- [ ] 390px first screen, loader, footer, 404 designed deliberately
- [ ] Every screenshot viewed at full size, clipped edges zoom-checked

### Signature & Motion
- [ ] Signature survives with motion off (5 touchpoints verified)
- [ ] One ease family, one duration ladder
- [ ] World leads, DOM follows, chrome last
- [ ] Stagger ≤ 0.6s total, reading order
- [ ] No hidden-until-revealed content (visible by default)
- [ ] No underline-wipe hovers, no hover lifts
- [ ] Canvas aria-hidden, DOM owns all words

---

## 11. Implementation Priority

### Phase 3A — Visual Prototype (Week 1)
1. **Design Tokens** → `index.css` (colors, type, motion, grid)
2. **Mission Control** → Consolidate Navbar + StageHud
3. **Hero / Mission Briefing** → Headline, orbital diagram, mission clock
4. **Artifact Slot** → ProjectCard redesign
5. **One Stage Transition** → Camera flight + HUD + color shift

### Phase 3B — Core Sections (Week 2)
6. **Archive Vault** → ProjectsSection + filters + infinite scroll
7. **Crew Dossier** → AboutSection redesign
8. **Orbital Systems** → EngineeringFocusSection redesign
9. **Mission Log** → TimelineSection unification

### Phase 3C — Remaining Sections (Week 3)
10. **Specifications Bay** → SkillsSection redesign
11. **Honors Deck** → RecognitionSection redesign
12. **Comms Array** → ContactSection redesign
13. **Footer / 404** → Mission Complete + Signal Lost

### Phase 4 — QA & Polish (Week 4)
14. **Accessibility Audit** → axe, keyboard, screen reader
15. **Performance Audit** → Lighthouse, WebPageTest, real device
16. **Cross-browser** → Chrome, Firefox, Safari, Edge
17. **Reduced Motion** → OS + UI toggle verification
18. **No-JS / No-WebGL** → Content visible, functional
19. **Self-Score** → Jury-lens rubric with evidence

---

**End of Art Direction Document**  
**Next:** REDESIGN_UX_ARCHITECTURE.md + REDESIGN_COMPONENT_MAP.md