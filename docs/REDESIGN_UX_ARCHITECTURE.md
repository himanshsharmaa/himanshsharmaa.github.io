# Redesign UX Architecture — Orbital Archive

**Version:** 1.0  
**Date:** 2026-12-01  
**Status:** Approved for Implementation  
**Based on:** REDESIGN_ART_DIRECTION.md + Awwwards Web Design Skill

---

## 1. Information Architecture Restructure

### Current → Target Mapping

| Current Stage | Current Component | Target Sector | Target Component | Rationale |
|---------------|-------------------|---------------|------------------|-----------|
| 0 | HeroSection | **Sector 01** | **Mission Briefing** | Owns first screen; clear positioning; mission clock |
| 1 | AboutSection | **Sector 02** | **Crew Dossier** | Narrative + principles + specs + deployments |
| 2 | EngineeringFocusSection | **Sector 03** | **Orbital Systems** | 3 focus areas as interactive orbital rings |
| 3 | ProjectsSection | **Sector 04** | **Archive Vault** | Exceptional project archive; filters; infinite scroll |
| 4 | TimelineSection | **Sector 05** | **Mission Log** | Unified reverse-chron; filterable; expandable |
| 5 | SkillsSection | **Sector 06** | **Specifications Bay** | Categorized; searchable; proficiency rings |
| 6 | RecognitionSection | **Sector 07** | **Honors Deck** | Mission patches + expandable chronological list |
| 7 | ContactSection | **Sector 08** | **Comms Array** | Direct links primary; form secondary; terminal UI |

### Navigation Model: Mission Control (Single Source of Truth)

**Consolidates:** Navbar (floating capsule) + StageHud (vertical right) → **One Fixed Banner**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ MISSION CONTROL (64px fixed, z-index: 100)                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ LEFT                          CENTER                          RIGHT         │
│ ┌─────────────┐               ┌─────────────────┐         ┌─────────────┐  │
│ │ ORBITAL     │               │ T+00:01:23      │         │ 🔊  👁  📡  │  │
│ │ ARCHIVE     │               │ SECTOR 03/07 ▼  │         │ [ENCRYPT]   │  │
│ └─────────────┘               └─────────────────┘         └─────────────┘  │
│ Wordmark                      Mission Clock +              Sound | Motion | │
│ Syne 600 18px                 Sector Selector              Comms CTA       │
│ Ink, tracking +0.05em         Mono 13px, Accent                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Mobile (390px):**
```
┌────────────────────────────────────────┐
│ ☰  ORBITAL ARCHIVE    T+00:01:23  03/07│  ← Hamburger + Clock + Sector
└────────────────────────────────────────┘
│ Drawer (full height):                   │
│ ┌────────────────────────────────────┐ │
│ │ SECTORS                            │ │
│ │ 01 Mission Briefing        [ACTIVE]│ │
│ │ 02 Crew Dossier                    │ │
│ │ 03 Orbital Systems                 │ │
│ │ 04 Archive Vault                   │ │
│ │ 05 Mission Log                     │ │
│ │ 06 Specifications Bay              │ │
│ │ 07 Honors Deck                     │ │
│ │ 08 Comms Array                     │ │
│ ├────────────────────────────────────┤ │
│ │ 🔊 Sound: ON    👁 Motion: ON      │ │
│ │ [ENCRYPT COMMS] →                  │ │
│ └────────────────────────────────────┘ │
```

---

## 2. User Flows

### Primary Flow: First-Time Visitor (Desktop)
```
1. LAND → Mission Init Loader (3s max)
   ├── Honest progress: CSS → Fonts → Three.js → Shaders → First Frame
   ├── Mission clock counts T+00:00:00 → T+00:00:03
   ├── Orbital diagram builds line-by-line
   └── "ORBITAL ARCHIVE ONLINE" → Auto-advance to Hero

2. HERO / MISSION BRIEFING (Sector 01)
   ├── Headline: "HIMANSH SHARMA — AI/ML ENGINEER ORCHESTRATING ORBITAL INTELLIGENCE"
   ├── Orbital diagram (interactive SVG, 60vh)
   ├── Position: "AURA • GHOST • SENTIMENTAI • EXAMIFY"
   └── Scroll indicator: "BEGIN MISSION ▼"

3. SCROLL → Camera flies to Sector 02 (4s flight)
   ├── Mission Control: "SECTOR 02/08" + clock updates
   ├── Ground color shifts: #050816 → #061028
   ├── CosmicBackground: Nebula tint shifts
   └── Crew Dossier content settles (600ms stagger)

4. EXPLORE → Continue scroll through sectors 03-08
   ├── Each sector: Camera pose + HUD + Color + Content
   ├── Archive Vault (04): Filter projects, click artifact → expand
   ├── Mission Log (05): Filter timeline, click entry → expand
   ├── Specifications Bay (06): Search skills, hover ring → context
   └── Comms Array (08): Direct links prominent, form secondary

5. FOOTER → Mission Complete
   ├── "Mission complete. Telemetry transmitted."
   ├── Mission patches (certifications)
   ├── Version logs + Encrypt Comms
   └── Konami code easter egg → "DEEP SPACE SCAN INITIATED"
```

### Primary Flow: Mobile (390px)
```
1. LAND → Same loader (optimized: smaller shaders, poster fallback)

2. HERO → Headline 42px (3 lines), Orbital diagram 40vh (tap → expand)
   ├── Mission Control: Hamburger + Clock + Sector (tap → drawer)
   └── Scroll indicator visible

3. SCROLL → Lenis smooth scroll, camera poses snap (reduced flight time)
   ├── Sector transitions: 2s camera, 400ms content
   ├── Mission Control drawer: thumb-reachable, 48px targets
   └── StageHud replaced by drawer sector list

4. ARCHIVE VAULT → Single column cards, full-width
   ├── Filter pills horizontal scroll
   ├── Artifact slot: tap → expand overlay (preserves position)
   └── Swipe down to dismiss

5. MISSION LOG → Single column, expandable entries
   ├── Filter chips horizontal scroll
   └── Tap entry → expand inline

6. FOOTER → Stacked, centered, bleeds edges
```

### Returning Visitor Flow
```
1. LAND → Loader skipped (sessionStorage flag)
   ├── Mission clock starts at T+00:00:00
   ├── Orbital diagram complete
   └── Hero ready in <500ms

2. MISSION CONTROL → Sector selector shows last visited sector
   ├── "LAST SECTOR: 04 ARCHIVE VAULT" (subtle)
   └── Click → instant jump (camera flies, 2s)

3. QUICK ACCESS → Keyboard shortcuts
   ├── 1-8 → Jump to sector
   ├── M → Toggle Mission Control drawer (mobile)
   ├── S → Toggle Sound
   ├── R → Toggle Reduced Motion
   └── / → Focus Comms Array (contact)
```

### Accessibility Flow (Keyboard/Screen Reader)
```
1. SKIP LINK → First focusable: "Skip to mission log"
   ├── Jumps to <main id="mission-log"> (Sector 05)
   └── Visible on focus only

2. MISSION CONTROL → Fully keyboard navigable
   ├── Tab: Wordmark → Clock → Sector Selector → Sound → Motion → Encrypt Comms
   ├── Enter/Space on Sector Selector → Opens drawer (focus trapped)
   ├── Arrow keys in drawer → Navigate sectors
   ├── Escape → Close drawer, return focus

3. SECTORS → Semantic landmarks
   ├── <section aria-labelledby="sector-01-title"> per sector
   ├── <h2 id="sector-01-title">Mission Briefing</h2>
   └── Content visible without JS

4. ARTIFACT EXPANSION → Accessible modal
   ├── Focus trapped, Escape closes, focus returns to trigger
   ├── ARIA: role="dialog", aria-modal="true", aria-labelledby
   └── Content readable without WebGL

5. REDUCED MOTION → OS setting + UI toggle
   ├── Lenis disabled, camera locked, shaders static
   ├── All transitions 0.01ms
   └── Page fully composed, functional
```

---

## 3. Mobile Recomposition (390px)

### Breakpoint Strategy
| Component | 1440px | 768px | 390px | Technique |
|-----------|--------|-------|-------|-----------|
| **Mission Control** | Full banner | Full banner | Hamburger + Clock + Sector | CSS Grid + Media Query |
| **Hero Headline** | 96px, 2 lines | 64px, 2 lines | 42px, 3 lines | `clamp(42px, 8vw, 96px)` |
| **Orbital Diagram** | 60vh, center | 50vh, center | 40vh, tap→expand | SVG viewBox + JS toggle |
| **Archive Vault Grid** | 4-col | 2-col | 1-col | `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` |
| **Mission Log** | 2-col cards | 1-col cards | 1-col stacked | Flex direction column |
| **Specifications Bay** | 4-ring grid | 2-ring stack | Accordion rings | CSS Grid → Details/Summary |
| **Honors Deck** | 5-patch row | 3-patch row | 2-patch stack | Flex wrap + gap |
| **Comms Array** | 2-col (links + form) | 1-col stacked | 1-col stacked | Flex direction column |
| **Footer** | 3-row | 3-row | Stacked center | Flex direction column |

### Touch Targets (Minimum 44×44px)
| Element | Desktop | Mobile | Implementation |
|---------|---------|--------|----------------|
| Mission Control links | 32px height | 48px height | `min-height: 44px; padding: 12px 16px;` |
| Sector selector | 32px | 48px | Drawer items 48px |
| Artifact slot CTA | 40px | 48px | Full-width on mobile |
| Filter pills | 32px | 44px | `padding: 8px 16px;` |
| Skill pills | 28px | 44px | Larger tap area |
| Form inputs | 40px | 48px | `min-height: 48px;` |
| Footer links | 24px | 44px | Increased padding |

### Scroll Behavior (Mobile)
- **Lenis:** Enabled but reduced lerp (0.08 → 0.12) for snappier feel
- **Camera poses:** Snap to pose on sector boundary (no 4s flight)
- **StageHud:** Replaced by Mission Control drawer
- **Pull-to-refresh:** Disabled (conflicts with Lenis)
- **Momentum scroll:** Native iOS/Android preserved

---

## 4. Content Strategy (Per Awwwards Content-Voice)

### Voice Principles
| Principle | Application |
|-----------|-------------|
| **Specific over generic** | "99.9% uptime at 10K req/s" not "high performance" |
| **Technical but accessible** | "Orchestrating orbital intelligence" not "building AI systems" |
| **Mission-oriented** | "Deployed AURA-01" not "worked on Aura" |
| **Data-driven** | Every claim has a number, date, or artifact |
| **No marketing fluff** | No "passionate," "innovative," "cutting-edge" |

### Headline Hierarchy
```
H1 (Page): "ORBITAL ARCHIVE" — Mission Control wordmark only
H2 (Sector): "MISSION BRIEFING", "CREW DOSSIER", "ARCHIVE VAULT" — Sector titles
H3 (Component): "AURA-01", "ORBITAL MECHANICS", "MISSION LOG" — Component titles
H4 (Detail): "ML Ops Platform", "TensorFlow 80%", "2024-03 DEPLOYED" — Detail labels
Body: Manrope 16px, 1.6 line-height, ink
Mono: JetBrains Mono 13px, 1.4 line-height, accent/ink-muted
```

### Microcopy Map
| Location | Current | Target |
|----------|---------|--------|
| Skip link | "Skip to main content" | "Skip to mission log" |
| Loader | "Loading..." | "INITIALIZING ORBITAL ARCHIVE… T+00:00:00" |
| Hero CTA | "View Work" | "BEGIN MISSION" |
| Sector selector | "Sections" | "SECTOR 03/07" |
| Project card | "View Project" | "VIEW ARTIFACT" |
| Timeline tab | "Work / Education / Certs" | "FILTER: OPERATIONS / TRAINING / HONORS" |
| Skills heading | "Technical Skills" | "SPECIFICATIONS BAY" |
| Contact heading | "Get In Touch" | "COMMS ARRAY" |
| Contact CTA | "Send Message" | "TRANSMIT" |
| Footer | "© 2024 Himansh Sharma" | "© 2026 ORBITAL ARCHIVE" |
| 404 | "Page not found" | "SIGNAL LOST. RECALIBRATE TRAJECTORY." |
| Sound toggle | "Mute/Unmute" | "ORBITAL RESONANCE: ON/OFF" |
| Motion toggle | "Reduce motion" | "PROBE STABILIZATION: ON/OFF" |

---

## 5. State Management

### Global State (React Context + useReducer)
```typescript
interface OrbitalState {
  // Mission
  missionClock: number;           // Seconds since init
  currentSector: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  lastVisitedSector: number;      // For returning visitors
  
  // UI
  reducedMotion: boolean;         // OS + UI toggle
  soundEnabled: boolean;          // UI toggle
  missionControlOpen: boolean;    // Mobile drawer
  
  // Archive Vault
  projectFilter: 'all' | 'mlops' | 'agentic' | 'data-intel';
  expandedArtifact: string | null; // Orbital designation
  
  // Mission Log
  logFilter: 'all' | 'operations' | 'training' | 'honors';
  expandedEntry: string | null;   // Entry ID
  
  // Specifications Bay
  skillSearch: string;
  expandedRing: string | null;    // Ring ID
  
  // Loader
  loaderComplete: boolean;
  loaderProgress: number;         // 0-1
}
```

### Persisted State (sessionStorage)
```typescript
const PERSISTED_KEYS = [
  'reducedMotion',      // User preference
  'soundEnabled',       // User preference
  'lastVisitedSector',  // Returning visitor
  'loaderComplete',     // Skip loader on return
  'cursorFollower',     // 'disabled' if user dismissed
];
```

### Scroll-Driven State (ScrollMotionController)
```typescript
// Derived from cameraProgress (0-1)
const sector = Math.floor(cameraProgress * 8) + 1;
const sectorProgress = (cameraProgress * 8) % 1;

// Ground color tween
gsap.to(':root', {
  '--ground-current': groundColors[sector],
  duration: 1.0,
  ease: 'expo.out'
});

// Mission Control HUD update
gsap.to(missionClock, {
  innerText: formatMissionClock(totalSeconds),
  duration: 0.1,
  snap: { innerText: 1 }
});
```

---

## 6. Component Communication Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              APP.TSX (Root)                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │ OrbitalState │  │ Lenis Ref    │  │ Camera Prog  │  │ Progress Bar │   │
│  │ (Context)    │  │              │  │ (0-1)        │  │ Ref          │   │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘   │
└─────────┼─────────────────┼─────────────────┼─────────────────┼───────────┘
          │                 │                 │                 │
          ▼                 ▼                 ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        SCROLL MOTION CONTROLLER                             │
│  • Lenis + GSAP Sync                                                        │
│  • Camera Poses (8) → Interpolation                                         │
│  • Sector Detection → Dispatches sectorChange                               │
│  • Reduced Motion → Locks Camera, Disables Lenis                           │
│  • Exposes: cameraProgress, currentSector, sectorProgress                  │
└─────────────────────────────────────────────────────────────────────────────┘
          │                 │                 │                 │
          ▼                 ▼                 ▼                 ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ COSMIC BG    │  │ MISSION      │  │ STAGE HUD    │  │ SECTORS      │
│ (Three.js)   │  │ CONTROL      │  │ (Legacy -    │  (7 Components)│
│ • Shaders    │  │ (Nav+HUD)    │  │  Remove)     │  • Consume     │
│ • Uniforms:  │  • Consumes:   │  • Consumes:   │    cameraProgress│
│   groundColor│    sector,     │    sector,     │  • Consume:    │
│   sector     │    clock       │    clock       │    sector      │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```

### Data Flow: Sector Change
```
1. ScrollMotionController detects sector boundary (cameraProgress)
2. Dispatches CustomEvent('sectorChange', { sector, progress })
3. MissionControl listens → Updates HUD (sector label, clock)
4. CosmicBackground listens → Tweens shader uniforms (ground tint)
5. OrbitalState Context updates → currentSector = sector
6. Active Sector Component receives sector prop → Triggers entrance choreography
7. Inactive Sectors → Pause animations, reduce WebGL priority
```

---

## 7. Performance Architecture

### Loading Strategy (Critical Path)
```
1. HTML (SSR) → 2. Critical CSS (inline) → 3. Critical Fonts (preload)
   ↓
4. Hero Content (text + SVG orbital diagram) → LCP TARGET: <2.5s
   ↓
5. Lenis + GSAP (async) → 6. Three.js + Shaders (async, after LCP)
   ↓
7. CosmicBackground Init → 8. Full Mission Ready
```

### Code Splitting
```typescript
// Lazy load heavy sections
const ArchiveVault = lazy(() => import('./sections/ArchiveVault'));
const SpecificationsBay = lazy(() => import('./sections/SpecificationsBay'));
const HonorsDeck = lazy(() => import('./sections/HonorsDeck'));

// Three.js only when needed
const CosmicBackground = lazy(() => import('./components/CosmicBackground'));

// Suspense boundaries per sector
<Suspense fallback={<SectorSkeleton sector={4} />}>
  <ArchiveVault />
</Suspense>
```

### WebGL Budget Enforcement
```typescript
// CosmicBackground.tsx
const initThree = () => {
  // DPR clamp
  const dpr = Math.min(window.devicePixelRatio, 1.25);
  renderer.setPixelRatio(dpr);
  
  // Power preference
  renderer = new THREE.WebGLRenderer({
    powerPreference: 'low-power',
    antialias: !isMobile,
    alpha: true
  });
  
  // Pause when offscreen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        renderer.setAnimationLoop(animate);
      } else {
        renderer.setAnimationLoop(null);
      }
    });
  }, { rootMargin: '200px' });
  observer.observe(canvas);
  
  // Poster fallback
  if (reducedMotion || !webglSupported) {
    showPoster(); // CSS gradient mesh
    return;
  }
};
```

### Asset Priorities
| Priority | Assets | Loading |
|----------|--------|---------|
| **Critical** | Hero text, orbital diagram SVG, Mission Control, Syne 800, Manrope 400 | Preload, inline critical CSS |
| **High** | Project preview WebPs (first 4), JetBrains Mono 400 | Preload, `fetchpriority="high"` |
| **Medium** | Remaining project previews, skill icons, mission patches | Lazy load (IntersectionObserver) |
| **Low** | Three.js, shaders, textures, sound synthesis | Dynamic import after LCP |

---

## 8. Error Boundaries & Fallbacks

### Error Boundary Tree
```
App
├── ErrorBoundary (Global) → "MISSION CRITICAL FAILURE. REBOOTING…"
│   ├── MissionControl (Critical - no boundary, must render)
│   ├── CosmicBackground → ErrorBoundary → Poster Fallback
│   ├── Hero → ErrorBoundary → Static Hero (text + SVG only)
│   ├── ArchiveVault → ErrorBoundary → Static Grid (no WebGL)
│   ├── CrewDossier → ErrorBoundary → Static Content
│   ├── OrbitalSystems → ErrorBoundary → Static Rings
│   ├── MissionLog → ErrorBoundary → Static Timeline
│   ├── SpecificationsBay → ErrorBoundary → Static Skills
│   ├── HonorsDeck → ErrorBoundary → Static Patches
│   └── CommsArray → ErrorBoundary → Static Links + Form
└── Footer (No boundary - simple)
```

### Fallback Content (No JS / No WebGL / CDN Blocked)
| Scenario | Hero | CosmicBackground | Archive Vault | Other Sections |
|----------|------|------------------|---------------|----------------|
| **No JS** | Full text + SVG diagram | CSS gradient mesh (animated) | Static grid (CSS Grid) | Full content, no interactions |
| **No WebGL** | Full text + SVG diagram | CSS gradient mesh (static) | Static grid | Full content |
| **CDN Blocked** | Local fonts, local Three.js | Local shaders, procedural | Local WebP images | Local assets only |
| **Reduced Motion** | Static diagram | Camera locked, shaders static | Static grid, no hover | No transitions |

---

## 9. Analytics & Telemetry (Privacy-First)

### Events Tracked (Opt-in, No PII)
```typescript
interface TelemetryEvent {
  event: 'sector_view' | 'artifact_expand' | 'log_expand' | 'skill_search' | 'comms_transmit' | 'sound_toggle' | 'motion_toggle' | 'loader_complete' | 'easter_egg';
  sector?: number;
  artifactId?: string;
  entryId?: string;
  searchQuery?: string;
  timestamp: number;
  sessionId: string; // Anonymous, session-only
}
```

### Implementation
- **No Google Analytics, no cookies**
- **Self-hosted:** Netlify Functions / Vercel Edge Functions
- **Aggregated only:** Daily counts, sector heatmap, popular artifacts
- **User control:** "Telemetry: ON/OFF" in Mission Control (default OFF)
- **Respects DNT:** `navigator.doNotTrack === '1'` → disabled

---

## 10. Deployment & CI/CD

### Build Pipeline
```yaml
# .github/workflows/deploy.yml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: 'dist' }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/deploy-pages@v4
```

### Performance Budgets (Enforced in CI)
```json
// performance-budget.json
{
  "budgets": [
    { "resource": "total", "budget": 500, "unit": "kb" },
    { "resource": "script", "budget": 150, "unit": "kb" },
    { "resource": "css", "budget": 50, "unit": "kb" },
    { "resource": "font", "budget": 100, "unit": "kb" },
    { "resource": "image", "budget": 200, "unit": "kb" },
    { "resource": "third-party", "budget": 0, "unit": "kb" }
  ],
  "lighthouse": {
    "performance": 90,
    "accessibility": 100,
    "best-practices": 90,
    "seo": 90
  }
}
```

---

## 11. Testing Strategy

### Unit Tests (Vitest + React Testing Library)
- OrbitalState reducer: all actions, persistence
- MissionControl: keyboard nav, drawer, sector selector
- ArtifactSlot: hover, expand, keyboard
- MissionLog: filter, expand, keyboard
- SpecificationsBay: search, ring hover, keyboard

### Integration Tests (Playwright)
- Full scroll journey: 0→8 sectors, verify HUD, camera, content
- Mobile: drawer, sector jump, artifact expand
- Reduced motion: OS toggle, UI toggle, verify no transforms
- No-JS: content visible, functional
- Accessibility: axe-core, keyboard, screen reader (NVDA/VoiceOver)

### Visual Regression (Chromatic / Percy)
- Each sector at 1440px and 390px
- Component states: rest, hover, focus, expanded
- Loader frames: 0%, 33%, 66%, 100%
- Footer, 404, Mission Control drawer

---

## 12. Rollback Plan

### Feature Flags (LaunchDarkly-style, local)
```typescript
const FLAGS = {
  NEW_MISSION_CONTROL: true,      // Can revert to Navbar+StageHud
  ORBITAL_DIAGRAM_INTERACTIVE: true, // Can revert to static
  ARTIFACT_EXPANSION: true,       // Can revert to link navigation
  INFINITE_SCROLL: true,          // Can revert to pagination
  SOUND_SYNTHESIS: true,          // Can disable entirely
  CURSOR_FOLLOWER: true,          // Can disable entirely
};
```

### Rollback Triggers
- LCP > 3s on mobile p75 (7-day rolling)
- INP > 300ms on mobile p75
- Accessibility regression (axe score < 95)
- Critical error rate > 1%
- User feedback: "motion sickness," "can't navigate"

---

**End of UX Architecture Document**  
**Next:** REDESIGN_COMPONENT_MAP.md