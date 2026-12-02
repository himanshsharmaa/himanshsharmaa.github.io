# Redesign Component Map — Orbital Archive

**Version:** 1.0  
**Date:** 2026-12-01  
**Status:** Approved for Implementation  
**Based on:** REDESIGN_ART_DIRECTION.md + REDESIGN_UX_ARCHITECTURE.md

---

## 1. Component Inventory

### 1.1 New Components (Build from Scratch)

| Component | File | Sector | Priority | Est. Effort |
|-----------|------|--------|----------|-------------|
| **MissionControl** | `src/components/MissionControl.tsx` | Global | P0 | 3 days |
| **MissionInitLoader** | `src/components/MissionInitLoader.tsx` | Global | P0 | 2 days |
| **OrbitalDiagram** | `src/components/OrbitalDiagram.tsx` | 01 | P0 | 2 days |
| **MissionBriefing** | `src/sectors/MissionBriefing.tsx` | 01 | P0 | 2 days |
| **CrewDossier** | `src/sectors/CrewDossier.tsx` | 02 | P1 | 2 days |
| **OrbitalSystems** | `src/sectors/OrbitalSystems.tsx` | 03 | P1 | 2 days |
| **ArchiveVault** | `src/sectors/ArchiveVault.tsx` | 04 | P0 | 3 days |
| **ArtifactSlot** | `src/components/ArtifactSlot.tsx` | 04 | P0 | 2 days |
| **ArtifactExpansion** | `src/components/ArtifactExpansion.tsx` | 04 | P0 | 2 days |
| **MissionLog** | `src/sectors/MissionLog.tsx` | 05 | P1 | 2 days |
| **LogEntry** | `src/components/LogEntry.tsx` | 05 | P1 | 1 day |
| **SpecificationsBay** | `src/sectors/SpecificationsBay.tsx` | 06 | P1 | 2 days |
| **SkillRing** | `src/components/SkillRing.tsx` | 06 | P1 | 1 day |
| **HonorsDeck** | `src/sectors/HonorsDeck.tsx` | 07 | P1 | 1 day |
| **MissionPatch** | `src/components/MissionPatch.tsx` | 07 | P1 | 0.5 day |
| **CommsArray** | `src/sectors/CommsArray.tsx` | 08 | P1 | 1.5 days |
| **MissionCompleteFooter** | `src/components/MissionCompleteFooter.tsx` | Global | P1 | 1 day |
| **SignalLost404** | `src/pages/SignalLost404.tsx` | Global | P2 | 0.5 day |
| **CursorFollower** | `src/components/CursorFollower.tsx` | Global | P2 | 1 day |
| **SoundSynthesis** | `src/lib/soundSynthesis.ts` | Global | P2 | 1 day |
| **OrbitalStateProvider** | `src/context/OrbitalState.tsx` | Global | P0 | 1 day |

### 1.2 Refactored Components (Preserve Architecture)

| Component | Current File | Target File | Changes Required |
|-----------|--------------|-------------|------------------|
| **ScrollMotionController** | `src/components/ScrollMotionController.tsx` | Same | Add reduced-motion lock, sector events, color uniform tweens, HUD integration |
| **CosmicBackground** | `src/components/CosmicBackground.tsx` | Same | Add poster fallback, init after LCP, pause offscreen, sector color uniforms, DPR clamp |
| **LenisProvider** | `src/components/LenisProvider.tsx` (new) | New | Extract Lenis init from App, add reduced-motion disable |
| **GSAPProvider** | `src/components/GSAPProvider.tsx` (new) | New | Extract GSAP/ScrollTrigger setup, matchMedia guards |

### 1.3 Removed Components (Delete)

| Component | Current File | Reason |
|-----------|--------------|--------|
| **Navbar** | `src/components/Navbar.tsx` | Consolidated into MissionControl |
| **StageHud** | `src/components/StageHud.tsx` | Consolidated into MissionControl |
| **HeroSection** | `src/sections/HeroSection.tsx` | Replaced by MissionBriefing |
| **AboutSection** | `src/sections/AboutSection.tsx` | Replaced by CrewDossier |
| **EngineeringFocusSection** | `src/sections/EngineeringFocusSection.tsx` | Replaced by OrbitalSystems |
| **ProjectsSection** | `src/sections/ProjectsSection.tsx` | Replaced by ArchiveVault |
| **ProjectCard** | `src/components/ProjectCard.tsx` | Replaced by ArtifactSlot |
| **TimelineSection** | `src/sections/TimelineSection.tsx` | Replaced by MissionLog |
| **SkillsSection** | `src/sections/SkillsSection.tsx` | Replaced by SpecificationsBay |
| **RecognitionSection** | `src/sections/RecognitionSection.tsx` | Replaced by HonorsDeck |
| **ContactSection** | `src/sections/ContactSection.tsx` | Replaced by CommsArray |
| **CustomCursor** | `src/components/CustomCursor.tsx` | Replaced by CursorFollower (opt-in) |
| **MagneticButton** | `src/components/MagneticButton.tsx` | Not needed (tonal hovers only) |
| **SectionHeading** | `src/components/SectionHeading.tsx` | Inline in sector components |
| **Container** | `src/components/Container.tsx` | Replace with CSS grid utilities |

### 1.4 Preserved Data Files (Verify Only)

| File | Status | Notes |
|------|--------|-------|
| `src/data/projects.ts` | ✅ Keep | Verified accurate — 4 projects with orbital designations |
| `src/data/timeline.ts` | ✅ Keep | Verified accurate — unified for MissionLog |
| `src/data/skills.ts` | ✅ Keep | Verified accurate — categorized for SpecificationsBay |
| `src/data/profile.ts` | ✅ Keep | Verified accurate — used in CrewDossier, MissionControl |

---

## 2. Component Specifications

### 2.1 MissionControl (Global, P0)

```tsx
// src/components/MissionControl.tsx
interface MissionControlProps {
  currentSector: number;        // 1-8 from ScrollMotionController
  missionClock: number;         // Seconds from OrbitalState
  onSectorSelect: (sector: number) => void;
  onSoundToggle: () => void;
  onMotionToggle: () => void;
  onCommsClick: () => void;
  soundEnabled: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  drawerOpen: boolean;
  onDrawerToggle: () => void;
}

// Structure:
<header className="mission-control" role="banner">
  <div className="mc-left">
    <h1 className="mc-wordmark">ORBITAL ARCHIVE</h1>
  </div>
  <div className="mc-center">
    <MissionClock seconds={missionClock} />
    <SectorSelector 
      current={currentSector} 
      total={8} 
      onSelect={onSectorSelect}
      isMobile={isMobile}
    />
  </div>
  <div className="mc-right">
    <SoundToggle enabled={soundEnabled} onToggle={onSoundToggle} />
    <MotionToggle enabled={reducedMotion} onToggle={onMotionToggle} />
    <CommsCTA onClick={onCommsClick} />
    {isMobile && <HamburgerButton onClick={onDrawerToggle} />}
  </div>
  {isMobile && drawerOpen && (
    <MissionControlDrawer 
      sectors={SECTOR_DEFINITIONS}
      current={currentSector}
      onSelect={onSectorSelect}
      onClose={onDrawerToggle}
      soundEnabled={soundEnabled}
      onSoundToggle={onSoundToggle}
      reducedMotion={reducedMotion}
      onMotionToggle={onMotionToggle}
      onCommsClick={onCommsClick}
    />
  )}
</header>

// SectorSelector (Desktop): Click → Popover with sector list
// SectorSelector (Mobile): Handled in Drawer
// MissionClock: JetBrains Mono, tabular-nums, accent, format T+HH:MM:SS
// CommsCTA: Primary button "ENCRYPT COMMS" → scrolls to Sector 08
```

**CSS:**
```css
.mission-control {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 64px;
  z-index: 100;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 40px;
  background: rgba(var(--ground-elevated-rgb), 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}

@media (max-width: 768px) {
  .mission-control {
    padding: 0 16px;
    grid-template-columns: auto 1fr auto;
  }
}
```

---

### 2.2 MissionInitLoader (Global, P0)

```tsx
// src/components/MissionInitLoader.tsx
interface MissionInitLoaderProps {
  onComplete: () => void;
  progress: number; // 0-1 from OrbitalState
}

// Sequence (3s total):
// 0-33%: "INITIALIZING ORBITAL ARCHIVE…" + CSS/Fonts loaded
// 33-66%: "CALIBRATING PROBE…" + Three.js loaded
// 66-100%: "ESTABLISHING ORBIT…" + Shaders compiled + First frame
// 100%: "ORBITAL ARCHIVE ONLINE" → 500ms hold → onComplete()

// Visual:
// - Full viewport, ground background
// - Mission clock counting (mono, accent, 24px)
// - Orbital diagram building line-by-line (SVG stroke-dashoffset)
// - Progress bar (accent, 2px, top)
// - Skip link: "Skip to mission log" (focusable immediately)

// Reduced motion: Instant complete, no animation
// SessionStorage: 'loaderComplete' = true → skip on return
```

---

### 2.3 OrbitalDiagram (Sector 01, P0)

```tsx
// src/components/OrbitalDiagram.tsx
interface OrbitalDiagramProps {
  currentSector: number;        // Highlight active sector orbit
  onExpand: () => void;         // Click → full mission map
  size: number;                 // Container size (clamp 400-800px)
  interactive: boolean;         // False on reduced motion / mobile default
}

// SVG Structure (viewBox="0 0 1000 1000"):
// - Central body (Aura core) - pulsing accent glow
// - 8 orbital paths (ellipses, dashed, border/30)
//   - Sector 01: Inner orbit (Mission Briefing)
//   - Sector 02: Crew Dossier
//   - Sector 03: Orbital Systems
//   - Sector 04: Archive Vault (thicker, accent)
//   - Sector 05: Mission Log
//   - Sector 06: Specifications Bay
//   - Sector 07: Honors Deck
//   - Sector 08: Comms Array (outermost)
// - 8 artifacts on orbits (small circles, accent)
//   - Positioned by orbital mechanics (mean anomaly = sector * 45°)
// - Current sector indicator: glowing artifact + label
// - Hover artifact → tooltip with sector name
// - Click diagram → onExpand() (full screen mission map)

// Animation (prefers-reduced-motion: no-preference):
// - Orbits: slow rotation (60s period)
// - Artifacts: orbital motion (period = orbit index * 10s)
// - Central pulse: 2s ease-in-out infinite
// - Current sector: glow pulse 1.5s

// Accessibility:
// - <svg role="img" aria-label="Orbital archive map showing 8 mission sectors">
// - Each artifact: <g role="button" tabindex="0" aria-label="Sector 04: Archive Vault">
// - Keyboard: Enter/Space on artifact → onExpand()
```

---

### 2.4 MissionBriefing (Sector 01, P0)

```tsx
// src/sectors/MissionBriefing.tsx
interface MissionBriefingProps {
  cameraProgress: number;       // 0-1 within sector
  sectorProgress: number;       // 0-1 within sector
  isActive: boolean;            // Current sector
}

// Layout:
<section id="sector-01" className="sector mission-briefing" aria-labelledby="sector-01-title">
  <h2 id="sector-01-title" className="sr-only">Mission Briefing</h2>
  
  <div className="mb-content">
    <MissionClockCompact />           {/* Top-left, mono 13px, accent */}
    
    <OrbitalDiagram 
      currentSector={1}
      onExpand={() => openMissionMap()}
      size={Math.min(window.innerHeight * 0.6, 700)}
      interactive={!reducedMotion}
    />
    
    <div className="mb-text">
      <h1 className="mb-headline">
        HIMANSH SHARMA
      </h1>
      <p className="mb-subheadline">
        AI/ML ENGINEER ORCHESTRATING ORBITAL INTELLIGENCE
      </p>
      <p className="mb-position">
        AURA • GHOST • SENTIMENTAI • EXAMIFY
      </p>
    </div>
    
    <ScrollIndicator 
      text="BEGIN MISSION"
      onClick={() => lenis.scrollTo('#sector-02')}
    />
  </div>
</section>

// Choreography (on sector enter):
// 1. Camera arrives (world, 4s) → 2. Diagram builds (DOM, 600ms stagger) 
// 3. Headline rises (DOM, 600ms) → 4. Subheadline (DOM, 600ms delay 100ms)
// 5. Position (DOM, 600ms delay 200ms) → 6. Scroll indicator (DOM, 600ms delay 300ms)
// Total spread: 500ms (within 600ms budget)
```

---

### 2.5 CrewDossier (Sector 02, P1)

```tsx
// src/sectors/CrewDossier.tsx
interface CrewDossierProps {
  cameraProgress: number;
  sectorProgress: number;
  isActive: boolean;
  profile: ProfileData;           // From profile.ts
}

// Layout:
<section id="sector-02" className="sector crew-dossier" aria-labelledby="sector-02-title">
  <h2 id="sector-02-title" className="sr-only">Crew Dossier</h2>
  
  <div className="cd-grid">
    {/* Column 1: Profile + Doctrine */}
    <div className="cd-col cd-profile">
      <ProfileCard profile={profile} />
      <DoctrinePanel principles={DOCTRINE_PRINCIPLES} />
    </div>
    
    {/* Column 2: Specification (Focus Areas) */}
    <div className="cd-col cd-spec">
      <SpecificationPanel 
        title="SPECIFICATION"
        items={FOCUS_AREAS}        // From skills.ts categories
      />
    </div>
    
    {/* Column 3: Deployment (Projects) */}
    <div className="cd-col cd-deploy">
      <DeploymentPanel 
        title="DEPLOYMENT"
        projects={projectsData}    // From projects.ts
      />
    </div>
  </div>
</section>

// ProfileCard: Name, title, bio quote, avatar (orbital diagram mini)
// DoctrinePanel: 6 principles as list (Syne 600 18px, ink)
// SpecificationPanel: 3 focus areas as cards (icon + title + desc)
// DeploymentPanel: 4 project designations as chips (click → Archive Vault)
```

---

### 2.6 OrbitalSystems (Sector 03, P1)

```tsx
// src/sectors/OrbitalSystems.tsx
interface OrbitalSystemsProps {
  cameraProgress: number;
  sectorProgress: number;
  isActive: boolean;
}

// Three interactive orbital rings (CSS conic-gradient + SVG)
<section id="sector-03" className="sector orbital-systems" aria-labelledby="sector-03-title">
  <h2 id="sector-03-title" className="sr-only">Orbital Systems</h2>
  
  <div className="os-rings">
    {FOCUS_AREAS.map((area, i) => (
      <OrbitalRing
        key={area.id}
        index={i}
        total={3}
        data={area}
        isActive={isActive}
        onHover={(skills) => showSkillContext(skills)}
      />
    ))}
  </div>
  
  <div className="os-legend">
    {FOCUS_AREAS.map(area => (
      <LegendItem key={area.id} data={area} />
    ))}
  </div>
</section>

// OrbitalRing:
// - SVG circle, stroke = conic-gradient (accent → transparent)
// - Rotation animated (20s linear infinite, paused on reduced motion)
// - Hover: stroke-width expands, glow, tooltip with skills
// - Click: expands to show skill proficiency rings (SkillRing components)
// - Keyboard: Focus → same as hover

// LegendItem: Icon + Title + Description (Manrope 14px, ink-muted)
```

---

### 2.7 ArchiveVault (Sector 04, P0)

```tsx
// src/sectors/ArchiveVault.tsx
interface ArchiveVaultProps {
  cameraProgress: number;
  sectorProgress: number;
  isActive: boolean;
  projects: ProjectData[];        // From projects.ts
  filter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  expandedArtifact: string | null;
  onArtifactExpand: (designation: string) => void;
  onArtifactClose: () => void;
}

// Layout:
<section id="sector-04" className="sector archive-vault" aria-labelledby="sector-04-title">
  <h2 id="sector-04-title" className="sr-only">Archive Vault</h2>
  
  <div className="av-header">
    <h3 className="av-title">ARCHIVE VAULT</h3>
    <FilterPills
      options={FILTER_OPTIONS}
      active={filter}
      onChange={onFilterChange}
    />
  </div>
  
  <div className="av-grid" role="list">
    {filteredProjects.map(project => (
      <ArtifactSlot
        key={project.designation}
        project={project}
        isExpanded={expandedArtifact === project.designation}
        onExpand={onArtifactExpand}
      />
    ))}
  </div>
  
  {hasMore && (
    <LoadMoreTrigger onLoad={loadMoreProjects} />
  )}
  
  {expandedArtifact && (
    <ArtifactExpansion
      project={getProject(expandedArtifact)}
      onClose={onArtifactClose}
    />
  )}
</section>

// FilterPills: All / ML Ops / Agentic Systems / Data Intelligence
//   - Pill: bg-panel, ink text, border border/30
//   - Active: accent bg, ground text
//   - Horizontal scroll on mobile

// ArtifactSlot: (see 2.8)
// ArtifactExpansion: (see 2.9)
// LoadMoreTrigger: IntersectionObserver at bottom, "LOAD MORE ARTIFACTS"
```

---

### 2.8 ArtifactSlot (Sector 04, P0)

```tsx
// src/components/ArtifactSlot.tsx
interface ArtifactSlotProps {
  project: ProjectData;
  isExpanded: boolean;
  onExpand: (designation: string) => void;
}

// ProjectData includes:
// - designation: "AURA-01"
// - name: "Aura"
// - tagline: "ML Ops Platform"
// - preview: "/images/projects/aura.webp"
// - stack: ["React", "Python", "Kubernetes", "PostgreSQL"]
// - metrics: { uptime: "99.9%", throughput: "10K req/s", costReduction: "40%" }
// - category: "mlops"
// - links: { github: "...", demo: "..." }

<article className="artifact-slot" role="listitem">
  <header className="as-header">
    <span className="as-designation">{project.designation}</span>
    <OrbitalPathIndicator designation={project.designation} />
  </header>
  
  <div className="as-preview">
    <img 
      src={project.preview} 
      alt="" 
      loading="lazy"
      width="1600" height="900"
    />
    {/* LQIP: blur(20px) low-res placeholder */}
  </div>
  
  <div className="as-telemetry">
    <p className="as-tagline">{project.tagline}</p>
    <StackTags stack={project.stack} />
    <MetricsRow metrics={project.metrics} />
  </div>
  
  <footer className="as-footer">
    <button 
      className="btn btn-secondary as-expand"
      onClick={() => onExpand(project.designation)}
      aria-expanded={isExpanded}
    >
      VIEW ARTIFACT →
    </button>
  </footer>
  
  {isExpanded && (
    <TelemetryPanel project={project} />
  )}
</article>

// Hover (prefers-reduced-motion: no-preference):
// - Preview: transform scale(1.02)
// - OrbitalPathIndicator: stroke accent, glow
// - TelemetryPanel: slides up from bottom (40% height, 200ms expo-out)
// - Border: accent glow

// TelemetryPanel (on hover):
// - Mission designation + category badge
// - Stack tags (mono pills)
// - Metrics (mono, accent values)
// - "VIEW ARTIFACT" CTA
```

---

### 2.9 ArtifactExpansion (Sector 04, P0)

```tsx
// src/components/ArtifactExpansion.tsx
interface ArtifactExpansionProps {
  project: ProjectData;
  onClose: () => void;
}

// Full-screen overlay (preserves spatial continuity)
<div className="artifact-expansion" role="dialog" aria-modal="true" aria-labelledby="ae-title">
  <div className="ae-backdrop" onClick={onClose} />
  
  <div className="ae-panel">
    <header className="ae-header">
      <h2 id="ae-title" className="ae-designation">{project.designation}</h2>
      <button className="ae-close" onClick={onClose} aria-label="Close artifact">
        <XIcon size={24} />
      </button>
    </header>
    
    <div className="ae-content">
      <div className="ae-media">
        <img src={project.previewFull} alt="" />
      </div>
      
      <div className="ae-details">
        <h3 className="ae-name">{project.name}</h3>
        <p className="ae-tagline">{project.tagline}</p>
        
        <div className="ae-meta">
          <MetaItem label="CATEGORY" value={project.category} />
          <MetaItem label="STATUS" value={project.status} />
          <MetaItem label="LAUNCH" value={project.launchDate} />
        </div>
        
        <StackTags stack={project.stack} size="lg" />
        
        <MetricsGrid metrics={project.metrics} />
        
        <div className="ae-description">
          <h4>MISSION PARAMETERS</h4>
          <p>{project.description}</p>
        </div>
        
        <div className="ae-links">
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener" className="btn btn-ghost">
              <GithubIcon /> SOURCE CODE
            </a>
          )}
          {project.links.demo && (
            <a href={project.links.demo} target="_blank" rel="noopener" className="btn btn-primary">
              <ExternalIcon /> LIVE MISSION
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
</div>

// Animation: Morph from ArtifactSlot position (FLIP technique)
// - Panel expands from card rect → viewport
// - Content fades in (200ms delay)
// - Close: reverse morph
// - Focus trapped, Escape closes, focus returns to trigger
```

---

### 2.10 MissionLog (Sector 05, P1)

```tsx
// src/sectors/MissionLog.tsx
interface MissionLogProps {
  cameraProgress: number;
  sectorProgress: number;
  isActive: boolean;
  entries: TimelineEntry[];       // From timeline.ts (unified)
  filter: LogFilter;
  onFilterChange: (filter: LogFilter) => void;
  expandedEntry: string | null;
  onEntryExpand: (id: string) => void;
  onEntryClose: () => void;
}

// Layout:
<section id="sector-05" className="sector mission-log" aria-labelledby="sector-05-title">
  <h2 id="sector-05-title" className="sr-only">Mission Log</h2>
  
  <div className="ml-header">
    <h3 className="ml-title">MISSION LOG</h3>
    <FilterChips
      options={LOG_FILTERS}
      active={filter}
      onChange={onFilterChange}
    />
  </div>
  
  <div className="ml-entries" role="list">
    {filteredEntries.map(entry => (
      <LogEntry
        key={entry.id}
        entry={entry}
        isExpanded={expandedEntry === entry.id}
        onExpand={onEntryExpand}
        onClose={onEntryClose}
      />
    ))}
  </div>
</section>

// LogEntry:
<article className="log-entry" role="listitem">
  <div className="le-marker">
    <span className="le-date">{entry.date}</span>      {/* Mono, accent */}
    <span className="le-designation">{entry.designation}</span>  {/* Syne 600, ink */}
  </div>
  
  <div className="le-content">
    <header className="le-header">
      <h3 className="le-role">{entry.role}</h3>
      <p className="le-org">{entry.organization}</p>
      <TagRow tags={entry.tags} />                      {/* Category pills */}
    </header>
    
    <p className="le-description">{entry.description}</p>
    
    {entry.metrics && (
      <MetricsRow metrics={entry.metrics} />
    )}
  </div>
  
  <button 
    className="le-expand"
    onClick={() => onEntryExpand(entry.id)}
    aria-expanded={isExpanded}
  >
    <ChevronDownIcon size={16} />
  </button>
  
  {isExpanded && (
    <LogEntryExpansion entry={entry} onClose={onEntryClose} />
  )}
</article>

// Hover: bg tint 5% accent, marker expands (scale 1.2)
// Expanded: Full mission details (tech stack, artifacts, links)
```

---

### 2.11 SpecificationsBay (Sector 06, P1)

```tsx
// src/sectors/SpecificationsBay.tsx
interface SpecificationsBayProps {
  cameraProgress: number;
  sectorProgress: number;
  isActive: boolean;
  skills: SkillData[];            // From skills.ts
  searchQuery: string;
  onSearchChange: (query: string) => void;
  expandedRing: string | null;
  onRingExpand: (categoryId: string) => void;
  onRingClose: () => void;
}

// Layout:
<section id="sector-06" className="sector specifications-bay" aria-labelledby="sector-06-title">
  <h2 id="sector-06-title" className="sr-only">Specifications Bay</h2>
  
  <div className="sb-header">
    <h3 className="sb-title">SPECIFICATIONS BAY</h3>
    <SearchInput
      value={searchQuery}
      onChange={onSearchChange}
      placeholder="SEARCH SPECIFICATIONS…"
    />
  </div>
  
  <div className="sb-rings">
    {skillCategories.map(category => (
      <SkillRing
        key={category.id}
        category={category}
        skills={filteredSkills(category)}
        isExpanded={expandedRing === category.id}
        onExpand={onRingExpand}
        onClose={onRingClose}
      />
    ))}
  </div>
</section>

// SkillRing:
<div className="skill-ring" role="region" aria-label={`${category.name} specifications`}>
  {/* SVG Ring: conic-gradient showing average proficiency */}
  <svg className="sr-ring" viewBox="0 0 200 200">
    <circle 
      className="sr-track" 
      cx="100" cy="100" r="90" 
      stroke="var(--border)" stroke-width="8" fill="none"
    />
    <circle 
      className="sr-progress" 
      cx="100" cy="100" r="90" 
      stroke="var(--accent)" stroke-width="8" fill="none"
      stroke-dasharray={circumference}
      stroke-dashoffset={circumference * (1 - avgProficiency)}
      style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
    />
    <text className="sr-label" x="100" y="100" text-anchor="middle" dominant-baseline="middle">
      {category.icon}
    </text>
  </svg>
  
  <h4 className="sr-title">{category.name}</h4>
  <p className="sr-count">{skills.length} systems</p>
  
  <button 
    className="sr-expand"
    onClick={() => onRingExpand(category.id)}
    aria-expanded={isExpanded}
  >
    EXPAND
  </button>
  
  {isExpanded && (
    <SkillRingExpansion 
      category={category}
      skills={skills}
      onClose={onRingClose}
    />
  )}
</div>

// Hover: Ring stroke-width expands, glow, tooltip with top 3 skills
// Expanded: Grid of SkillPills with proficiency bars
```

---

### 2.12 HonorsDeck (Sector 07, P1)

```tsx
// src/sectors/HonorsDeck.tsx
interface HonorsDeckProps {
  cameraProgress: number;
  sectorProgress: number;
  isActive: boolean;
  recognitions: RecognitionData[];  // From timeline.ts (certifications + hackathons)
  expanded: boolean;
  onExpandToggle: () => void;
}

// Layout:
<section id="sector-07" className="sector honors-deck" aria-labelledby="sector-07-title">
  <h2 id="sector-07-title" className="sr-only">Honors Deck</h2>
  
  <div className="hd-header">
    <h3 className="hd-title">HONORS DECK</h3>
    <button className="hd-expand" onClick={onExpandToggle} aria-expanded={expanded}>
      {expanded ? 'COLLAPSE' : 'EXPAND ALL'}
    </button>
  </div>
  
  <div className="hd-patches" role="list">
    {recognitions.map(rec => (
      <MissionPatch key={rec.id} recognition={rec} />
    ))}
  </div>
  
  {expanded && (
    <div className="hd-chronological" role="list">
      {recognitions
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map(rec => (
          <HonorEntry key={rec.id} recognition={rec} />
        ))}
    </div>
  )}
</section>

// MissionPatch:
<article className="mission-patch" role="listitem">
  <svg className="mp-icon" aria-hidden="true">{rec.icon}</svg>
  <span className="mp-label">{rec.shortName}</span>
  <span className="mp-count">×{rec.count}</span>
</article>

// Hover: scale 1.05, glow, tooltip with full name
// HonorEntry: Date + Full name + Issuer + Verification link
```

---

### 2.13 CommsArray (Sector 08, P1)

```tsx
// src/sectors/CommsArray.tsx
interface CommsArrayProps {
  cameraProgress: number;
  sectorProgress: number;
  isActive: boolean;
  profile: ProfileData;
  onTransmit: (data: FormData) => Promise<void>;
}

// Layout:
<section id="sector-08" className="sector comms-array" aria-labelledby="sector-08-title">
  <h2 id="sector-08-title" className="sr-only">Comms Array</h2>
  
  <div className="ca-grid">
    {/* Primary: Direct Channels */}
    <div className="ca-primary">
      <h3 className="ca-section-title">DIRECT CHANNEL <span className="ca-badge">PRIMARY</span></h3>
      <ul className="ca-channels">
        <li>
          <span className="ca-label">ENCRYPTED EMAIL</span>
          <a href={`mailto:${profile.email}`} className="ca-value">{profile.email}</a>
        </li>
        <li>
          <span className="ca-label">SIGNAL</span>
          <a href={profile.signal} className="ca-value" target="_blank" rel="noopener">{profile.signalHandle}</a>
        </li>
        <li>
          <span className="ca-label">GITHUB</span>
          <a href={profile.github} className="ca-value" target="_blank" rel="noopener">github.com/{profile.githubHandle}</a>
        </li>
        <li>
          <span className="ca-label">LINKEDIN</span>
          <a href={profile.linkedin} className="ca-value" target="_blank" rel="noopener">linkedin.com/in/{profile.linkedinHandle}</a>
        </li>
      </ul>
    </div>
    
    {/* Secondary: Transmission Form */}
    <div className="ca-secondary">
      <h3 className="ca-section-title">TRANSMISSION FORM <span className="ca-badge">SECONDARY</span></h3>
      <form className="ca-form" onSubmit={handleSubmit}>
        <div className="ca-field">
          <label htmlFor="sector">SECTOR</label>
          <select id="sector" name="sector" className="ca-select">
            <option value="general">GENERAL</option>
            <option value="collaboration">COLLABORATION</option>
            <option value="consulting">CONSULTING</option>
            <option value="other">OTHER</option>
          </select>
        </div>
        <div className="ca-field">
          <label htmlFor="priority">PRIORITY</label>
          <select id="priority" name="priority" className="ca-select">
            <option value="low">LOW</option>
            <option value="normal" selected>NORMAL</option>
            <option value="high">HIGH</option>
            <option value="critical">CRITICAL</option>
          </select>
        </div>
        <div className="ca-field">
          <label htmlFor="message">MESSAGE</label>
          <textarea id="message" name="message" className="ca-textarea" rows={6} required />
        </div>
        <button type="submit" className="btn btn-primary ca-submit">
          TRANSMIT →
        </button>
      </form>
    </div>
  </div>
</section>

// Form: Netlify Forms / Formspree endpoint
// Honeypot field, rate limiting, toast confirmation
```

---

### 2.14 MissionCompleteFooter (Global, P1)

```tsx
// src/components/MissionCompleteFooter.tsx
interface MissionCompleteFooterProps {
  version: string;                // "2026"
  patches: RecognitionData[];     // For mission patch row
}

<footer className="mission-complete" role="contentinfo">
  <div className="mc-main">
    <p className="mc-copyright">© 2026 ORBITAL ARCHIVE</p>
    <div className="mc-telemetry">
      <span className="mc-label">TELEMETRY:</span>
      <a href={GITHUB} className="mc-link" aria-label="GitHub"><GithubIcon size={16} /></a>
      <a href={LINKEDIN} className="mc-link" aria-label="LinkedIn"><LinkedinIcon size={16} /></a>
      <a href={EMAIL} className="mc-link" aria-label="Email"><MailIcon size={16} /></a>
    </div>
  </div>
  
  <div className="mc-patches" role="list" aria-label="Mission patches">
    {patches.slice(0, 8).map(patch => (
      <MissionPatch key={patch.id} recognition={patch} size="sm" />
    ))}
  </div>
  
  <div className="mc-logs">
    <span className="mc-label">MISSION LOGS:</span>
    <span className="mc-version">v2026</span>
    <span className="mc-version">v2025</span>
    <span className="mc-version">v2024</span>
    <a href={GITHUB} className="mc-link">GITHUB</a>
    <a href="#sector-08" className="mc-link mc-cta">ENCRYPT COMMS</a>
  </div>
</footer>

// CSS: position: relative (not fixed), bleeds edges, above texture
// No background canvas behind it
```

---

### 2.15 SignalLost404 (Global, P2)

```tsx
// src/pages/SignalLost404.tsx
// Full viewport, centered
<div className="signal-lost">
  <div className="sl-content">
    <div className="sl-clock" aria-live="polite">
      <span className="sl-label">MISSION CLOCK</span>
      <span className="sl-time">T+00:00:00</span>  {/* Frozen */}
    </div>
    
    <h1 className="sl-title">SIGNAL LOST</h1>
    <p className="sl-subtitle">RECALIBRATE TRAJECTORY</p>
    
    <button className="btn btn-primary sl-cta" onClick={() => lenis.scrollTo('#sector-01')}>
      RETURN TO ORBIT
    </button>
    
    <p className="sl-hint">Or enter the Konami code for a deep space scan…</p>
  </div>
</div>

// Easter egg: Konami code (↑↑↓↓←→←→BA) → "DEEP SPACE SCAN INITIATED" → random project
```

---

### 2.16 CursorFollower (Global, P2)

```tsx
// src/components/CursorFollower.tsx
// Conditions: fine pointer + no reduced motion + not disabled
// Renders: 24px circle, border accent, bg transparent, pointer-events: none
// Position: follows mouse with 60fps requestAnimationFrame (lerp 0.15)
// Content: Dynamic label based on hover target
//   - ArtifactSlot: "AURA-01"
//   - Sector transition: "APPROACHING GHOST-02"
//   - SkillRing: "ORBITAL MECHANICS"
//   - Default: empty (hidden)

// CSS:
.cursor-follower {
  position: fixed;
  top: 0; left: 0;
  width: 24px; height: 24px;
  border: 2px solid var(--accent);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: opacity 150ms var(--ease-ui), width 200ms var(--ease-spring), height 200ms var(--ease-spring);
  opacity: 0;
}
.cursor-follower.visible { opacity: 1; }
.cursor-follower.label::after {
  content: attr(data-label);
  position: absolute;
  top: 50%; left: calc(100% + 8px);
  transform: translateY(-50%);
  white-space: nowrap;
  font: var(--text-mono);
  color: var(--accent);
  background: var(--ground-elevated);
  padding: 4px 8px;
  border-radius: 4px;
}
```

---

### 2.17 SoundSynthesis (Global, P2)

```typescript
// src/lib/soundSynthesis.ts
// Web Audio API - generated sounds, no assets

class SoundSynthesis {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private volume = 0.15;
  
  init() {
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.volume;
    this.masterGain.connect(this.ctx.destination);
  }
  
  // Orbital Resonance: Low sine, per-sector pitch
  playOrbitalResonance(sector: number) {
    if (!this.enabled || !this.ctx) return;
    const freq = 65.41 * Math.pow(2, sector / 12); // C2 + sector semitones
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.value = 0.01; // -40dB
    osc.connect(gain).connect(this.masterGain!);
    osc.start();
    // Fade out over 10s
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 10);
    osc.stop(this.ctx.currentTime + 10);
  }
  
  // Telemetry Beep: 800Hz square, 50ms
  playTelemetryBeep() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = 800;
    gain.gain.value = 0.03; // -30dB
    osc.connect(gain).connect(this.masterGain!);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);
    osc.stop(this.ctx.currentTime + 0.05);
  }
  
  // Artifact Acquire: 1200→800Hz sweep, 200ms
  playArtifactAcquire() {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.2);
    gain.gain.value = 0.05; // -25dB
    osc.connect(gain).connect(this.masterGain!);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.2);
    osc.stop(this.ctx.currentTime + 0.2);
  }
  
  setEnabled(enabled: boolean) { this.enabled = enabled; }
  setVolume(vol: number) { this.volume = vol; if (this.masterGain) this.masterGain.gain.value = vol; }
}

export const sound = new SoundSynthesis();
```

---

### 2.18 OrbitalStateProvider (Global, P0)

```tsx
// src/context/OrbitalState.tsx
interface OrbitalState {
  // Mission
  missionClock: number;
  currentSector: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  lastVisitedSector: number;
  
  // UI
  reducedMotion: boolean;
  soundEnabled: boolean;
  missionControlOpen: boolean;
  
  // Archive Vault
  projectFilter: ProjectFilter;
  expandedArtifact: string | null;
  
  // Mission Log
  logFilter: LogFilter;
  expandedEntry: string | null;
  
  // Specifications Bay
  skillSearch: string;
  expandedRing: string | null;
  
  // Loader
  loaderComplete: boolean;
  loaderProgress: number;
}

type OrbitalAction =
  | { type: 'TICK_CLOCK' }
  | { type: 'SET_SECTOR'; sector: number }
  | { type: 'TOGGLE_REDUCED_MOTION' }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'TOGGLE_MISSION_CONTROL' }
  | { type: 'SET_PROJECT_FILTER'; filter: ProjectFilter }
  | { type: 'EXPAND_ARTIFACT'; designation: string | null }
  | { type: 'SET_LOG_FILTER'; filter: LogFilter }
  | { type: 'EXPAND_ENTRY'; id: string | null }
  | { type: 'SET_SKILL_SEARCH'; query: string }
  | { type: 'EXPAND_RING'; categoryId: string | null }
  | { type: 'LOADER_PROGRESS'; progress: number }
  | { type: 'LOADER_COMPLETE' }
  | { type: 'HYDRATE'; state: Partial<OrbitalState> };

// Reducer + Context + Provider + Hooks (useOrbitalState, useMissionClock, etc.)
// Persistence: sessionStorage for PERSISTED_KEYS
// Hydration: On mount, read sessionStorage, dispatch HYDRATE
```

---

## 3. File Structure (Target)

```
src/
├── components/
│   ├── MissionControl.tsx           # NEW - Consolidated nav+HUD
│   ├── MissionInitLoader.tsx        # NEW - Loader with mission clock
│   ├── OrbitalDiagram.tsx           # NEW - Hero SVG diagram
│   ├── ArtifactSlot.tsx             # NEW - Project card replacement
│   ├── ArtifactExpansion.tsx        # NEW - Full artifact view
│   ├── LogEntry.tsx                 # NEW - Timeline entry
│   ├── SkillRing.tsx                # NEW - Proficiency ring
│   ├── MissionPatch.tsx             # NEW - Recognition badge
│   ├── CursorFollower.tsx           # NEW - Opt-in cursor label
│   ├── MissionCompleteFooter.tsx    # NEW - Footer
│   ├── ScrollMotionController.tsx   # REFACTOR - Preserve architecture
│   ├── CosmicBackground.tsx         # REFACTOR - Preserve architecture
│   ├── LenisProvider.tsx            # NEW - Extracted Lenis
│   ├── GSAPProvider.tsx             # NEW - Extracted GSAP
│   └── index.ts                     # Barrel exports
├── sectors/                         # NEW - Sector components (replaces sections/)
│   ├── MissionBriefing.tsx          # Sector 01
│   ├── CrewDossier.tsx              # Sector 02
│   ├── OrbitalSystems.tsx           # Sector 03
│   ├── ArchiveVault.tsx             # Sector 04
│   ├── MissionLog.tsx               # Sector 05
│   ├── SpecificationsBay.tsx        # Sector 06
│   ├── HonorsDeck.tsx               # Sector 07
│   ├── CommsArray.tsx               # Sector 08
│   └── index.ts
├── context/
│   └── OrbitalState.tsx             # NEW - Global state
├── lib/
│   ├── soundSynthesis.ts            # NEW - Web Audio API
│   ├── orbitalMechanics.ts          # NEW - Orbital calculations
│   └── formatters.ts                # NEW - Clock, dates, numbers
├── data/
│   ├── projects.ts                  # KEEP - Verified
│   ├── timeline.ts                  # KEEP - Verified
│   ├── skills.ts                    # KEEP - Verified
│   ├── profile.ts                   # KEEP - Verified
│   └── constants.ts                 # NEW - Sector definitions, filters, doctrine
├── hooks/
│   ├── useOrbitalState.ts           # NEW - Context hooks
│   ├── useReducedMotion.ts          # NEW - Media query + UI sync
│   ├── useLenis.ts                  # NEW - Lenis instance
│   └── useGSAP.ts                   # NEW - GSAP context
├── styles/
│   ├── tokens.css                   # NEW - Design tokens (from art direction)
│   ├── globals.css                  # REFACTOR - index.css → globals.css
│   └── components.css               # NEW - Component-specific styles
├── App.tsx                          # REFACTOR - New composition
├── main.tsx                         # KEEP - Entry point
└── vite-env.d.ts                    # KEEP
```

---

## 4. Migration Checklist

### Phase 3A: Visual Prototype (Week 1)
- [ ] Create `tokens.css` from art direction specs
- [ ] Build `OrbitalStateProvider` + hooks
- [ ] Build `MissionInitLoader` + integrate in App
- [ ] Build `MissionControl` (desktop + mobile drawer)
- [ ] Build `OrbitalDiagram` (SVG, interactive)
- [ ] Build `MissionBriefing` (Sector 01)
- [ ] Refactor `ScrollMotionController`: sector events, reduced motion, color uniforms
- [ ] Refactor `CosmicBackground`: poster fallback, init after LCP, sector color uniforms
- [ ] Build `ArtifactSlot` + `ArtifactExpansion`
- [ ] Build `ArchiveVault` (Sector 04) with filter + infinite scroll
- [ ] Test one full sector transition (01→04)

### Phase 3B: Core Sectors (Week 2)
- [ ] Build `CrewDossier` (Sector 02)
- [ ] Build `OrbitalSystems` (Sector 03)
- [ ] Build `MissionLog` (Sector 05)
- [ ] Integrate all sectors in App with ScrollMotionController
- [ ] Verify camera poses map 1:1 to sectors
- [ ] Test mobile recomposition at 390px

### Phase 3C: Remaining Sectors (Week 3)
- [ ] Build `SpecificationsBay` (Sector 06)
- [ ] Build `HonorsDeck` (Sector 07)
- [ ] Build `CommsArray` (Sector 08)
- [ ] Build `MissionCompleteFooter`
- [ ] Build `SignalLost404`
- [ ] Remove old components (Navbar, StageHud, HeroSection, etc.)
- [ ] Clean up imports, barrel files

### Phase 4: Polish & QA (Week 4)
- [ ] Build `CursorFollower` (opt-in)
- [ ] Build `SoundSynthesis` (opt-in)
- [ ] Accessibility audit (axe, keyboard, screen reader)
- [ ] Performance audit (Lighthouse, WebPageTest, real device)
- [ ] Cross-browser testing
- [ ] Reduced motion verification (OS + UI)
- [ ] No-JS / No-WebGL verification
- [ ] Self-score with jury-lens rubric
- [ ] Deploy to staging → production

---

## 5. Risk Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Three.js shader compilation fails on mobile | Medium | High | Poster fallback, graceful degradation, test on real devices early |
| Lenis + GSAP sync issues on sector boundaries | Medium | High | Extensive integration tests, fallback to CSS scroll-snap |
| Font loading CLS (Syne) | High | Medium | Preload, size-adjust fallback, font-display: swap |
| ArtifactExpansion FLIP animation jank | Medium | Medium | Use `transform` only, `will-change`, test 60fps |
| Infinite scroll memory leak | Low | High | Virtualize after 20 items, cleanup IntersectionObserver |
| Sound synthesis AudioContext blocked | Medium | Low | Require user gesture, fallback to silent |
| SessionStorage hydration mismatch | Low | Medium | Hydrate in useEffect, suppress SSR mismatch |

---

**End of Component Map Document**  
**Ready for Phase 3 Implementation**