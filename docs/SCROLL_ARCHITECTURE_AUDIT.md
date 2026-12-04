# Scroll Architecture Audit — The Orbital Archive

**Status:** Phase 0/2 Audit & Synchronization Plan  
**Audited Modules:**
- `src/context/OrbitalStageContext.tsx`
- `src/components/ScrollMotionController.tsx`
- `src/components/CosmicBackground.tsx`
- `src/components/CursorLight.tsx`
- `src/index.css` & `src/styles/tokens.css`

---

## 1. Observed Findings (Phase 0 Audit)

1. **Duplicate Scroll Listener While Lenis Is Active (`ScrollMotionController.tsx`):**
   - `ScrollMotionController` currently registers BOTH `lenis.on('scroll', ...)` AND an unconditional `window.addEventListener('scroll', onNativeScroll)` in the same `useEffect`.
   - Because `Lenis` (`node_modules/lenis/dist/lenis.mjs` line 486) already attaches its own `onNativeScroll` listener and emits `'scroll'` on native scroll changes as well as smoothed wheel frames, attaching a second `window.scroll` listener fires `syncFromScroll()` redundantly during smooth scroll.
   - **Fix:** Attach `window.addEventListener('scroll', onNativeScroll)` **only** in the `reducedMotion` branch (when `Lenis` is inactive), and let `lenis.on('scroll', ...)` be the single authoritative scroll event emitter when smooth scroll is active.

2. **Competing `requestAnimationFrame` Loops (`CosmicBackground.tsx` & `CursorLight.tsx` vs `gsap.ticker`):**
   - Currently, `ScrollMotionController` registers on `gsap.ticker`, `CosmicBackground` starts its own `requestAnimationFrame(animate)` loop, and `CursorLight` runs a third `requestAnimationFrame(updateFrame)` loop while pointer is moving.
   - **Fix:** Consolidate into **one authoritative frame loop** driven by `gsap.ticker` (`gsap.ticker.lagSmoothing(0)`):
     - `ScrollMotionController` ticks `lenis.raf(time * 1000)` (when `!reducedMotion`), updates normalized `scrollVelocityRef`, and invokes the single registered WebGL render tick callback (`frameSubscriberRef`) cleanly in the same frame.
     - `CursorLight` uses `gsap.quickTo` on `x`, `y`, and `opacity` (executed inside GSAP's existing single ticker) with zero separate `requestAnimationFrame` loop.

3. **Missing Smoothed Scroll Velocity Uniform (`uScrollVelocity`):**
   - `OrbitalStageContext` exposes `cameraProgressRef` and `scrollProgressRef`, but does not yet expose `scrollVelocityRef` or `pointerRef`.
   - **Fix:** Add `scrollVelocityRef` (signed clamped smooth velocity) and `pointerRef` (non-state shared pointer coordinates for synchronized cursor illumination across `CursorLight` and `ParticleUniverse`) to `OrbitalStageContext`.

4. **CSS Cascade Pollution from `shadcn` Registry Add (`src/index.css` & `package.json`):**
   - Uncommitted working-tree additions from `@react-bits/Particles-TS-TW` injected `@fontsource-variable/noto-sans`, `@fontsource-variable/playfair-display`, `:root { --background: oklch(1 0 0); ... }`, `.dark { --background: oklch(0.147 0.004 49.3); ... }`, and `body { @apply bg-background text-foreground; }` into `src/index.css`.
   - This overrides `--bg-void: #05070B` with warm taupe (`oklch(0.147 0.004 49.3)`) and injects unused font bundles.
   - **Fix:** Clean `src/index.css` to use the canonical Orbital Archive palette (`#05070B` void, `#07111E` abyss, `#F1F5F8` primary ink) and self-hosted `Zodiak`, `Switzer`, and `IBM Plex Mono` fonts exclusively.

5. **Unused Standalone Canvas Risk (`src/components/Particles.tsx`):**
   - `src/components/Particles.tsx` (957 lines, unimported standalone WebGL2 `<canvas>`) was added prior to this session.
   - **Resolution:** After extracting its deterministic PRNG, spatial-hash constellation connectivity, and soft SDF glow techniques into `src/components/ParticleUniverse.tsx` (inside the existing persistent Three.js `CosmicBackground` scene), remove the dead standalone `src/components/Particles.tsx` and unused `src/lib/utils.ts` so zero duplicate canvas implementations remain in the bundle/repo.

---

## 2. Authoritative Single-Clock Data Flow

```text
User Wheel / Trackpad / Keyboard / Anchor Click
  └─▶ Lenis (autoRaf: false, lerp: 0.095, wheelMultiplier: 1.0, respectReducedMotion: true)
        │  ▲
        │  └─ driven by single gsap.ticker callback (time * 1000)
        ▼
  lenis.on('scroll')
    ├─▶ ScrollTrigger.update()
    └─▶ syncFromScroll(instance.scroll, instance.velocity)
          ├─▶ scrollProgressRef.current (0..1 doc ratio)
          ├─▶ cameraProgressRef.current (0..1 stage-calibrated spline ratio)
          ├─▶ scrollVelocityRef.current (normalized velocity)
          ├─▶ DOM progress bar scaleX + activeStage / scrolled state (on boundary change only)
          ▼
  Same gsap.ticker frame:
    ├─▶ Shared CursorLight quickTo + pointerRef damping
    └─▶ CosmicBackground.renderFrame(dt, elapsed)
          ├─▶ Camera CatmullRomCurve3 spline interpolation
          └─▶ ParticleUniverse.update(uTime, uScrollProgress, uScrollVelocity, uPointer, uProjectFocus)
                └─▶ Single WebGLRenderer.render(scene, camera)
```

---

## 3. Verification Criteria for Scroll Synchronization

- **One Lenis Instance:** Created solely in `ScrollMotionController` when `!reducedMotion`, destroyed cleanly on unmount / React Strict Mode double-invoke.
- **One Ticker / RAF Owner:** Zero custom `requestAnimationFrame` loops in `CosmicBackground.tsx` or `CursorLight.tsx`.
- **Reverse Scroll Parity:** Scrolling `0 -> maxScroll -> 0` yields identical deterministic particle & camera coordinates at matching scrollY positions.
- **Layout Refresh Safety:** `ResizeObserver` on `<main>`, `window` resize, and `document.fonts.ready` all recompute `measureBoundaries()` and call `ScrollTrigger.refresh()` cleanly with teardown cancellation guards.
- **Reduced Motion Fallback:** When `prefers-reduced-motion: reduce` (OS or in-page toggle), Lenis destroys immediately, native scroll listener activates, `uTime` & `CursorLight` freeze/hide, and WebGL renders on-demand only when progress/project/viewport changes.

---

## 4. Final Runtime Diagnosis & Root-Cause Resolution (Post-Continuation Audit)

1. **GSAP Ticker `deltaTime` Unit Correction (`ScrollMotionController.tsx`):**
   - Verified directly in `node_modules/gsap/gsap-core.js` (`_delta = time - _self.time * 1000`): GSAP passes `deltaTime` in **milliseconds**, while `time` is in **seconds**.
   - Dividing `deltaTime * 0.001` restored true frame-rate independent seconds (`dt`), fixing camera exponential smoothing (`1 - Math.exp(-dt * 9.0)`), velocity settle curves, and steady `elapsed` shader propagation.
2. **Lenis Responsiveness & Manual Toggle Alignment (`ScrollMotionController.tsx`, `src/index.css`):**
   - Switched Lenis to `lerp: 0.095` (with `respectReducedMotion: false` inside the gated `if (!reducedMotion)` branch so the explicit footer motion toggle works cleanly across OS preferences).
   - Scoped reduced-motion CSS overrides to `html[data-motion='reduce']` alongside `html:not([data-motion='full'])`.
3. **Editorial Reveal & Project Switch Transitions (`ScrollMotionController.tsx`, `HeroSection.tsx`, `ProjectsSection.tsx`, section groups):**
   - Fixed `[data-reveal]` to animate both `opacity` and `y` (`ScrollTrigger` + immediate in-view check), added `[data-hero-enter]` stagger synchronized with `OrbitalPreloader` completion, `[data-reveal-group]` / `[data-reveal-item]` staggers across sections, and `activeProjectId` GSAP transition.
4. **Real Readiness Initialization (`OrbitalStageContext.tsx`, `OrbitalPreloader.tsx`):**
   - Synchronized real milestones (`shellMounted`, `fontsReady`, `sceneReady`, `scrollSynced`) with scroll locking while `!appReady` (`reducedMotion` skips preloader cleanly, `sessionStorage` bypasses dwell on cached returns, and `2200ms` hard safety ceiling prevents any hang).
