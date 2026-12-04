---
name: webgl-planetary-shaders
description: Builds scroll-choreographed Three.js / React Three Fiber space scenes with custom GLSL planetary terminator shaders, radial ring shadows, and procedural fallbacks.
---

# WebGL Planetary & Shader Engineering Rules

## 1. Renderer & Post-Processing
- Configure `<Canvas dpr={[1, 2]} gl={{ antialias: true, powerPreference: 'high-performance' }}>` with `THREE.ACESFilmicToneMapping` (`toneMappingExposure = 1.05`).
- Keep `@react-three/postprocessing` `<Bloom>` restrained (`luminanceThreshold={0.85}`, `intensity={0.32}`, `mipmapBlur`) so planetary rims look photographic rather than neon.
- Respect `prefers-reduced-motion`: freeze automatic planetary spin and spline interpolation when enabled while preserving full scroll-to-section navigation.

## 2. Custom GLSL Shader Implementations
- **Earth Day/Night Terminator (`EarthOrbit.tsx`):**
  - Sample `uDayMap` (`earth_day.jpg`) and `uNightMap` (`earth_night.jpg`).
  - Desaturate `uDayMap` by ~18% in the fragment shader (`mix(dayColor, vec3(dot(dayColor, vec3(0.299, 0.587, 0.114))), 0.18)`) so oceans and clouds match the restrained slate-silver aesthetic.
  - Compute `float sunFactor = smoothstep(-0.18, 0.28, dot(normalize(vWorldNormal), normalize(uSunDir)))`.
  - Blend `nightLights * (1.0 - sunFactor) * 1.35` onto the dark hemisphere and layer a `1.028x` `THREE.BackSide` Fresnel shell (`pow(1.0 - abs(dot(vViewNormal, vec3(0.0, 0.0, 1.0))), 3.6)`) tinted soft silver-slate (`vec3(0.66, 0.74, 0.84) * 0.38`).
- **Saturn Radial Ring & Shadow Shader (`SaturnSystem.tsx`):**
  - Tilt parent group `rotation.z = THREE.MathUtils.degToRad(26.7)`.
  - Use `THREE.RingGeometry(1.38, 2.48, 128)` with custom fragment UVs mapping radial distance `r = (length(vLocalPos.xy) - 1.38) / (2.48 - 1.38)` to `saturn_ring.png`.
  - Compute analytic ray-sphere shadow cast by Saturn onto the ring plane so the back portion of the rings falls naturally into shadow.
- **Procedural Singularity Accretion Shader (`Singularity.tsx`):**
  - 100% procedural fragment shader on a billboarded plane (`THREE.AdditiveBlending`, `depthWrite: false`) rendering a tilted gravitational lensing disc and Einstein halo using polar FBM noise in diffused silver-white (`#E2E8F0`) and slate (`#475569`) around an obsidian event horizon (`#050608`).

## 3. Texture Resilience Rule
- Always load `public/textures/*.jpg|png` through a safe loader hook that verifies image dimensions (`> 16px`). If any texture is missing or corrupt, seamlessly fall back to a procedural GLSL simplex-noise surface shader so WebGL never throws runtime errors.
