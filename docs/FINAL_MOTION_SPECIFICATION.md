# FINAL MOTION SPECIFICATION — THE ORBITAL ARCHIVE

**Motion Thesis:** Gravitational restraint—heavy objects glide with long easing tails; interface feedback snaps quickly; one authoritative normalized scroll progress (`0.0 -> 1.0`) drives both the continuous camera path and DOM choreography with seamless forward and reverse responsiveness.

---

## 1. Scroll & Camera Spine (`ScrollMotionController` -> `CosmicBackground`)

- **Scroll Driver:** Lenis smooth scrolling (`lerp: 0.08`, `smoothWheel: true`, `infinite: false`) driven exclusively by `gsap.ticker` (`lagSmoothing(0)`, `autoRaf: false`), synchronized to `ScrollTrigger.scrollerProxy(document.documentElement)`.
- **Single Normalized Progress (`0..1`):**
  - `cameraProgressRef.current` tracks exact vertical scroll ratio (`ScrollTrigger` spanning `main[data-scroll-root]` from `'top top'` to `'bottom bottom'`).
  - Active Stage index (`0..6`) maps deterministically from `[0.00, 0.14, 0.28, 0.48, 0.66, 0.78, 0.89]` so header navigation, right-margin orbital index (`01/07`..`07/07`), and WebGL staging never drift out of sync in forward or reverse scroll.
- **One Authoritative Camera Controller (`CosmicBackground.tsx`):**
  - Holds **7 calibrated poses (`CAMERA_POSES[0..6]`)** interpolated via piecewise `smoothstep` between adjacent stage centers using **6-stage normalized knots** matching UX bands (`0.00`, `0.21`, `0.38`, `0.57`, `0.72`, `0.835`, `1.00`).
  - Position & LookAt converge through frame-rate independent exponential damping (`alpha = 1 - Math.exp(-delta * 3.0)`), keeping forward and reverse scroll identically fluid without overshoot.
  - Pointer parallax offsets camera look/target subtly (`±0.28` world units desktop only; `0` on coarse touch pointers or `reduced-motion`), damped at `1 - Math.exp(-delta * 4.5)`.

---

## 2. Motion Token System (Single Easing Family + Restraint)

| Token | Value | Purpose |
|---|---|---|
| `--ease-orbital` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary UI enter, drawer/panel reveal, nav hairline sweep |
| `--ease-settle` | `cubic-bezier(0.16, 1, 0.3, 1)` | Heavy spatial transition / orbital archive switch |
| `--dur-micro` | `160ms` | Hover ink/border shift, focus ring fade |
| `--dur-ui` | `280ms` | Filter switch, copy confirmation, nav indicator move |
| `--dur-panel` | `460ms` | Project artifact crossfade & architecture brief expand |
| `--dur-enter` | `720ms` | Masked typographic entrance on first view (when enabled) |

- **Compositor-Only Guarantee:** All CSS/GSAP DOM motion mutates exclusively `transform` (`translate3d`, `scaleX`), `opacity`, or `clip-path`. Zero width/height/margin/padding animations during scroll.
- **Visible-by-Default Rule:** Zero elements initialize at permanent `opacity: 0` waiting on scroll triggers that might fail to fire; sections use `gsap.from` with `immediateRender: false` OR subtle `y: 16px` settle only when triggered, remaining readable at full `opacity: 1` if JS/ScrollTrigger initializes mid-page, jumps via `#anchor`, or `prefers-reduced-motion: reduce` is active.

---

## 3. Interaction Choreography

1. **Orbital Project Archive Switch (`Stage 03`):**
   - Selecting any project node (`01 Aura` .. `04 Examify`) along the curved selector rail smoothly translates an active indicator dot along the arc (`transform`, `280ms`), fades outgoing telemetry (`opacity: 0, 140ms`), and brings incoming schematic + metadata (`opacity: 1, y: 10->0, 320ms`). Sibling nodes dim cleanly (`opacity: 0.48 -> 1` on hover/focus) inspired by `gilhuybrecht.com`'s isolation clarity.
2. **Smooth Anchor Navigation (`Navbar` & `OrbitalIndex`):**
   - Clicking `Work`, `Experience`, or a tick on the `01/07` rail calls `lenis.scrollTo(el, { offset: -72, duration: 1.15 })` with exponential-out easing; pressing `Escape` or manual wheel input interrupts smoothly without lock.
3. **WebGL Power & Lifecycle Hygiene:**
   - Pause `requestAnimationFrame` loop automatically when `document.hidden === true`.
   - When `prefers-reduced-motion: reduce` is enabled: disable Lenis inertia (`duration: 0`), disable continuous shader time drift and parallax (`camera` snaps to discrete stage pose smoothly or renders clean static high-contrast frame on load/scroll), and eliminate CSS/GSAP motion delays.
   - Clean up all Three.js geometries, materials, shaders, listeners, Lenis instance, and `gsap.context()` / `ScrollTrigger` instances on unmount.
