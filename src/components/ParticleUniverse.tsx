import * as THREE from 'three';

export interface ParticleUniverseUpdateParams {
  time: number;
  scrollProgress: number;
  scrollVelocity: number;
  scrollTravel: number;
  pointerNdcX: number;
  pointerNdcY: number;
  pointerActive: number;
  aspect: number;
  pixelRatio: number;
  isNarrow: boolean;
  reducedMotion: boolean;
  projectBiasX: number;
  projectBiasY: number;
  projectAccent: THREE.Color;
  qualityScale: number;
}

export interface ParticleUniverseController {
  group: THREE.Group;
  update: (params: ParticleUniverseUpdateParams) => void;
  dispose: () => void;
}

// Palette anchors aligned with docs/PARTICLE_UNIVERSE_ART_DIRECTION.md
const COLOR_SILVER = new THREE.Color(0xcbd5df);
const COLOR_GLACIER = new THREE.Color(0x91d8f2);
const COLOR_DEEP_SLATE = new THREE.Color(0x7c9eb8);
const COLOR_CHAMPAGNE = new THREE.Color(0xc6a77b);

/** Deterministic Mulberry32 PRNG for reproducible positions across reloads & scroll reversals. */
function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GLSL_STAGE_HELPERS = `
  // Smooth C1-continuous bell weight centered on stage idx (0..6)
  float stageWeight(float stageVal, float center, float radius) {
    float d = clamp(abs(stageVal - center) / radius, 0.0, 1.0);
    float t = 1.0 - d;
    return t * t * (3.0 - 2.0 * t);
  }

  // Subtle screen-space pointer proximity illumination without harsh halos
  float pointerProximity(vec4 clipPos, vec4 pointerData) {
    if (pointerData.z <= 0.001 || clipPos.w <= 0.01) return 0.0;
    vec2 ndc = clipPos.xy / clipPos.w;
    vec2 diff = ndc - pointerData.xy;
    diff.x *= pointerData.w;
    float d2 = dot(diff, diff);
    return exp(-d2 / 0.09) * pointerData.z;
  }
`;

// ---------------------------------------------------------------------------
// LAYER 1: DISTANT STARFIELD
// Tiny pinpoints, subtle luminance, wide spatial volume, minimal calm twinkle
// ---------------------------------------------------------------------------
const starLayerVertexShader = `
  attribute vec4 aSeed;   // x: phase, y: size, z: twinkleSpeed, w: luminance
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollVelocity;
  uniform float uStage;
  uniform float uPixelRatio;
  uniform vec4 uPointer;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  ${GLSL_STAGE_HELPERS}

  void main() {
    float wSkills = stageWeight(uStage, 4.0, 1.25);
    float wRecog = stageWeight(uStage, 5.0, 1.15);
    float wContact = stageWeight(uStage, 6.0, 1.1);

    // Gentle expansion during Stage 05 Skills
    float spread = 1.0 + wSkills * 0.24;
    vec3 pos = position * vec3(spread, spread, 1.0 + wSkills * 0.14);

    // Subtle spatial parallax with scroll & pointer + gentle continuous ambient stream
    float flowAngle = uScrollProgress * 0.72 + uTime * 0.024 * mix(1.0, 0.55, wRecog);
    float c = cos(flowAngle);
    float s = sin(flowAngle);
    pos.xz = mat2(c, -s, s, c) * pos.xz;
    pos.y += (uScrollProgress - 0.5) * -4.2 - wContact * 0.85 + sin(uTime * 0.22 + aSeed.x * 6.2831) * 0.18;
    pos.xy += uPointer.xy * uPointer.z * vec2(-0.42, -0.28);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;

    float depthScale = 24.0 / max(4.0, -mvPos.z);
    gl_PointSize = clamp(aSeed.y * uPixelRatio * depthScale, 1.35, 4.4);

    float slowTwinkle = 0.70 + 0.30 * sin(uTime * (0.65 + aSeed.z * 0.85) + aSeed.x * 6.2831);
    float calmDim = mix(1.0, 0.88, wRecog);
    float velLift = 1.0 + min(abs(uScrollVelocity), 1.0) * 0.24;

    vPointerGlow = pointerProximity(clipPos, uPointer);
    vColor = aColor;
    vAlpha = aSeed.w * slowTwinkle * calmDim * velLift;

    gl_Position = clipPos;
  }
`;

const starLayerFragmentShader = `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Under THREE.AdditiveBlending, RGB is multiplied by alpha once by hardware (do NOT premultiply RGB by alpha)
    float core = exp(-d * d * 16.0) * smoothstep(0.5, 0.08, d);
    vec3 col = mix(vColor, vec3(0.5686, 0.8471, 0.9490), vPointerGlow * 0.42);
    float alpha = clamp(core * vAlpha * (1.0 + vPointerGlow * 0.45) * uOpacity, 0.0, 0.85);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

// ---------------------------------------------------------------------------
// LAYER 2: MID-DEPTH COSMIC DUST (CONTINUOUS 7-CHAPTER FLOW FIELD)
// Organic spiral & curved currents, velocity stretching, active project focus
// ---------------------------------------------------------------------------
const dustLayerVertexShader = `
  attribute vec4 aOrbit;   // x: baseAngle, y: radialBand, z: verticalBand, w: speedFactor
  attribute vec4 aSeed;    // x: phase, y: size, z: streamGroup, w: baseOpacity
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollVelocity;
  uniform float uScrollTravel;
  uniform float uStage;
  uniform float uPixelRatio;
  uniform vec4 uPointer;
  uniform vec3 uProjectFocus;   // x: biasX, y: biasY, z: focusStrength
  uniform vec3 uProjectAccent;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;
  varying float vStreak;
  varying vec2 vDir;

  ${GLSL_STAGE_HELPERS}

  void main() {
    float wOrigin   = stageWeight(uStage, 0.0, 1.0);
    float wThesis   = stageWeight(uStage, 1.0, 1.05);
    float wArchive  = stageWeight(uStage, 2.0, 1.1);
    float wGravity  = stageWeight(uStage, 3.0, 1.05);
    float wSkills   = stageWeight(uStage, 4.0, 1.1);
    float wRecog    = stageWeight(uStage, 5.0, 1.05);
    float wHorizon  = stageWeight(uStage, 6.0, 1.0);

    float phase = aSeed.x * 6.2831853;
    float spd = aOrbit.w;
    float timeScale = mix(1.0, 0.58, wRecog);
    float t = uTime * timeScale;

    // Continuous bidirectional Z corridor travel + gentle constant spaceflight drift
    float zSpan = 22.0;
    float zMin = -17.5;
    float rawZ = position.z + uScrollTravel * (2.6 + spd * 0.85) + t * (0.28 + spd * 0.16);
    float wrappedZ = mod(rawZ - zMin, zSpan) + zMin;
    float corridorFade = smoothstep(zMin, zMin + 3.2, wrappedZ) * (1.0 - smoothstep(zMin + zSpan - 3.0, zMin + zSpan, wrappedZ));

    // Perceptible fluid ambient orbital wave even while visitor is stationary
    vec3 basePos = vec3(
      position.x + sin(t * 0.42 + phase + position.y * 0.28) * 0.82,
      position.y + cos(t * 0.34 + phase * 1.17 + position.x * 0.24) * 0.68,
      wrappedZ
    );

    // Chapter 01 — Origin / Orbital Portal Ring around right-hand crescent sphere
    vec3 heroCenter = vec3(5.0, -0.35, -6.2);
    float heroAngle = aOrbit.x + t * 0.22 * spd;
    float heroRad = 3.6 + aOrbit.y * 3.4;
    vec3 heroHaloPos = heroCenter + vec3(
      cos(heroAngle) * heroRad,
      sin(heroAngle) * heroRad * 0.58 + aOrbit.z * 0.55,
      sin(heroAngle + 0.65) * heroRad * 0.48
    );
    float heroMask = smoothstep(0.28, 0.78, aSeed.z);
    vec3 p0 = mix(basePos, heroHaloPos, wOrigin * heroMask * 0.84);

    // Chapter 02 — About / Thesis: structured diagonal Neural Helix formation
    float helixSpan = (aOrbit.y - 0.5) * 14.0;
    float strandSign = aSeed.z >= 0.5 ? 1.0 : -1.0;
    float helixAngle = helixSpan * 0.95 + t * 0.48 + uScrollTravel * 0.55;
    float helixRad = 1.65 + (aOrbit.z + 1.0) * 0.45;
    vec3 helixPos = vec3(
      1.8 + helixSpan * 0.52 + cos(helixAngle) * helixRad * strandSign,
      0.85 + helixSpan * 0.34 + sin(helixAngle) * helixRad * strandSign * 0.68,
      -5.4 + sin(helixAngle * 0.7) * helixRad * 0.85
    );
    vec3 pos = mix(p0, helixPos, wThesis * smoothstep(0.22, 0.75, aOrbit.w) * 0.74);

    // Chapter 03 — Projects / Orbital Wave Ribbon + active project emphasis
    float arcAngle = aOrbit.x + uScrollTravel * 0.72 + t * 0.24 * spd;
    float arcRadius = 3.8 + aOrbit.y * 4.8;
    vec3 archiveTarget = vec3(
      1.4 + cos(arcAngle) * arcRadius,
      0.2 + sin(arcAngle * 1.45 + phase * 0.3) * 1.9 + aOrbit.z * 0.9,
      -4.2 + sin(arcAngle) * arcRadius * 0.68
    );
    vec3 focalPoint = vec3(2.1 + uProjectFocus.x * 2.4, 0.25 + uProjectFocus.y * 1.6, -3.2);
    vec3 toFocal = focalPoint - archiveTarget;
    float focalDist = length(toFocal);
    float focalInfluence = exp(-(focalDist * focalDist) / 14.0) * uProjectFocus.z;
    archiveTarget += toFocal * (focalInfluence * 0.36);
    pos = mix(pos, archiveTarget, wArchive * 0.78);

    // Chapter 04 — Experience / Gravitational Vortex spiral around right singularity
    vec3 bhCenter = vec3(6.6, 0.35, -8.0);
    float bhRad = 2.2 + aOrbit.y * 5.2;
    float keplerSpin = aOrbit.x + (2.1 / max(bhRad, 1.4)) * (t * 0.92 + uScrollTravel * 0.58);
    vec3 bhPos = bhCenter + vec3(
      cos(keplerSpin) * bhRad,
      aOrbit.z * 0.44 + sin(keplerSpin) * bhRad * 0.26,
      sin(keplerSpin) * bhRad * 0.75
    );
    float bhGroup = smoothstep(0.14, 0.72, aSeed.z);
    pos = mix(pos, bhPos, wGravity * bhGroup * 0.86);

    // Chapter 05 — Skills / Constellation: field expands & depth opens smoothly
    vec3 skillPos = pos * vec3(1.0 + wSkills * 0.44, 1.0 + wSkills * 0.34, 1.0);
    skillPos.z -= wSkills * 2.5;
    pos = mix(pos, skillPos, wSkills);

    // Chapter 06 — Recognition / Zenith radiant calm: gentle upward crystalline suspension
    vec2 recogDir = length(pos.xy) > 0.001 ? normalize(pos.xy) : vec2(0.0, 1.0);
    pos.xy += recogDir * (wRecog * 0.65);
    pos.y += sin(t * 0.28 + phase) * wRecog * 0.32 + wRecog * 0.38;

    // Chapter 07 — Contact / Wave Horizon along lower planetary dawn arc
    float hx = position.x * 1.22;
    vec3 horizonPos = vec3(
      hx,
      -4.6 + 0.022 * hx * hx + sin(hx * 0.35 + t * 0.42 + phase * 0.5) * 0.22 + aOrbit.z * 0.42,
      -4.8 + aOrbit.y * 1.35
    );
    pos = mix(pos, horizonPos, wHorizon * 0.88);

    // Responsive organic pointer attraction/sway in world space
    vec4 mvPre = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPre = projectionMatrix * mvPre;
    float ptrProx = pointerProximity(clipPre, uPointer);
    if (ptrProx > 0.002 && clipPre.w > 0.1) {
      vec2 ndc = clipPre.xy / clipPre.w;
      vec2 toPtr = uPointer.xy - ndc;
      pos.xy += toPtr * ptrProx * 0.65;
      pos.z += ptrProx * 0.35;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;

    // Velocity-driven micro elongation along flow vector
    float velMag = min(abs(uScrollVelocity), 1.0);
    vStreak = velMag * (0.65 + 0.75 * spd) * (1.0 - wRecog * 0.35);
    vec2 travelVec = vec2(
      0.28 * cos(arcAngle) * wArchive + 0.22 * wThesis,
      uScrollVelocity >= 0.0 ? -1.0 : 1.0
    );
    vDir = length(travelVec) > 0.001 ? normalize(travelVec) : vec2(0.0, 1.0);

    float depthScale = 22.0 / max(1.8, -mvPos.z);
    float focalSizeBoost = 1.0 + focalInfluence * wArchive * 0.35;
    float stretchSize = 1.0 + vStreak * 0.65;
    gl_PointSize = clamp(aSeed.y * uPixelRatio * depthScale * focalSizeBoost * stretchSize, 2.3, 10.5);

    // Screen-space readability protection so dust cradles editorial typography smoothly
    float leftQuiet = 1.0;
    if (clipPos.w > 0.1) {
      float ndcX = clipPos.x / clipPos.w;
      float ndcY = clipPos.y / clipPos.w;
      float heroLeftMask = smoothstep(-0.95, 0.30, ndcX);
      float expLeftMask = smoothstep(-0.95, 0.20, ndcX);
      float horizonLowerMask = smoothstep(0.18, -0.45, ndcY);
      leftQuiet = mix(1.0, 0.60 + 0.40 * heroLeftMask, wOrigin * 0.72);
      leftQuiet = mix(leftQuiet, 0.56 + 0.44 * expLeftMask, wGravity * 0.72);
      leftQuiet = mix(leftQuiet, 0.34 + 0.66 * horizonLowerMask, wHorizon * 0.82);
    }

    float calmAlpha = mix(1.0, 0.92, wRecog) * (1.0 + velMag * 0.28);
    vPointerGlow = ptrProx;
    vColor = mix(aColor, uProjectAccent, wArchive * focalInfluence * 0.56);
    vAlpha = aSeed.w * corridorFade * leftQuiet * calmAlpha;

    gl_Position = clipPos;
  }
`;

const dustLayerFragmentShader = `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;
  varying float vStreak;
  varying vec2 vDir;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);

    // Subtle velocity stretch along flow direction when scrolling fast
    vec2 perp = vec2(-vDir.y, vDir.x);
    vec2 local = vec2(dot(uv, vDir), dot(uv, perp));
    local.x /= (1.0 + vStreak * 1.15);

    float d = length(local);
    if (d > 0.5) discard;

    float softDisk = 1.0 - smoothstep(0.06, 0.50, d);
    float core = exp(-d * d * 9.5) * 0.65 + softDisk * 0.35;

    vec3 col = mix(vColor, vec3(0.5686, 0.8471, 0.9490), vPointerGlow * 0.45);
    float alpha = clamp(core * vAlpha * (1.0 + vPointerGlow * 0.42) * uOpacity, 0.0, 0.76);
    if (alpha < 0.003) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

// ---------------------------------------------------------------------------
// LAYER 3: NEAR-FIELD SOFT BOKEH PARTICLES
// Peripheral perspective depth, restrained bokeh, disappears in Stage 07 Contact
// ---------------------------------------------------------------------------
const nearBokehVertexShader = `
  attribute vec4 aSeed;   // x: phase, y: size, z: speed, w: baseAlpha
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollTravel;
  uniform float uScrollVelocity;
  uniform float uStage;
  uniform float uPixelRatio;
  uniform vec4 uPointer;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  ${GLSL_STAGE_HELPERS}

  void main() {
    float phase = aSeed.x * 6.2831853;
    float wContact = smoothstep(4.85, 5.85, uStage);
    float wRecog = stageWeight(uStage, 5.0, 1.1);

    // Strongest depth parallax along corridor without obscuring text center
    float zSpan = 15.0;
    float zMin = -7.5;
    float rawZ = position.z + uScrollTravel * (4.1 + aSeed.z * 1.15) + uTime * (0.28 + aSeed.z * 0.16);
    float wrappedZ = mod(rawZ - zMin, zSpan) + zMin;
    float edgeFade = smoothstep(zMin, zMin + 3.0, wrappedZ) * (1.0 - smoothstep(zMin + zSpan - 3.0, zMin + zSpan, wrappedZ));

    vec3 pos = vec3(
      position.x + sin(uTime * 0.32 + phase) * 0.95 - uPointer.x * uPointer.z * 0.85,
      position.y + cos(uTime * 0.26 + phase * 1.3) * 0.72 - uPointer.y * uPointer.z * 0.62,
      wrappedZ
    );

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPos;

    float centerGuard = 1.0;
    if (clipPos.w > 0.1) {
      vec2 ndc = clipPos.xy / clipPos.w;
      centerGuard = smoothstep(0.18, 0.72, length(ndc * vec2(1.0, 1.15)));
    }

    float depthScale = 24.0 / max(2.0, -mvPos.z);
    gl_PointSize = clamp(aSeed.y * uPixelRatio * depthScale, 10.0, 30.0);

    vPointerGlow = pointerProximity(clipPos, uPointer);
    vColor = aColor;
    vAlpha = aSeed.w * edgeFade * (0.34 + 0.66 * centerGuard) * (1.0 - wContact) * mix(1.0, 0.78, wRecog) * (1.0 + min(abs(uScrollVelocity), 1.0) * 0.22);

    gl_Position = clipPos;
  }
`;

const nearBokehFragmentShader = `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vPointerGlow;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Soft defocused bokeh glow (smooth atmospheric halo, no harsh rim)
    float falloff = pow(1.0 - smoothstep(0.0, 0.5, d), 1.85);
    vec3 col = mix(vColor, vec3(0.5686, 0.8471, 0.9490), vPointerGlow * 0.42);
    float alpha = clamp(falloff * vAlpha * (1.0 + vPointerGlow * 0.4) * uOpacity, 0.0, 0.26);
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

// ---------------------------------------------------------------------------
// LAYER 4: RARE CONSTELLATION CONNECTIONS (STAGE 03 / STAGE 05)
// ---------------------------------------------------------------------------
const constellationVertexShader = `
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uStage;
  uniform float uScrollProgress;
  uniform vec4 uPointer;

  varying vec3 vColor;
  varying float vAlpha;

  ${GLSL_STAGE_HELPERS}

  void main() {
    float wArchive = stageWeight(uStage, 2.0, 0.95);
    float wSkills  = stageWeight(uStage, 4.0, 1.05);

    float spread = 1.0 + wSkills * 0.28;
    vec3 pos = position * vec3(spread, spread, 1.0 + wSkills * 0.14);

    float flowAngle = uScrollProgress * 0.55 + uTime * 0.022;
    float c = cos(flowAngle);
    float s = sin(flowAngle);
    pos.xz = mat2(c, -s, s, c) * pos.xz;
    pos.y += (uScrollProgress - 0.5) * -3.4 + sin(uTime * 0.24 + aPhase * 6.2831) * 0.22;
    pos.xy += uPointer.xy * uPointer.z * vec2(-0.36, -0.24);

    vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    float ptrLift = pointerProximity(clipPos, uPointer);
    float breathe = 0.68 + 0.32 * sin(uTime * 0.8 + aPhase * 6.2831);

    vColor = aColor;
    vAlpha = (wSkills * 0.25 + wArchive * 0.06) * breathe * (1.0 + ptrLift * 0.65);

    gl_Position = clipPos;
  }
`;

const lineFadeFragmentShader = `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float alpha = clamp(vAlpha * uOpacity, 0.0, 0.32);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

// ---------------------------------------------------------------------------
// LAYER 5: FLOWING COSMIC FILAMENTS (INSPIRED BY REACT BITS THREADS & FLOATING LINES)
// ---------------------------------------------------------------------------
const flowThreadVertexShader = `
  attribute float aAlong;   // 0..1 along ribbon
  attribute float aThread;  // 0..1 thread index
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uScrollTravel;
  uniform float uScrollVelocity;
  uniform float uStage;
  uniform vec4 uPointer;
  uniform vec3 uProjectAccent;

  varying vec3 vColor;
  varying float vAlpha;

  ${GLSL_STAGE_HELPERS}

  void main() {
    float wThesis  = stageWeight(uStage, 1.0, 1.05);
    float wArchive = stageWeight(uStage, 2.0, 1.10);
    float wGravity = stageWeight(uStage, 3.0, 0.95);
    float wHorizon = stageWeight(uStage, 6.0, 0.95);

    float phase = aThread * 6.2831853 + uScrollTravel * 0.68 + uTime * 0.46;
    float velBoost = 1.0 + min(abs(uScrollVelocity), 1.0) * 0.45;

    vec3 pos = position;
    pos.y += sin(aAlong * 5.2 + phase) * (0.72 + wThesis * 0.85) + wThesis * 0.95;
    pos.z += cos(aAlong * 4.4 - phase * 0.8) * 0.95;

    float arcCurve = sin(aAlong * 3.1415926) * (0.95 * wArchive + 0.35 * wHorizon);
    pos.y += arcCurve - wHorizon * 4.35;
    pos.x += cos(aAlong * 3.1415926 + aThread * 2.0) * 0.65 * wGravity;

    vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    float ptrPart = pointerProximity(clipPos, uPointer);
    if (ptrPart > 0.002 && clipPos.w > 0.1) {
      vec2 ndc = clipPos.xy / clipPos.w;
      vec2 away = ndc - uPointer.xy;
      pos.xy += away * ptrPart * 0.85;
      clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }

    float taper = sin(aAlong * 3.14159265);
    taper = taper * taper;

    float stageVis = clamp(wThesis * 0.92 + wArchive * 1.0 + wGravity * 0.55 + wHorizon * 0.58 + 0.14, 0.0, 1.0);
    vColor = mix(aColor, uProjectAccent, wArchive * 0.42);
    vAlpha = taper * stageVis * 0.22 * velBoost * (1.0 + ptrPart * 0.45);

    gl_Position = clipPos;
  }
`;

export function createParticleUniverse(isNarrow: boolean, pixelRatio: number): ParticleUniverseController {
  const rng = createSeededRng(20261203);
  const group = new THREE.Group();

  const pickColor = (silverWeight: number, glacierWeight: number): THREE.Color => {
    const r = rng();
    if (r < silverWeight) return COLOR_SILVER;
    if (r < silverWeight + glacierWeight) return COLOR_GLACIER;
    if (r < silverWeight + glacierWeight + 0.08) return COLOR_DEEP_SLATE;
    return COLOR_CHAMPAGNE;
  };

  // -------------------------------------------------------------------------
  // 1. Distant Starfield BufferGeometry
  // -------------------------------------------------------------------------
  const starCount = isNarrow ? 620 : 1500;
  const starPositions = new Float32Array(starCount * 3);
  const starSeeds = new Float32Array(starCount * 4);
  const starColors = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i += 1) {
    const radius = 14 + rng() * 38;
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);

    starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.15;
    starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
    starPositions[i * 3 + 2] = -12 + radius * Math.cos(phi) * 0.72;

    starSeeds[i * 4] = rng();
    starSeeds[i * 4 + 1] = rng() > 0.88 ? 1.85 + rng() * 0.95 : 1.0 + rng() * 0.95;
    starSeeds[i * 4 + 2] = rng();
    starSeeds[i * 4 + 3] = 0.34 + rng() * 0.38;

    const c = pickColor(0.76, 0.18);
    starColors[i * 3] = c.r;
    starColors[i * 3 + 1] = c.g;
    starColors[i * 3 + 2] = c.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('aSeed', new THREE.BufferAttribute(starSeeds, 4));
  starGeo.setAttribute('aColor', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScrollProgress: { value: 0 },
      uScrollVelocity: { value: 0 },
      uStage: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uPointer: { value: new THREE.Vector4(0, 0, 0, 1.6) },
      uOpacity: { value: 0.78 },
    },
    vertexShader: starLayerVertexShader,
    fragmentShader: starLayerFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const starPoints = new THREE.Points(starGeo, starMat);
  starPoints.frustumCulled = false;
  group.add(starPoints);

  // -------------------------------------------------------------------------
  // 2. Mid-Depth Cosmic Dust Flow BufferGeometry
  // -------------------------------------------------------------------------
  const dustCount = isNarrow ? 520 : 1400;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustOrbits = new Float32Array(dustCount * 4);
  const dustSeeds = new Float32Array(dustCount * 4);
  const dustColors = new Float32Array(dustCount * 3);

  for (let i = 0; i < dustCount; i += 1) {
    const streamT = (i / dustCount) * Math.PI * 8;
    const radialSpread = 1.4 + Math.pow(rng(), 0.72) * 11.0;
    const x = Math.cos(streamT) * radialSpread * 0.72 + (rng() - 0.5) * 11.0;
    const y = (rng() - 0.5) * 10.5 + Math.sin(streamT * 0.5) * 1.4;
    const z = -17.5 + rng() * 22.0;

    dustPositions[i * 3] = x;
    dustPositions[i * 3 + 1] = y;
    dustPositions[i * 3 + 2] = z;

    dustOrbits[i * 4] = rng() * Math.PI * 2;
    dustOrbits[i * 4 + 1] = rng();
    dustOrbits[i * 4 + 2] = (rng() - 0.5) * 2.0;
    dustOrbits[i * 4 + 3] = 0.45 + rng() * 0.95;

    dustSeeds[i * 4] = rng();
    dustSeeds[i * 4 + 1] = 2.15 + Math.pow(rng(), 1.35) * 2.95;
    dustSeeds[i * 4 + 2] = rng();
    dustSeeds[i * 4 + 3] = 0.42 + rng() * 0.36;

    const c = pickColor(0.55, 0.36);
    dustColors[i * 3] = c.r;
    dustColors[i * 3 + 1] = c.g;
    dustColors[i * 3 + 2] = c.b;
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('aOrbit', new THREE.BufferAttribute(dustOrbits, 4));
  dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeeds, 4));
  dustGeo.setAttribute('aColor', new THREE.BufferAttribute(dustColors, 3));

  const dustMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScrollProgress: { value: 0 },
      uScrollVelocity: { value: 0 },
      uScrollTravel: { value: 0 },
      uStage: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uPointer: { value: new THREE.Vector4(0, 0, 0, 1.6) },
      uProjectFocus: { value: new THREE.Vector3(0, 0, 0) },
      uProjectAccent: { value: new THREE.Color(0x91d8f2) },
      uOpacity: { value: 0.68 },
    },
    vertexShader: dustLayerVertexShader,
    fragmentShader: dustLayerFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.frustumCulled = false;
  group.add(dustPoints);

  // -------------------------------------------------------------------------
  // 3. Near-Field Soft Bokeh Dust BufferGeometry
  // -------------------------------------------------------------------------
  const nearCount = isNarrow ? 32 : 85;
  const nearPositions = new Float32Array(nearCount * 3);
  const nearSeeds = new Float32Array(nearCount * 4);
  const nearColors = new Float32Array(nearCount * 3);

  for (let i = 0; i < nearCount; i += 1) {
    const angle = rng() * Math.PI * 2;
    const radial = 2.4 + rng() * 6.8;
    nearPositions[i * 3] = Math.cos(angle) * radial * 1.15;
    nearPositions[i * 3 + 1] = Math.sin(angle) * radial * 0.72;
    nearPositions[i * 3 + 2] = -7.5 + rng() * 15.0;

    nearSeeds[i * 4] = rng();
    nearSeeds[i * 4 + 1] = 8.5 + rng() * 11.5;
    nearSeeds[i * 4 + 2] = 0.4 + rng() * 0.8;
    nearSeeds[i * 4 + 3] = 0.055 + rng() * 0.065;

    const c = rng() > 0.4 ? COLOR_GLACIER : COLOR_SILVER;
    nearColors[i * 3] = c.r;
    nearColors[i * 3 + 1] = c.g;
    nearColors[i * 3 + 2] = c.b;
  }

  const nearGeo = new THREE.BufferGeometry();
  nearGeo.setAttribute('position', new THREE.BufferAttribute(nearPositions, 3));
  nearGeo.setAttribute('aSeed', new THREE.BufferAttribute(nearSeeds, 4));
  nearGeo.setAttribute('aColor', new THREE.BufferAttribute(nearColors, 3));

  const nearMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScrollTravel: { value: 0 },
      uScrollVelocity: { value: 0 },
      uStage: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uPointer: { value: new THREE.Vector4(0, 0, 0, 1.6) },
      uOpacity: { value: 1.0 },
    },
    vertexShader: nearBokehVertexShader,
    fragmentShader: nearBokehFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const nearPoints = new THREE.Points(nearGeo, nearMat);
  nearPoints.frustumCulled = false;
  group.add(nearPoints);

  // -------------------------------------------------------------------------
  // 4. Sparse Constellation Filaments (Deterministic Precomputed Segments)
  // -------------------------------------------------------------------------
  const anchorCount = isNarrow ? 28 : 48;
  const maxConstellationLinks = isNarrow ? 16 : 28;
  const anchors: THREE.Vector3[] = [];
  for (let i = 0; i < anchorCount; i += 1) {
    const theta = (i / anchorCount) * Math.PI * 2 + (rng() - 0.5) * 0.35;
    const rad = 4.6 + rng() * 6.8;
    anchors.push(
      new THREE.Vector3(
        Math.cos(theta) * rad * 1.15,
        -4.0 + rng() * 8.4,
        -9.6 + Math.sin(theta) * rad * 0.45,
      ),
    );
  }

  const lineCoords: number[] = [];
  const linePhases: number[] = [];
  const lineColors: number[] = [];
  const linkDegrees = new Int32Array(anchorCount);
  let linkTotal = 0;

  for (let i = 0; i < anchorCount && linkTotal < maxConstellationLinks; i += 1) {
    for (let j = i + 1; j < anchorCount && linkTotal < maxConstellationLinks; j += 1) {
      if (linkDegrees[i] >= 1 || linkDegrees[j] >= 1) continue;
      const d = anchors[i].distanceTo(anchors[j]);
      if (d > 1.7 && d < 3.6) {
        linkDegrees[i] += 1;
        linkDegrees[j] += 1;
        linkTotal += 1;
        const phase = rng();
        const col = rng() > 0.35 ? COLOR_GLACIER : COLOR_SILVER;

        lineCoords.push(
          anchors[i].x,
          anchors[i].y,
          anchors[i].z,
          anchors[j].x,
          anchors[j].y,
          anchors[j].z,
        );
        linePhases.push(phase, phase);
        lineColors.push(col.r, col.g, col.b, col.r, col.g, col.b);
      }
    }
  }

  const constellationGeo = new THREE.BufferGeometry();
  constellationGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
  constellationGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(linePhases, 1));
  constellationGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(lineColors, 3));

  const constellationMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uStage: { value: 0 },
      uScrollProgress: { value: 0 },
      uPointer: { value: new THREE.Vector4(0, 0, 0, 1.6) },
      uOpacity: { value: 1.0 },
    },
    vertexShader: constellationVertexShader,
    fragmentShader: lineFadeFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const constellationLines = new THREE.LineSegments(constellationGeo, constellationMat);
  constellationLines.frustumCulled = false;
  group.add(constellationLines);

  // -------------------------------------------------------------------------
  // 5. Flowing Cosmic Stream Filaments (Stage 02 / Stage 03 orbital motion)
  // -------------------------------------------------------------------------
  const threadCount = isNarrow ? 5 : 8;
  const segsPerThread = 36;
  const threadCoords: number[] = [];
  const threadAlongs: number[] = [];
  const threadIndices: number[] = [];
  const threadColors: number[] = [];

  for (let tIdx = 0; tIdx < threadCount; tIdx += 1) {
    const tNorm = tIdx / Math.max(1, threadCount - 1);
    const yBase = -2.2 + tNorm * 5.2 + (rng() - 0.5) * 0.6;
    const zBase = -11.0 + rng() * 6.8;
    const xSpan = 16.5;
    const col = tIdx % 3 === 0 ? COLOR_GLACIER : COLOR_SILVER;

    for (let s = 0; s < segsPerThread; s += 1) {
      const a0 = s / segsPerThread;
      const a1 = (s + 1) / segsPerThread;
      const x0 = (a0 - 0.5) * xSpan + 0.8;
      const x1 = (a1 - 0.5) * xSpan + 0.8;
      const y0 = yBase + Math.sin(a0 * Math.PI * 1.5 + tIdx) * 0.35;
      const y1 = yBase + Math.sin(a1 * Math.PI * 1.5 + tIdx) * 0.35;

      threadCoords.push(x0, y0, zBase, x1, y1, zBase);
      threadAlongs.push(a0, a1);
      threadIndices.push(tNorm, tNorm);
      threadColors.push(col.r, col.g, col.b, col.r, col.g, col.b);
    }
  }

  const threadGeo = new THREE.BufferGeometry();
  threadGeo.setAttribute('position', new THREE.Float32BufferAttribute(threadCoords, 3));
  threadGeo.setAttribute('aAlong', new THREE.Float32BufferAttribute(threadAlongs, 1));
  threadGeo.setAttribute('aThread', new THREE.Float32BufferAttribute(threadIndices, 1));
  threadGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(threadColors, 3));

  const threadMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScrollTravel: { value: 0 },
      uScrollVelocity: { value: 0 },
      uStage: { value: 0 },
      uPointer: { value: new THREE.Vector4(0, 0, 0, 1.6) },
      uProjectAccent: { value: new THREE.Color(0x91d8f2) },
      uOpacity: { value: 1.0 },
    },
    vertexShader: flowThreadVertexShader,
    fragmentShader: lineFadeFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const flowThreads = new THREE.LineSegments(threadGeo, threadMat);
  flowThreads.frustumCulled = false;
  group.add(flowThreads);

  const update = (p: ParticleUniverseUpdateParams) => {
    const stageVal = p.scrollProgress * 6.0;
    const pointerActive = p.reducedMotion || p.isNarrow ? 0 : p.pointerActive;

    starMat.uniforms.uTime.value = p.time;
    starMat.uniforms.uScrollProgress.value = p.scrollProgress;
    starMat.uniforms.uScrollVelocity.value = p.scrollVelocity;
    starMat.uniforms.uStage.value = stageVal;
    starMat.uniforms.uPixelRatio.value = p.pixelRatio;
    starMat.uniforms.uPointer.value.set(p.pointerNdcX, p.pointerNdcY, pointerActive, p.aspect);
    starMat.uniforms.uOpacity.value = 0.94 * p.qualityScale;

    dustMat.uniforms.uTime.value = p.time;
    dustMat.uniforms.uScrollProgress.value = p.scrollProgress;
    dustMat.uniforms.uScrollVelocity.value = p.scrollVelocity;
    dustMat.uniforms.uScrollTravel.value = p.scrollTravel;
    dustMat.uniforms.uStage.value = stageVal;
    dustMat.uniforms.uPixelRatio.value = p.pixelRatio;
    dustMat.uniforms.uPointer.value.set(p.pointerNdcX, p.pointerNdcY, pointerActive, p.aspect);
    dustMat.uniforms.uProjectFocus.value.set(p.projectBiasX, p.projectBiasY, 1.0);
    dustMat.uniforms.uProjectAccent.value.copy(p.projectAccent);
    dustMat.uniforms.uOpacity.value = 0.92 * p.qualityScale;

    nearMat.uniforms.uTime.value = p.time;
    nearMat.uniforms.uScrollTravel.value = p.scrollTravel;
    nearMat.uniforms.uScrollVelocity.value = p.scrollVelocity;
    nearMat.uniforms.uStage.value = stageVal;
    nearMat.uniforms.uPixelRatio.value = p.pixelRatio;
    nearMat.uniforms.uPointer.value.set(p.pointerNdcX, p.pointerNdcY, pointerActive, p.aspect);
    nearMat.uniforms.uOpacity.value = (p.isNarrow ? 0.72 : 1.0) * p.qualityScale;

    constellationMat.uniforms.uTime.value = p.time;
    constellationMat.uniforms.uStage.value = stageVal;
    constellationMat.uniforms.uScrollProgress.value = p.scrollProgress;
    constellationMat.uniforms.uPointer.value.set(p.pointerNdcX, p.pointerNdcY, pointerActive, p.aspect);
    constellationMat.uniforms.uOpacity.value = p.qualityScale;

    threadMat.uniforms.uTime.value = p.time;
    threadMat.uniforms.uScrollTravel.value = p.scrollTravel;
    threadMat.uniforms.uScrollVelocity.value = p.scrollVelocity;
    threadMat.uniforms.uStage.value = stageVal;
    threadMat.uniforms.uPointer.value.set(p.pointerNdcX, p.pointerNdcY, pointerActive, p.aspect);
    threadMat.uniforms.uProjectAccent.value.copy(p.projectAccent);
    threadMat.uniforms.uOpacity.value = (p.isNarrow ? 0.65 : 1.0) * p.qualityScale;
  };

  const dispose = () => {
    starGeo.dispose();
    starMat.dispose();
    dustGeo.dispose();
    dustMat.dispose();
    nearGeo.dispose();
    nearMat.dispose();
    constellationGeo.dispose();
    constellationMat.dispose();
    threadGeo.dispose();
    threadMat.dispose();
  };

  return { group, update, dispose };
}
