# Reference-to-Code Mapping

This document maps each design reference to the specific source files and components that will be influenced.

## Reference Priority & Implementation Mapping

### 1. Satori-web — Primary Continuous-Scroll 3D Architecture
**Source:** https://github.com/NoesisNous/Satori-web | https://jawadrizvi.com/v2/

**Influenced Files:**
- `src/components/ScrollMotionController.tsx` — Lenis + GSAP ScrollTrigger scroll controller (already implemented, verify/extend)
- `src/components/CosmicBackground.tsx` — Persistent R3F scene with interpolated camera poses (already has 7 poses, refine)
- `src/App.tsx` — Main composition with persistent scene wrapper

**Key Techniques to Extract:**
- Persistent Three.js scene that never unmounts between sections
- Scroll-linked camera interpolation between predefined poses
- GSAP ScrollTrigger for global choreography
- Reverse scrolling support
- No hard cuts or background-image swapping

---

### 2. Abhay Raj — Space Environment & Shader Reference
**Source:** https://github.com/abhay-byte/threejs_portfolio | https://abhay-byte.web.app/

**Influenced Files:**
- `src/components/CosmicBackground.tsx` — Planet materials, atmosphere shader, starfield, nebula
- `src/shaders/` — New shader files for planet surface, atmosphere, nebula

**Key Techniques to Extract:**
- Planet geometry with realistic surface materials
- Atmosphere/fresnel shader for planetary glow
- Particle-based starfield with depth
- Procedural nebula/cloud shaders
- Performance-optimized shader patterns

---

### 3. GetLayers Laocoon — Scroll-Orbit Interaction
**Source:** https://www.getlayers.ai/layer/laocoon

**Influenced Files:**
- `src/components/CosmicBackground.tsx` — Camera pose definitions and interpolation logic
- `src/components/ScrollMotionController.tsx` — Scroll progress to camera mapping

**Key Techniques to Extract:**
- Scroll-driven orbiting around 3D subject
- Sapphire/glass material treatment for UI elements
- Smooth camera transitions between orbital positions

---

### 4. GetLayers Planet — Planetary Geometry & Atmosphere
**Source:** https://www.getlayers.ai/layer/planet

**Influenced Files:**
- `src/components/CosmicBackground.tsx` — Planet mesh, atmosphere shell, cloud layer

**Key Techniques to Extract:**
- Multi-layer planet: surface + atmosphere + clouds
- Atmospheric scattering/fresnel effect
- Cloud layer with subtle animation

---

### 5. GetLayers Starfield Close — Distant Starfield & Depth
**Source:** https://www.getlayers.ai/layer/starfield-close

**Influenced Files:**
- `src/components/CosmicBackground.tsx` — Starfield implementation

**Key Techniques to Extract:**
- Multi-layer starfield (near/far) for parallax depth
- Star twinkle/size variation
- Performance-optimized point cloud

---

### 6. GetLayers Elliptical Galaxy — Galactic Formations
**Source:** https://www.getlayers.ai/layer/elliptical-galaxy

**Influenced Files:**
- `src/components/CosmicBackground.tsx` — Nebula/galaxy background element

**Key Techniques to Extract:**
- Volumetric nebula/galaxy shader
- Elliptical particle distribution
- Subtle rotation/drift animation

---

### 7. GetLayers Event Horizon — Black Hole & Lensing
**Source:** https://www.getlayers.ai/layer/event-horizon

**Influenced Files:**
- `src/components/CosmicBackground.tsx` — Black hole mesh and accretion disk
- `src/shaders/blackHoleFragment.ts` — Existing black hole shader (enhance)
- `src/shaders/blackHoleVertex.ts` — Existing vertex shader

**Key Techniques to Extract:**
- Schwarzschild black hole with gravitational lensing
- Rotating accretion disk with Doppler shift
- Event horizon visual treatment

---

### 8. GetLayers Orbital Winds — Orbital Light Trails
**Source:** https://www.getlayers.ai/layer/orbital-winds

**Influenced Files:**
- `src/components/CosmicBackground.tsx` — Particle trails, orbital paths

**Key Techniques to Extract:**
- Orbital particle trails around planet
- Limb lighting on planetary edge
- Subtle particle motion in atmosphere

---

### 9. Reel Halo (Optional) — Continuous Camera Travel
**Source:** https://brandmotion.dev/store/reel-halo

**Influenced Files:**
- `src/components/ScrollMotionController.tsx` — Camera path interpolation
- `src/components/CosmicBackground.tsx` — Camera pose definitions

**Key Techniques to Extract:**
- Continuous camera travel driven by scroll
- Smooth easing between keyframes
- Cinematic camera choreography

---

### 10. Ruturaj Portfolio (Optional) — Layout & Content Presentation
**Source:** https://brandmotion.dev/store/ruturaj-portfolio

**Influenced Files:**
- `src/sections/HeroSection.tsx` — Asymmetric editorial layout
- `src/sections/AboutSection.tsx` — Two-column glass cards
- `src/sections/ProjectsSection.tsx` — Premium project panels
- `src/sections/TimelineSection.tsx` — Compact timeline
- `src/sections/SkillsSection.tsx` — 2x2 Bento grid
- `src/sections/RecognitionSection.tsx` — Horizontal composition
- `src/sections/ContactSection.tsx` — Form over planetary horizon
- `src/components/Navbar.tsx` — Inset floating glass navbar
- `src/components/StageHud.tsx` — Right-side 01/07 HUD
- `src/index.css` — Global styles, glass-morphism, typography

**Key Techniques to Extract:**
- Asymmetric editorial hero layout
- Glass-morphism UI panels with backdrop-filter
- Refined typography scale (Cormorant Garamond / Manrope)
- Color palette implementation
- Content hierarchy and spacing

---

## Design Specification Implementation

### Palette (CSS Variables)
```css
:root {
  --bg: #07111C;           /* Background */
  --deep-space: #091827;   /* Deep space */
  --glacier-cyan: #91D8F2; /* Glacier cyan */
  --silver: #C6D4E1;       /* Silver */
  --champagne: #C6A77B;    /* Muted champagne */
  --text-main: #F1F5F8;    /* Main text */
  --text-secondary: #A9BAC9; /* Secondary text */
}
```

### Typography
- **Display headings:** Cormorant Garamond (Google Fonts)
- **Body and controls:** Manrope (Google Fonts)

### Interface Components
1. **Navbar** — Inset floating glass navbar (`src/components/Navbar.tsx`)
2. **StageHUD** — Right-side 01/07 through 07/07 navigation HUD (`src/components/StageHud.tsx`)
3. **Hero** — Asymmetric editorial hero (`src/sections/HeroSection.tsx`)
4. **About** — Refined translucent content panels (`src/sections/AboutSection.tsx`)
5. **Engineering Focus** — Three-column glass cards (`src/sections/EngineeringFocusSection.tsx`)
6. **Projects** — Four premium project panels (`src/sections/ProjectsSection.tsx`, `src/components/ProjectCard.tsx`)
6. **Timeline** — Compact experience timeline (`src/sections/TimelineSection.tsx`)
7. **Skills** — 2x2 technical skills Bento (`src/sections/SkillsSection.tsx`)
8. **Recognition** — Horizontal recognition/certification composition (`src/sections/RecognitionSection.tsx`)
9. **Contact** — Contact form over luminous blue planetary horizon (`src/sections/ContactSection.tsx`)

### Environment (CosmicBackground)
- One persistent Three.js/R3F scene
- One planet with realistic atmosphere (surface + atmosphere shell + clouds)
- One multi-layer starfield (near/far for depth)
- Procedural/shader-driven nebula (elliptical galaxy)
- One black hole with rotating accretion disk + lensing
- Subtle particle motion (orbital winds, atmospheric particles)
- One continuously interpolated camera path (7 poses for 7 sections)

### Motion
- Use existing authoritative scroll-progress controller (`ScrollMotionController.tsx`)
- Use GSAP ScrollTrigger for global choreography
- Keep Lenis synchronized
- Never reset camera between sections
- No background-image swapping
- No hard cuts
- Support reverse scrolling