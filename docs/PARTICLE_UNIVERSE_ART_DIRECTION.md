# Particle Universe Art Direction — The Orbital Archive

**Direction Spec (Single Line):**  
`Flown world (+ Archive index) for Himansh Sharma — The Orbital Archive: A continuous scroll-driven three-layer cosmic particle current carries visitors smoothly across seven orbital chapters around a crescent world, project archive, and gravitational singularity. Ground #05070B, ink #F1F5F8, accents #91D8F2 (glacier blue) & #C6A77B (restrained champagne). Display Zodiak at 42-84px, body Switzer at 16-17px. Clock cubic-bezier(0.22, 1, 0.36, 1), ladder 160/280/440/1000ms.`

**Status:** Phase 2 Specification (Grounded in Phase 0 Repository Audit & Phase 1 React Bits Component Study)  
**Target:** `https://himanshsharma.me/` · Local: `http://localhost:5173/`

---

## 1. Visual Thesis

The particle field is the **connective atmospheric medium** of The Orbital Archive—not a decorative screen-saver behind disconnected sections, and not a bright particle-demo spectacle. Visitors should perceive moving gently through three-dimensional deep space filled with fine, softly illuminated cosmic dust carried by orbital currents.

### Sensory Qualities
- **Target feel:** Calm, deep, airy, cinematic, tactile, restrained, editorial.
- **Explicit anti-patterns rejected:** Random blinking starfields, cyberpunk grids, neon halos, purple/rainbow washes, click-explosion bursts, saturated glowing rings around the cursor, or overlapping bokeh obscuring foreground typography.

---

## 2. Color & Luminance Discipline

### Core Palette Tokens
| Role | Hex | Linear RGB / Shader Target | Surface / Usage Budget |
| :--- | :--- | :--- | :--- |
| **Near-Black Void** | `#05070B` | `(0.0196, 0.0275, 0.0431)` | Primary canvas clear color & background void (`>= 75%` frame area) |
| **Deep Navy** | `#07111E` | `(0.0275, 0.0667, 0.1176)` | Deep cosmic depth gradients & planetary shadow tone |
| **Secondary Depth** | `#0C1825` | `(0.0471, 0.0941, 0.1451)` | Mid-depth nebula curtains & subtle tonal bands |
| **Foreground Surface** | `#101C29` | `(0.0627, 0.1098, 0.1608)` | Protected elevated UI surfaces (active project panel, contact form scrim) |
| **Primary Text** | `#F1F5F8` | — | Display headings & primary content (`> 16:1` contrast on `#05070B`) |
| **Secondary Text** | `#A8B5C2` | — | Body copy & descriptions (`> 8.5:1` contrast on `#05070B`) |
| **Glacier Blue** | `#91D8F2` | `(0.5686, 0.8471, 0.9490)` | Primary particle illumination & subtle atmospheric currents |
| **Soft Silver** | `#CBD5DF` | `(0.7961, 0.8353, 0.8745)` | Core starlight & cosmic dust luminance |
| **Muted Champagne** | `#C6A77B` | `(0.7765, 0.6549, 0.4824)` | Strictly restrained accent (`<= 6%` of particles; planetary twilight & orbital focal highlights) |

### Anti-Banding & Soft Rendering Rules
1. **Screen-Space Dithering (from React Bits `SoftAurora`):** Apply triangular screen-space dither (`(hash - 0.5) / 255.0`) to `voidFragmentShader` and nebula gradients so `#05070B -> #07111E -> #0C1825` transitions never band on 8-bit displays.
2. **Soft Point Falloff (from React Bits `Particles` & `Antigravity`):** Avoid hard circular masks or over-bright white cores. Use smooth exponential/Gaussian radial attenuation (`exp(-d * d * k) * smoothstep(0.5, 0.12, d)`), capping per-particle alpha below `0.78` on mid-field dust and `0.11` on near-field bokeh.
3. **Blending Control:** Use additive blending with carefully scaled per-fragment energy (`col * alpha`) so overlapping particles enrich depth softly instead of clipping to solid white blobs.

---

## 3. Three-Layer Depth Architecture

| Layer | Purpose | Desktop Count | Mobile Count | Point Size (Base) | Alpha Ceiling | Parallax / Depth Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Layer 1: Distant Starfield** | Spatial scale & deep perspective | `1,500` | `620` | `1.1 – 3.2 px` shader-clamped | `0.78` material multiplier | Deterministic far spherical shell; slow reversible scroll drift and near-imperceptible twinkle. |
| **Layer 2: Mid-Depth Cosmic Dust** | Continuous orbital flow & chapter morphology | `1,400` | `520` | `1.6 – 7.6 px` shader-clamped | `0.68` material multiplier | Seeded curved orbital bands; transforms continuously across all 7 stages; subtly elongates under signed scroll velocity. |
| **Layer 3: Near-Field Soft Bokeh** | Foreground parallax & spatial depth | `85` | `32` | `7.5 – 25 px` shader-clamped | `0.16` fragment ceiling | Peripheral particles with stronger parallax; wide soft falloff and a progressive fade through Stage 07. |
| **Constellation Filaments** | Structural resonance (Stage 03/05) | `18` anchors, at most `9` links | `12` anchors, at most `6` links | `1 px` hairline | `0.035` Stage 05 alpha | Seeded single-neighbor links with short spans; no per-frame rebuild; rare, very low-contrast and lightly responsive to pointer proximity. |
| **Orbital Flow Threads** | Chapter-specific current trails (Stage 02/03) | `8` ribbons | `5` ribbons | `1 px` hairline | `0.075` peak before stage weight | Fine curves with subdued baseline visibility; strongest in Thesis and Archive, reduced around Experience and Horizon. |

---

## 4. Foreground vs. Background Separation

To maintain **>= 4.5:1** contrast across every scroll stop while keeping the particle universe clearly alive in negative space:
1. **Background (`z-0`):** Deep obsidian `#05070B` void shader, soft dithered `#07111E / #0C1825` nebula curtains, distant Layer 1 stars, Crescent Planet, Event Horizon Singularity.
2. **Midground (`z-0` to `z-[1]`):** Layer 2 flowing dust, Layer 3 peripheral bokeh, sparse orbital threads & constellation links, plus `CursorLight` (`z-[1]`) radial silver-cyan glow (`248px` diameter, max `0.085` alpha) that subtly brightens nearby particles without obscuring UI.
3. **Foreground (`z-10` to `z-[70]`):** Editorial typography (`Zodiak` / `Switzer`), hairline architectural ledgers, directional local scrims (`hero-copy-scrim`, `hero-metrics-scrim`) behind open-field copy, and elevated `#101C29` / `rgba(10, 18, 29, 0.78)` plates solely for high-density interactive containers (`ProjectVisualPlate`, active project details, `Recognition` featured milestone, `Contact` form).

---

## 5. Typography & UI Restraint Guardrails

- **Typography Pairing:** Self-hosted `Zodiak` (display serif, `Light/Regular/Italic/Bold`), `Switzer` (geometric sans, `400/500/600`), and `IBM Plex Mono` (`400`, strictly for tabular telemetry, stage indices, dates, and code tags).
- **Bug Fix Identified in Phase 0:** Remove shadcn/fontsource stylesheet pollution in `src/index.css` (`@fontsource-variable/noto-sans`, `@fontsource-variable/playfair-display`, `:root` light-mode `--background: oklch(1 0 0)` and `body { @apply bg-background }`) that conflicted with `--bg-void: #05070B` and self-hosted fonts.
- **Non-Generic Layout:** Maintain borderless hairline grids, asymmetric framing (`max-w-2xl` / left-weighted Experience column clearing the right-side Black Hole), zero repeated rounded card walls, zero decorative skill bars, zero em dashes (`—`) in UI prose, and 100% verified resume facts.
