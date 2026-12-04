# Particle Motion Specification — The Orbital Archive

**Status:** Synchronized with Final Shipped Implementation (`v2.0`)  
**Single Authoritative Scene:** `CosmicBackground.tsx` integrating `ParticleUniverse.tsx` (`THREE.BufferGeometry`, `THREE.Points`, `ShaderMaterial`, `THREE.LineSegments`)  
**Single Scroll Source:** `OrbitalStageContext` + `ScrollMotionController` (`Lenis` `lerp: 0.095` + `GSAP` ticker `deltaTime * 0.001` + `ScrollTrigger`)
**Initialization Manager:** `OrbitalStageContext` Readiness State + `OrbitalPreloader.tsx`

---

## 1. Shared Uniform Contract

All particle layers, orbital flow ribbons, constellation links, and planetary/void shaders update synchronously inside one shared render pass from a single uniform state object:

| Uniform | Type | Source & Smoothing |
| :--- | :--- | :--- |
| `uTime` | `float` | Accumulated active frame time (`0` frozen under `prefers-reduced-motion: reduce`) |
| `uScrollProgress` | `float` | Normalized authoritative scroll progress `[0.0 .. 1.0]` (`cameraProgressRef.current`), continuous forward & reverse |
| `uScrollVelocity` | `float` | Smoothed signed scroll velocity `[-1.0 .. 1.0]` derived from `Lenis.velocity` (clamped & damped exponentially toward `0` when resting) |
| `uScrollTravel` | `float` | Continuous bidirectional distance integral of scroll progress (ensures particles drift naturally forward AND reverse smoothly without resets) |
| `uStage` | `float` | Continuous floating stage coordinate `uScrollProgress * 6.0` (`[0.0 .. 6.0]`) |
| `uPointer` | `vec4` | `(ndcX, ndcY, activeWeight, aspectRatio)` smoothly damped (`1 - exp(-dt * 7.5)`), `activeWeight = 0` on touch/reduced motion |
| `uProjectFocus` | `vec3` | Smoothly interpolated focal coordinate `(x, y, accentMix)` driven by `activeProjectId` in Stage 03 (`Aura`, `Ghost`, `SentimentAI`, `Examify`) |
| `uResolution` | `vec2` | Canvas pixel dimensions `(width * dpr, height * dpr)` |
| `uPixelRatio` | `float` | Adaptive clamped DPR (`min(devicePixelRatio, 1.5)`, dynamically stepped down if rolling frame time > `24ms`) |
| `uOpacity` | `float` | Layer-specific master visibility / quality multiplier |

---

## 2. Deterministic Geometry & Reversibility Guarantee

- **Zero Dynamic Geometry Rebuilds:** Every particle's base seed (`aSeed`: 4 deterministic floats from Mulberry32 PRNG), orbital angle, band offset, color mix, and baseline coordinate are uploaded **once** at scene initialization.
- **Bidirectional Scroll Symmetry:** All seven chapter transformations are evaluated analytically in GLSL as smooth $C^1$-continuous `smoothstep` blends of `uStage` (`[0..6]`). Scrolling from Stage `01 -> 07` and back `07 -> 01` returns every particle and camera coordinate deterministically along the identical trajectory with **zero teleportation, zero particle respawn glitches, and zero hard cuts**.

---

## 3. Scroll Velocity Response (Restrained Physics)

Inspired by React Bits `Galaxy` (velocity squash) and `Antigravity` (directional elongation):
1. **Input Clamping & Damping:** Raw `lenis.velocity` is normalized (`clamp(v / 32.0, -1.0, 1.0)`) and exponentially damped (`decayRate = 7.5` when accelerating, `4.2` when settling) so fast wheel flicks feel responsive while settling calmly within `~0.5s` of stopping.
2. **Visual Response:**
   - **Gentle Flow Elongation:** Mid-depth dust particles elongate smoothly along their projected travel/flow direction by `1.0 + abs(uScrollVelocity) * 1.15` (capped at `2.15x` max stretch—never warp-speed lines).
   - **Modest Current Acceleration:** Phase offset shifts smoothly by `uScrollVelocity * 0.22` and luminance rises gently by `1.0 + abs(uScrollVelocity) * 0.18`.
   - **At Rest:** Stretch returns cleanly to `1.0` circular soft dust; environment returns to calm orbital drift.

---

## 4. Seven-Stage Particle Choreography

Each stage weight $w_i = \text{smoothBell}(uStage, i, \text{width})$ blends continuously with its neighbors:

| Stage | Name | Camera Trajectory | Layer 1 (Stars) | Layer 2 (Cosmic Dust Flow) | Layer 3 (Near Bokeh) & Filaments |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **Hero / Origin** | Open balanced observatory frame (`[-1.15, 0.35, 8.6]`) + subtle idle orbit float | Calm deep field with slow spherical drift | Soft **Orbital Halo Portal** orbiting in open right space (`heroCenter [3.6, -0.15, -5.8]`) clearing Hero typography | Soft peripheral bokeh, subtle faint coordinate ring |
| **02** | **About / Thesis** | Diagonal ascent through laminar depth (`[-1.85, 3.65, 7.6]`) | Vertical parallax & upward flow | Braided diagonal **Neural Helix** streams curving softly across midground | Flowing orbital filaments lift along diagonal trajectories |
| **03** | **Projects / Orbital Archive** | Lateral orbital flyby (`[2.25, 1.35, 8.9]`) with project focus sway | Steady cosmic depth behind archive | Curved **Orbital Wave Ribbon** converging around `uProjectFocus` and tinting subtly (`#91D8F2 <-> #C6A77B <-> #CBD5DF`) | Flowing filaments trace active project transition |
| **04** | **Experience / Gravitational Path** | Gentle right-offset bank (`[1.55, 0.5, 10.2]`) | Calm peripheral depth (`expLeftMask` protects ledger) | Pure particle **Keplerian Gravitational Vortex** (`bhCenter [5.4, 0.25, -7.2]`) rotating smoothly with zero opaque disc | Filaments bow gracefully beside spiral |
| **05** | **Skills / Constellation** | Deep space pull-back (`[0.2, -0.35, 15.8]`, `FOV 50`) | Field opens radially (`1.44x`) | Wide open 3D lattice suspended calmly across depth | **Constellation Filaments** (`48` anchors / up to `28` links) glow subtly (`0.25` weight) |
| **06** | **Recognition / Drift** | Elevated serene drift (`[-0.65, -0.4, 12.8]`) | Soft ambient twinkle (`0.88x`) | Radiant tranquil crystalline suspension with calm zenith uplift | Constellation fades smoothly; serene open depth |
| **07** | **Contact / Horizon** | Downward serene pitch toward lower rim (`[-0.2, 0.72, 7.8]`) | Dark upper star sky above links/form | **Dawn Horizon Wave** (`y ≈ -5.95 + 0.022x²`) settling softly beneath contact ledger & form alongside lower horizon atmospheric scatter | Near bokeh fades out cleanly (`-> 0.0`) leaving Contact controls pristine |

---

## 5. Cursor Light Synchronization

- **Desktop Fine Pointer Only (`(hover: hover) and (pointer: fine)`):**
  - `CursorLight.tsx` renders a soft `248px` radial glacier-blue/silver gradient (`rgba(145, 216, 242, 0.085)` -> `transparent`) driven via `gsap.quickTo` (zero React state updates, zero competing `rAF` loops).
  - Shared `pointerRef` feeds `uPointer` in `ParticleUniverse`: particles within normalized screen distance `R ≈ 0.22` around the pointer gain a subtle `+0.26` silver-cyan illumination boost and gentle `~0.08` world-unit organic attraction/parting.
- **Touch / Coarse Pointer & Reduced Motion:** Both `CursorLight` and `uPointer` interaction weight stay `0`.

---

## 6. Performance & Accessibility Budgets

- **Actual Counts Uploaded Once (`isNarrow` < 768px vs Desktop):**
  - Desktop: `1,500` starfield + `1,400` cosmic dust + `85` near bokeh = `2,985` points + `<= 28` constellation segments + `8` threads (`288` segments).
  - Mobile (`width < 768`): `620` starfield + `520` cosmic dust + `32` near bokeh = `1,172` points + `<= 16` constellation segments + `5` threads (`180` segments).
- **Additive Blending Alpha Fix:** Hardware `THREE.AdditiveBlending` multiplies `gl_FragColor.rgb * gl_FragColor.a`; shaders output linear un-premultiplied `vec4(col, alpha)` cleanly without squaring transparency.
- **Adaptive Quality Guard:** Rolling 60-frame timing check steps DPR down (`1.5 -> 1.15 -> 1.0`) if average frame time exceeds `24ms`.
- **Visibility & Reduced Motion:**
  - `document.hidden === true`: skips rendering and delta accumulation cleanly.
  - `prefers-reduced-motion: reduce`: halts `uTime` drift, disables Lenis smooth scroll, disables `CursorLight`, disables velocity stretch, and renders crisp deterministic static compositions on initial paint & discrete scroll/anchor updates.
  - No WebGL (`--disable-webgl`): `.cosmic-poster` CSS atmospheric horizon renders cleanly with zero runtime errors.
