# Particle Motion Specification — The Orbital Archive

**Status:** Phase 2 Specification  
**Single Authoritative Scene:** `CosmicBackground.tsx` integrating `ParticleUniverse.tsx` (`THREE.BufferGeometry`, `THREE.Points`, `ShaderMaterial`, `THREE.LineSegments`)  
**Single Scroll Source:** `OrbitalStageContext` + `ScrollMotionController` (`Lenis` + `GSAP ScrollTrigger`)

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
| **01** | **Hero / Origin** | Grazing dark crescent planet on open right (`[-1.45, 0.42, 8.5]`) | Calm deep field framing left typography | Gentle inward orbital halo spiraling loosely around the right-hand crescent (`x ≈ +4.5`) | Minimal peripheral bokeh (`0.65×`), subtle orbital current |
| **02** | **About / Thesis** | Steep ascent over planetary limb (`[-2.05, 4.15, 7.2]`) | Parallax separation increases vertically | Dust currents stretch upward & diagonally into atmospheric laminar streams; soft nebula wisps lift | Flowing orbital threads become gently legible (`0.10` alpha) |
| **03** | **Projects / Orbital Archive** | Lateral flyby (`[2.55, 1.48, 9.0]`) | Steady cosmic depth behind archive | Curved orbital ribbon sweeps around archive space; particles near active project focal vector subtly condense (`+18%` soft lift & color shift `#91D8F2 <-> #C6A77B`) | Orbital threads trace curved path; previous/next clicks glide smoothly via `uProjectFocus` damping |
| **04** | **Experience / Gravitational Path** | Banking toward right-offset singularity (`[1.85, 0.55, 10.4]`) | Dimmed slightly behind left ledger (`0.78×`) | Dust enters controlled Keplerian spiral trajectory orbiting `blackHoleGroup` (`x ≈ +6.8`) without glowing ring glare | Bokeh clears left text lane; subtle gravitational shear |
| **05** | **Skills / Constellation** | Pull-back into deep open space (`[0.25, -0.45, 16.2]`) | Field expands radially (`1.28×` spread) | Dust disperses gracefully into wide calm 3D lattice | **Sparse constellation connections** peak softly (`0.13` alpha) across structural nodes |
| **06** | **Recognition / Drift** | High-altitude contemplative drift (`[-0.75, -0.55, 13.0]`) | Sparse, quiet luminance (`0.68×`) | Flow velocity slows (`0.42×`); particles soften into tranquil drift clusters | Constellation links fade; atmospheric calm |
| **07** | **Contact / Horizon** | Downward pitch toward planetary dawn (`[-0.25, 0.85, 7.6]`) | Quiet upper sky above horizon | Dust glides downward and settles gently along the curved lower horizon arc (`y ≈ -3.2`) | Near-field bokeh gradually fades (`-> 0.0`) so contact form remains pristine |

---

## 5. Cursor Light Synchronization

- **Desktop Fine Pointer Only (`(hover: hover) and (pointer: fine)`):**
  - `CursorLight.tsx` renders a soft `248px` radial glacier-blue/silver gradient (`rgba(145, 216, 242, 0.085)` -> `transparent`) driven via `gsap.quickTo` (zero React state updates, zero competing `rAF` loops).
  - Shared `pointerRef` feeds `uPointer` in `ParticleUniverse`: particles within normalized screen distance `R ≈ 0.22` around the pointer gain a subtle `+0.26` silver-cyan illumination boost and gentle `~0.08` world-unit organic attraction/parting.
- **Touch / Coarse Pointer & Reduced Motion:** Both `CursorLight` and `uPointer` interaction weight stay `0`.

---

## 6. Performance & Accessibility Budgets

- **Particle Counts:**
  - Desktop (`width >= 768`): `~2,572` points total (`1,350` distant + `1,150` mid-dust + `72` near bokeh) + `~65` constellation segments + `18` thin flow ribbons.
  - Mobile (`width < 768`) / Reduced GPU tier: `~1,026` points total (`560` + `440` + `26`) + `~32` constellation segments + `10` ribbons.
- **Adaptive Quality Guard:** Rolling 60-frame timing check steps DPR down (`1.5 -> 1.15 -> 1.0`) if average frame time exceeds `24ms`.
- **Visibility & Reduced Motion:**
  - `document.hidden === true`: skips rendering and delta accumulation cleanly.
  - `prefers-reduced-motion: reduce`: halts `uTime` drift, disables Lenis smooth scroll, disables `CursorLight`, disables velocity stretch, and renders crisp deterministic static compositions on initial paint & discrete scroll/anchor updates.
  - No WebGL (`--disable-webgl`): `.cosmic-poster` CSS atmospheric horizon renders cleanly with zero runtime errors.
