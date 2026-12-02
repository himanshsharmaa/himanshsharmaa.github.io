import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useOrbitalStage } from '../context/OrbitalStageContext';
import type { ProjectEntry } from '../data/projects';

interface CameraPose {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  bank: number;
}

// 7 calibrated camera poses aligned 1:1 with stageNormalized (i / 6).
// Asymmetric framing protects left-hand typography and bottom/right interactive regions.
const CAMERA_POSES: readonly CameraPose[] = [
  // 01 Hero: Grazing dark crescent planet in open right space, clear of CTA & metrics
  { pos: [-1.45, 0.42, 8.5], look: [-1.15, -0.2, -4.0], fov: 44, bank: 0.0 },
  // 02 About: Camera ascends above planetary limb; nebula layers emerge
  { pos: [-1.85, 3.85, 7.6], look: [0.35, 1.35, -7.0], fov: 46, bank: -0.015 },
  // 03 Projects: Lateral orbital flyby past foreground archive beacons & rings
  { pos: [2.35, 1.45, 9.2], look: [-0.25, 0.1, -5.2], fov: 48, bank: 0.028 },
  // 04 Experience: Banks toward right-offset Schwarzschild singularity (text column clear)
  { pos: [1.6, 0.55, 10.6], look: [-0.8, 0.15, -6.0], fov: 44, bank: -0.042 },
  // 05 Skills: Pulls back into deep space as starfield & depth formations expand
  { pos: [0.25, -0.45, 15.8], look: [0.0, -0.05, -6.5], fov: 50, bank: 0.014 },
  // 06 Recognition: Calm high-altitude drift with serene ambient motion
  { pos: [-0.6, -0.65, 13.5], look: [-0.35, -0.15, -5.0], fov: 46, bank: 0.0 },
  // 07 Contact: Camera pitches downward; luminous planetary dawn rises along bottom horizon
  { pos: [-0.3, 0.75, 7.8], look: [0.3, -2.55, -5.2], fov: 44, bank: 0.0 },
];

const PROJECT_SPATIAL_CONFIG: Record<
  ProjectEntry['id'],
  { ringRotY: number; ringTiltZ: number; camBiasX: number; camBiasY: number; accent: [number, number, number] }
> = {
  aura: {
    ringRotY: 0.18,
    ringTiltZ: -0.24,
    camBiasX: -0.25,
    camBiasY: 0.12,
    accent: [0.518, 0.808, 0.933], // #84CEEE ion cyan
  },
  ghost: {
    ringRotY: 0.78,
    ringTiltZ: 0.16,
    camBiasX: 0.35,
    camBiasY: -0.15,
    accent: [0.831, 0.686, 0.478], // #D4AF7A solar gold
  },
  sentimentai: {
    ringRotY: -0.52,
    ringTiltZ: -0.38,
    camBiasX: -0.42,
    camBiasY: -0.1,
    accent: [0.64, 0.82, 0.94],
  },
  examify: {
    ringRotY: 1.15,
    ringTiltZ: 0.28,
    camBiasX: 0.22,
    camBiasY: 0.2,
    accent: [0.91, 0.77, 0.56],
  },
};

const GLSL_NOISE_3D = `
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
`;

// Sparse obsidian void backdrop — preserves deep #05070B contrast for typography
const voidVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const voidFragmentShader = `
  uniform float uTime;
  uniform float uScroll;
  uniform float uNebulaLift;
  uniform vec2 uResolution;
  varying vec2 vUv;

  ${GLSL_NOISE_3D}

  void main() {
    vec2 aspectUv = (vUv - 0.5) * vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec3 voidBase = vec3(0.0196, 0.0275, 0.0431); // #05070B

    vec3 samplePos = vec3(aspectUv * 1.45, uScroll * 0.55 + uTime * 0.008);
    float ribbon = fbm(samplePos + vec3(0.0, 0.35, 0.0));
    float wisp = smoothstep(0.54, 0.86, ribbon);

    vec3 deepSlate = vec3(0.035, 0.062, 0.102);
    vec3 warmTrace = vec3(0.082, 0.068, 0.056);

    float nebulaGain = 0.38 + uNebulaLift * 0.42;
    vec3 col = voidBase;
    col = mix(col, deepSlate, wisp * nebulaGain);
    col += warmTrace * smoothstep(0.66, 0.93, fbm(samplePos * 1.7 + 2.4)) * (0.22 + uNebulaLift * 0.25);

    float vig = 1.0 - smoothstep(0.45, 1.38, length(aspectUv));
    col = mix(voidBase, col, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Stage 02/05 layered atmospheric nebula curtain in 3D space
const nebulaLayerVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const nebulaLayerFragmentShader = `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uTintA;
  uniform vec3 uTintB;
  varying vec2 vUv;

  ${GLSL_NOISE_3D}

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float radial = 1.0 - smoothstep(0.15, 0.98, length(centered * vec2(0.85, 1.1)));
    if (radial <= 0.001) discard;

    float n1 = fbm(vec3(centered * 1.85 + vec2(uTime * 0.012, -uTime * 0.008), 1.4));
    float n2 = fbm(vec3(centered * 3.1 - vec2(uTime * 0.01, 0.4), 3.7));
    float cloud = smoothstep(0.36, 0.82, n1 * 0.68 + n2 * 0.32);

    vec3 color = mix(uTintA, uTintB, smoothstep(0.25, 0.78, n2));
    float alpha = cloud * radial * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;

// Crescent planet shader: crisp terminator, dark nightside, Rayleigh scatter + warm twilight rim
const planetVertexShader = `
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const planetFragmentShader = `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uSunDir;
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  ${GLSL_NOISE_3D}

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float NdotV = max(dot(N, V), 0.0);
    float rawSun = dot(N, L);
    float diffuse = smoothstep(-0.08, 0.65, rawSun);

    vec3 surfCoord = normalize(vLocalPos) * 2.25;
    float continentMask = smoothstep(0.47, 0.56, fbm(surfCoord + vec3(0.4, -0.2, 0.8)));

    vec3 cloudCoord = vec3(surfCoord.x * 1.6 + uTime * 0.012, surfCoord.y * 2.8, surfCoord.z * 1.6);
    float cloudBand = smoothstep(0.51, 0.78, fbm(cloudCoord));

    vec3 deepOcean = vec3(0.025, 0.055, 0.105);
    vec3 landTone = vec3(0.09, 0.125, 0.165);
    vec3 cloudTone = vec3(0.76, 0.83, 0.90);

    vec3 albedo = mix(deepOcean, landTone, continentMask);
    albedo = mix(albedo, cloudTone, cloudBand * 0.58);

    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 42.0) * (1.0 - continentMask) * (1.0 - cloudBand * 0.85);

    vec3 nightSide = vec3(0.012, 0.018, 0.031);
    vec3 litSurface = mix(nightSide, albedo * (0.20 + diffuse * 0.82), diffuse);

    float terminator = exp(-pow((rawSun + 0.04) * 8.5, 2.0));
    litSurface += vec3(0.48, 0.34, 0.21) * terminator * 0.24;
    litSurface += vec3(0.95, 0.86, 0.72) * spec * diffuse * 0.32;

    float fresnel = pow(1.0 - NdotV, 4.8);
    float limbSunFactor = smoothstep(-0.35, 0.45, rawSun);
    vec3 limbColor = mix(vec3(0.32, 0.68, 0.92), vec3(0.92, 0.79, 0.58), terminator);
    litSurface += limbColor * fresnel * (0.14 + limbSunFactor * 1.15);

    gl_FragColor = vec4(litSurface, uOpacity);
  }
`;

// Atmospheric halo shell
const atmosphereVertexShader = `
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const atmosphereFragmentShader = `
  uniform float uOpacity;
  uniform vec3 uSunDir;
  varying vec3 vNormalWorld;
  varying vec3 vWorldPos;
  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float rim = pow(clamp(dot(-N, V) * 1.15, 0.0, 1.0), 3.6);
    float edgeFade = smoothstep(0.0, 0.35, dot(-N, V)) * (1.0 - smoothstep(0.35, 0.9, dot(-N, V)));
    float sunFacing = smoothstep(-0.35, 0.65, dot(N, L));

    vec3 ionCol = vec3(0.45, 0.78, 0.96);
    vec3 solarCol = vec3(0.94, 0.81, 0.60);
    vec3 scatter = mix(ionCol, solarCol, pow(sunFacing, 1.8) * 0.62);

    float alpha = (rim * 0.35 + edgeFade * 0.55) * (0.18 + sunFacing * 0.82) * uOpacity;
    gl_FragColor = vec4(scatter, alpha);
  }
`;

// Schwarzschild Photon Ring & Keplerian Accretion Disk (calibrated luminance & soft outer decay)
const diskVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const diskFragmentShader = `
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  ${GLSL_NOISE_3D}

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r < 0.36 || r > 0.96) discard;

    float angle = atan(p.y, p.x);
    float radialNorm = clamp((r - 0.36) / 0.60, 0.0, 1.0);

    float swirl = angle + 2.4 / max(r, 0.25) - uTime * 0.45;
    float filaments = fbm(vec3(cos(swirl) * 2.6, sin(swirl) * 2.6, r * 6.5 - uTime * 0.08));
    float fineRings = 0.68 + 0.32 * sin(r * 40.0 + filaments * 2.8);

    float innerEdge = smoothstep(0.36, 0.42, r);
    float outerFade = 1.0 - smoothstep(0.48, 0.95, r);
    float intensity = innerEdge * outerFade * (0.42 + 0.54 * filaments) * fineRings;

    float doppler = 0.86 + 0.26 * clamp(-p.x / max(r, 0.01), -1.0, 1.0);

    vec3 coreWhiteGold = vec3(0.96, 0.89, 0.74);
    vec3 champagne = vec3(0.80, 0.64, 0.44);
    vec3 deepEmber = vec3(0.34, 0.19, 0.10);

    vec3 color = mix(coreWhiteGold, champagne, smoothstep(0.0, 0.42, radialNorm));
    color = mix(color, deepEmber, smoothstep(0.38, 0.92, radialNorm));
    color *= doppler * intensity * 1.05;

    float alpha = clamp(intensity * uOpacity * 0.88, 0.0, 0.78);
    gl_FragColor = vec4(color, alpha);
  }
`;

// Multi-tier starfield with dynamic radial expansion in Skills stage
const starVertexShader = `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aPhase;
  uniform float uPixelRatio;
  uniform float uTime;
  uniform float uSpread;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 spreadPos = position * vec3(uSpread, uSpread, 1.0);
    vec4 mvPos = modelViewMatrix * vec4(spreadPos, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (18.0 / max(1.0, -mvPos.z)), 1.0, 4.4);
    vAlpha = 0.72 + 0.28 * sin(uTime * 0.85 + aPhase);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const starFragmentShader = `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float core = exp(-d * d * 18.0);
    gl_FragColor = vec4(vColor, core * vAlpha * uOpacity);
  }
`;

function smoothBlend(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

export function CosmicBackground() {
  const { cameraProgressRef, reducedMotion, activeProjectId } = useOrbitalStage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeProjectRef = useRef<ProjectEntry['id']>(activeProjectId);
  activeProjectRef.current = activeProjectId;

  const [webglActive, setWebglActive] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let probeCanvas: HTMLCanvasElement | null = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      probeCanvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    probeCanvas = null;

    if (!gl) {
      setWebglActive(false);
      return;
    }

    setWebglActive(true);
    let animationId = 0;
    let isDisposed = false;
    let isHidden = document.hidden;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: width > 768,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglActive(false);
      return;
    }

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x05070b, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(animationId);
      setWebglActive(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 180);
    camera.position.set(...CAMERA_POSES[0].pos);

    // Smooth continuous spline paths for perceptible, kink-free orbital travel
    const posSpline = new THREE.CatmullRomCurve3(
      CAMERA_POSES.map((p) => new THREE.Vector3(...p.pos)),
      false,
      'centripetal',
      0.5,
    );
    const lookSpline = new THREE.CatmullRomCurve3(
      CAMERA_POSES.map((p) => new THREE.Vector3(...p.look)),
      false,
      'centripetal',
      0.5,
    );

    const sunDirection = new THREE.Vector3(0.55, 0.58, -0.60).normalize();

    // 1. Background obsidian void plane
    const voidGeo = new THREE.PlaneGeometry(2, 2);
    const voidMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uNebulaLift: { value: 0 },
        uResolution: { value: new THREE.Vector2(width, height) },
      },
      vertexShader: voidVertexShader,
      fragmentShader: voidFragmentShader,
      depthWrite: false,
      depthTest: false,
    });
    const voidMesh = new THREE.Mesh(voidGeo, voidMat);
    voidMesh.frustumCulled = false;
    voidMesh.renderOrder = -10;
    scene.add(voidMesh);

    // 2. Layered 3D Nebula planes (emerge in Stage 02 About ascent and Stage 05 deep field)
    const nebulaGroup = new THREE.Group();
    scene.add(nebulaGroup);

    const nebulaGeo = new THREE.PlaneGeometry(28, 16);
    const nebulaMatA = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uTintA: { value: new THREE.Color(0x16314c) },
        uTintB: { value: new THREE.Color(0x3a2e22) },
      },
      vertexShader: nebulaLayerVertexShader,
      fragmentShader: nebulaLayerFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nebulaPlaneA = new THREE.Mesh(nebulaGeo, nebulaMatA);
    nebulaPlaneA.position.set(2.5, 2.2, -14.5);
    nebulaPlaneA.rotation.z = -0.18;
    nebulaGroup.add(nebulaPlaneA);

    const nebulaMatB = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uTintA: { value: new THREE.Color(0x0f2538) },
        uTintB: { value: new THREE.Color(0x28546e) },
      },
      vertexShader: nebulaLayerVertexShader,
      fragmentShader: nebulaLayerFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nebulaPlaneB = new THREE.Mesh(nebulaGeo, nebulaMatB);
    nebulaPlaneB.position.set(-3.2, -0.8, -18.0);
    nebulaPlaneB.rotation.z = 0.24;
    nebulaGroup.add(nebulaPlaneB);

    // 3. Primary Orbital Planet + Atmospheric Rim
    // Interpolates between right-side Hero composition and lower-edge Contact sunrise horizon
    const planetGroup = new THREE.Group();
    planetGroup.position.set(6.5, -0.35, -7.2);
    scene.add(planetGroup);

    const planetGeo = new THREE.SphereGeometry(3.3, 72, 72);
    const planetMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 1 },
        uSunDir: { value: sunDirection },
      },
      vertexShader: planetVertexShader,
      fragmentShader: planetFragmentShader,
      transparent: true,
      depthWrite: true,
    });
    const planetMesh = new THREE.Mesh(planetGeo, planetMat);
    planetMesh.renderOrder = 1;
    planetGroup.add(planetMesh);

    const atmoGeo = new THREE.SphereGeometry(3.52, 64, 64);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 1 },
        uSunDir: { value: sunDirection },
      },
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    atmoMesh.renderOrder = 2;
    planetGroup.add(atmoMesh);

    // 4. Orbital Trajectory Rings & Foreground Stage 03 Archive Objects
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(1.2, -0.6, -4.4);
    orbitGroup.rotation.set(0.44, 0.18, -0.24);
    scene.add(orbitGroup);

    const createOrbitRing = (radius: number, colorHex: number, opacity: number) => {
      const segments = 160;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segments; i += 1) {
        const theta = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius * 0.72));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity });
      return { geo, mat, mesh: new THREE.LineLoop(geo, mat) };
    };

    const outerRing = createOrbitRing(7.2, 0xd4af7a, 0.22);
    const innerRing = createOrbitRing(5.4, 0x84ceee, 0.18);
    orbitGroup.add(outerRing.mesh);
    orbitGroup.add(innerRing.mesh);

    // Sleek Stage 03 foreground/midground orbital archive telemetry markers
    const archiveGroup = new THREE.Group();
    archiveGroup.position.set(2.4, 0.2, -2.0);
    scene.add(archiveGroup);

    const archiveRingGeo = new THREE.TorusGeometry(1.55, 0.012, 12, 96);
    const archiveRingMat = new THREE.MeshBasicMaterial({
      color: 0x84ceee,
      transparent: true,
      opacity: 0,
    });
    const archiveRingMesh = new THREE.Mesh(archiveRingGeo, archiveRingMat);
    archiveRingMesh.rotation.set(0.95, 0.35, 0.15);
    archiveGroup.add(archiveRingMesh);

    const beaconGeo = new THREE.OctahedronGeometry(0.48, 0);
    const beaconWireGeo = new THREE.EdgesGeometry(beaconGeo);
    const beaconMat = new THREE.LineBasicMaterial({
      color: 0xd4af7a,
      transparent: true,
      opacity: 0,
    });
    const beaconMesh = new THREE.LineSegments(beaconWireGeo, beaconMat);
    beaconMesh.position.set(1.35, 0.45, 1.45);
    archiveGroup.add(beaconMesh);

    const satelliteMesh = new THREE.LineSegments(beaconWireGeo, beaconMat);
    satelliteMesh.scale.setScalar(0.55);
    satelliteMesh.position.set(-4.8, 1.75, 0.65);
    archiveGroup.add(satelliteMesh);

    // 5. Stage 04 Schwarzschild Singularity + Accretion Disk (placed cleanly right of ledger)
    const blackHoleGroup = new THREE.Group();
    blackHoleGroup.position.set(7.0, 0.35, -8.2);
    scene.add(blackHoleGroup);

    const coreGeo = new THREE.SphereGeometry(1.22, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 1,
      depthWrite: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 3;
    blackHoleGroup.add(coreMesh);

    const diskGeo = new THREE.PlaneGeometry(8.4, 8.4, 1, 1);
    const diskMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      vertexShader: diskVertexShader,
      fragmentShader: diskFragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const diskPrimary = new THREE.Mesh(diskGeo, diskMat);
    diskPrimary.rotation.x = Math.PI * 0.41;
    diskPrimary.rotation.y = -0.16;
    diskPrimary.renderOrder = 4;
    blackHoleGroup.add(diskPrimary);

    const diskLensed = new THREE.Mesh(diskGeo, diskMat);
    diskLensed.scale.setScalar(0.54);
    diskLensed.rotation.y = 0.24;
    diskLensed.renderOrder = 4;
    blackHoleGroup.add(diskLensed);

    // 6. Sharp Multi-Tier Starfield + Stage 05 Particle Depth Lattice
    const isSmallInitial = width < 768;
    const starCount = isSmallInitial ? 680 : 1600;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const starSize = new Float32Array(starCount);
    const starPhase = new Float32Array(starCount);

    const cWhite = new THREE.Color(0xf0f4fa);
    const cIce = new THREE.Color(0x9bd7f2);
    const cGold = new THREE.Color(0xe6cfa8);

    for (let i = 0; i < starCount; i += 1) {
      const r = 10 + Math.random() * 44;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = -6 + r * Math.cos(phi) * 0.72;

      const pick = Math.random();
      const tint = pick > 0.86 ? cGold : pick > 0.65 ? cIce : cWhite;
      starCol[i * 3] = tint.r;
      starCol[i * 3 + 1] = tint.g;
      starCol[i * 3 + 2] = tint.b;

      starSize[i] = Math.random() > 0.9 ? 2.6 + Math.random() * 1.4 : 1.0 + Math.random() * 1.3;
      starPhase[i] = Math.random() * Math.PI * 2;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('aColor', new THREE.BufferAttribute(starCol, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSize, 1));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhase, 1));

    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uOpacity: { value: 0.92 },
        uSpread: { value: 1.0 },
      },
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // Helical depth particle lattice for Stage 05 Skills
    const formCount = isSmallInitial ? 140 : 340;
    const formPos = new Float32Array(formCount * 3);
    const formCol = new Float32Array(formCount * 3);
    const formSize = new Float32Array(formCount);
    const formPhase = new Float32Array(formCount);

    for (let i = 0; i < formCount; i += 1) {
      const t = (i / formCount) * Math.PI * 6;
      const radius = 3.2 + (i % 7) * 0.95;
      formPos[i * 3] = Math.cos(t) * radius + (Math.random() - 0.5) * 1.2;
      formPos[i * 3 + 1] = ((i / formCount) - 0.5) * 9.5;
      formPos[i * 3 + 2] = -7.5 + Math.sin(t) * radius * 0.8;

      const tint = i % 3 === 0 ? cGold : cIce;
      formCol[i * 3] = tint.r;
      formCol[i * 3 + 1] = tint.g;
      formCol[i * 3 + 2] = tint.b;

      formSize[i] = 1.6 + (i % 3) * 0.7;
      formPhase[i] = t;
    }

    const formGeo = new THREE.BufferGeometry();
    formGeo.setAttribute('position', new THREE.BufferAttribute(formPos, 3));
    formGeo.setAttribute('aColor', new THREE.BufferAttribute(formCol, 3));
    formGeo.setAttribute('aSize', new THREE.BufferAttribute(formSize, 1));
    formGeo.setAttribute('aPhase', new THREE.BufferAttribute(formPhase, 1));

    const formMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uOpacity: { value: 0 },
        uSpread: { value: 1.0 },
      },
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const formationPoints = new THREE.Points(formGeo, formMat);
    scene.add(formationPoints);

    // Interactive subtle pointer parallax (desktop non-reduced-motion only)
    const targetPointer = new THREE.Vector2(0, 0);
    const smoothedPointer = new THREE.Vector2(0, 0);

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion || window.innerWidth < 768) return;
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const currentLook = new THREE.Vector3(...CAMERA_POSES[0].look);
    const tempTargetPos = new THREE.Vector3();
    const tempTargetLook = new THREE.Vector3();
    const splinePos = new THREE.Vector3();
    const splineLook = new THREE.Vector3();

    // Smooth spatial presentation state driven by active project selection in Stage 03
    let curProjRotY = PROJECT_SPATIAL_CONFIG.aura.ringRotY;
    let curProjTiltZ = PROJECT_SPATIAL_CONFIG.aura.ringTiltZ;
    let curProjCamBiasX = PROJECT_SPATIAL_CONFIG.aura.camBiasX;
    let curProjCamBiasY = PROJECT_SPATIAL_CONFIG.aura.camBiasY;
    const curProjColor = new THREE.Color(...PROJECT_SPATIAL_CONFIG.aura.accent);
    const targetProjColor = new THREE.Color(...PROJECT_SPATIAL_CONFIG.aura.accent);

    const applySceneState = (progress: number, elapsed: number, dt: number) => {
      const norm = Math.max(0, Math.min(1, progress));
      const stageFloat = norm * (CAMERA_POSES.length - 1);
      const segIndex = Math.min(CAMERA_POSES.length - 2, Math.floor(stageFloat));
      const segFrac = stageFloat - segIndex;
      const smoothFrac = segFrac * segFrac * (3 - 2 * segFrac);

      const poseA = CAMERA_POSES[segIndex];
      const poseB = CAMERA_POSES[segIndex + 1];

      // Evaluate continuous curved Catmull-Rom trajectory
      posSpline.getPoint(norm, splinePos);
      lookSpline.getPoint(norm, splineLook);

      const projCfg = PROJECT_SPATIAL_CONFIG[activeProjectRef.current] ?? PROJECT_SPATIAL_CONFIG.aura;
      const projWeight =
        smoothBlend(0.18, 0.30, norm) * (1.0 - smoothBlend(0.40, 0.52, norm));
      const camSmoothing = reducedMotion ? 1.0 : 1 - Math.exp(-dt * 5.2);
      const pFade = reducedMotion ? 1.0 : 1 - Math.exp(-dt * 4.5);

      smoothedPointer.lerp(targetPointer, pFade);
      curProjRotY = THREE.MathUtils.lerp(curProjRotY, projCfg.ringRotY, camSmoothing);
      curProjTiltZ = THREE.MathUtils.lerp(curProjTiltZ, projCfg.ringTiltZ, camSmoothing);
      curProjCamBiasX = THREE.MathUtils.lerp(curProjCamBiasX, projCfg.camBiasX, camSmoothing);
      curProjCamBiasY = THREE.MathUtils.lerp(curProjCamBiasY, projCfg.camBiasY, camSmoothing);
      targetProjColor.setRGB(...projCfg.accent);
      curProjColor.lerp(targetProjColor, camSmoothing);

      // Gentle Stage 01 forward approach & Stage 06 calm drift
      const heroApproachZ = (1.0 - smoothBlend(0.0, 0.14, norm)) * -0.35 * smoothBlend(0.0, 0.10, norm);

      tempTargetPos.set(
        splinePos.x + smoothedPointer.x * 0.24 + curProjCamBiasX * projWeight,
        splinePos.y + smoothedPointer.y * 0.16 + curProjCamBiasY * projWeight,
        splinePos.z + heroApproachZ,
      );
      tempTargetLook.set(
        splineLook.x + smoothedPointer.x * 0.08 + curProjCamBiasX * 0.4 * projWeight,
        splineLook.y + smoothedPointer.y * 0.06,
        splineLook.z,
      );

      camera.position.lerp(tempTargetPos, camSmoothing);
      currentLook.lerp(tempTargetLook, camSmoothing);
      camera.lookAt(currentLook);

      // Apply subtle Stage 03/04 orbital camera banking roll
      const targetBank = THREE.MathUtils.lerp(poseA.bank, poseB.bank, smoothFrac);
      camera.rotation.z += targetBank;

      const targetFov = THREE.MathUtils.lerp(poseA.fov, poseB.fov, smoothFrac);
      if (Math.abs(camera.fov - targetFov) > 0.01) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, camSmoothing);
        camera.updateProjectionMatrix();
      }

      const isNarrow = window.innerWidth < 768;

      // Planet visibility: Stage 01 Hero (right-aligned) -> fades out cleanly during Stage 02 ascent ->
      // rises again in Stage 07 Contact as a bottom-horizon orbital dawn below the form.
      const heroPresence = 1.0 - smoothBlend(0.11, 0.24, norm);
      const finalePresence = smoothBlend(0.84, 0.97, norm);
      const mobilePlanetDim = isNarrow ? 0.56 : 1.0;
      const planetVis = Math.max(heroPresence, finalePresence) * mobilePlanetDim;

      // Smoothly transition planet placement between Hero right-side framing and Contact lower-horizon arc
      const finalePlacementT = smoothBlend(0.55, 0.85, norm);
      const heroPlanetX = isNarrow ? 3.2 : 6.5;
      const heroPlanetY = isNarrow ? -2.9 : -0.35;
      const heroPlanetZ = isNarrow ? -9.5 : -7.2;

      const finalePlanetX = isNarrow ? 1.0 : 1.6;
      const finalePlanetY = isNarrow ? -10.4 : -9.85;
      const finalePlanetZ = -6.2;

      planetGroup.visible = planetVis > 0.01;
      planetGroup.position.set(
        THREE.MathUtils.lerp(heroPlanetX, finalePlanetX, finalePlacementT),
        THREE.MathUtils.lerp(heroPlanetY, finalePlanetY, finalePlacementT),
        THREE.MathUtils.lerp(heroPlanetZ, finalePlanetZ, finalePlacementT),
      );

      const heroScale = isNarrow ? 0.68 : 1.0;
      const finaleScale = isNarrow ? 0.92 : 1.25;
      planetGroup.scale.setScalar(THREE.MathUtils.lerp(heroScale, finaleScale, finalePlacementT));
      planetMat.uniforms.uOpacity.value = planetVis;
      atmoMat.uniforms.uOpacity.value = planetVis;
      planetMesh.rotation.y = elapsed * 0.016 + norm * 0.42;

      // Atmospheric lighting drift across Hero -> Contact sunrise
      const angleShift = smoothBlend(0.75, 1.0, norm);
      const idleSunDrift = reducedMotion ? 0 : Math.sin(elapsed * 0.22) * 0.04;
      sunDirection
        .set(
          THREE.MathUtils.lerp(0.55 + idleSunDrift, -0.18, angleShift),
          THREE.MathUtils.lerp(0.58 + idleSunDrift * 0.5, 0.36, angleShift),
          THREE.MathUtils.lerp(-0.6, -0.9, angleShift),
        )
        .normalize();

      // Stage 02 & Stage 05 Nebula layer visibility
      const nebulaStage02 =
        smoothBlend(0.08, 0.17, norm) * (1.0 - smoothBlend(0.24, 0.36, norm));
      const nebulaStage05 =
        smoothBlend(0.56, 0.67, norm) * (1.0 - smoothBlend(0.76, 0.88, norm));
      const nebulaVis = Math.max(nebulaStage02, nebulaStage05 * 0.78) * (isNarrow ? 0.65 : 1.0);
      nebulaGroup.visible = nebulaVis > 0.01;
      nebulaMatA.uniforms.uOpacity.value = nebulaVis * 0.36;
      nebulaMatB.uniforms.uOpacity.value = nebulaVis * 0.28;
      nebulaMatA.uniforms.uTime.value = elapsed;
      nebulaMatB.uniforms.uTime.value = elapsed;
      voidMat.uniforms.uNebulaLift.value = nebulaVis;

      // Orbital trajectory rings & Stage 03 Archive foreground objects
      const orbitVis = Math.max(1.0 - smoothBlend(0.42, 0.52, norm), finalePresence * 0.42);
      orbitGroup.visible = orbitVis > 0.01;
      outerRing.mat.opacity = 0.22 * orbitVis;
      innerRing.mat.opacity = 0.18 * orbitVis;
      outerRing.mat.color.copy(curProjColor).lerp(cGold, 1.0 - projWeight * 0.7);
      orbitGroup.rotation.z = -0.24 + norm * 0.32 + curProjTiltZ * projWeight * 0.5;
      orbitGroup.rotation.y = 0.18 + curProjRotY * projWeight * 0.45;

      const archiveVis = projWeight * (isNarrow ? 0.35 : 0.72);
      archiveGroup.visible = archiveVis > 0.01;
      archiveRingMat.opacity = archiveVis * 0.34;
      archiveRingMat.color.copy(curProjColor);
      beaconMat.opacity = archiveVis * 0.48;
      beaconMat.color.copy(curProjColor);
      archiveGroup.rotation.y = curProjRotY + elapsed * 0.08;
      archiveGroup.rotation.z = curProjTiltZ * 0.6;
      beaconMesh.rotation.y = elapsed * 0.28 + curProjRotY;
      beaconMesh.rotation.x = elapsed * 0.16;
      satelliteMesh.rotation.y = -elapsed * 0.22;

      // Stage 04 Black Hole Singularity (strictly clear of left-hand Experience ledger)
      const bhIn = smoothBlend(0.39, 0.50, norm);
      const bhOut = 1.0 - smoothBlend(0.58, 0.68, norm);
      const bhVis = bhIn * bhOut * (isNarrow ? 0.34 : 0.94);
      blackHoleGroup.visible = bhVis > 0.01;
      blackHoleGroup.scale.setScalar(isNarrow ? 0.52 : 0.88);
      blackHoleGroup.position.set(isNarrow ? 3.4 : 7.0, isNarrow ? -3.1 : 0.35, isNarrow ? -9.5 : -8.2);
      coreMat.opacity = bhVis;
      diskMat.uniforms.uOpacity.value = bhVis;
      diskPrimary.rotation.z = elapsed * 0.16;
      diskLensed.rotation.z = -elapsed * 0.12;

      // Stage 05 Starfield expansion & depth particle lattice
      const skillsDepthVis =
        smoothBlend(0.56, 0.67, norm) * (1.0 - smoothBlend(0.75, 0.85, norm));
      const starSpread = 1.0 + skillsDepthVis * 0.32;
      starMat.uniforms.uSpread.value = starSpread;
      formMat.uniforms.uOpacity.value = skillsDepthVis * (isNarrow ? 0.38 : 0.76);
      formMat.uniforms.uSpread.value = 1.0 + skillsDepthVis * 0.18;
      formationPoints.visible = skillsDepthVis > 0.01;
      formationPoints.rotation.y = elapsed * 0.03 + norm * 0.6;

      // Shared uniform & deep starfield rotation updates
      voidMat.uniforms.uTime.value = elapsed;
      voidMat.uniforms.uScroll.value = norm;
      planetMat.uniforms.uTime.value = elapsed;
      diskMat.uniforms.uTime.value = elapsed;
      starMat.uniforms.uTime.value = elapsed;
      formMat.uniforms.uTime.value = elapsed;

      const motionScale = smoothBlend(0.75, 0.9, norm) > 0.5 ? 0.45 : 1.0;
      starPoints.rotation.y = elapsed * 0.005 * motionScale + norm * 0.24;
      starPoints.rotation.x = norm * 0.08;
    };

    const handleResize = () => {
      if (isDisposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const pr = Math.min(window.devicePixelRatio || 1, 1.5);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h);
      voidMat.uniforms.uResolution.value.set(w, h);
      starMat.uniforms.uPixelRatio.value = pr;
      formMat.uniforms.uPixelRatio.value = pr;
      if (reducedMotion) {
        applySceneState(cameraProgressRef.current, 0, 1);
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', handleResize);

    let lastReducedProgress = -1;
    let lastTime = performance.now();
    let totalElapsed = 0;

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !reducedMotion && !isDisposed) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Synchronous initial draw
    applySceneState(cameraProgressRef.current, 0, 1);
    renderer.render(scene, camera);

    const animate = (now: number) => {
      if (isDisposed) return;
      animationId = requestAnimationFrame(animate);
      if (isHidden) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (reducedMotion) {
        if (Math.abs(cameraProgressRef.current - lastReducedProgress) > 0.0005) {
          lastReducedProgress = cameraProgressRef.current;
          applySceneState(cameraProgressRef.current, 0, 1);
          renderer.render(scene, camera);
        }
        return;
      }

      totalElapsed += dt;
      applySceneState(cameraProgressRef.current, totalElapsed, dt);
      renderer.render(scene, camera);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      voidGeo.dispose();
      voidMat.dispose();
      nebulaGeo.dispose();
      nebulaMatA.dispose();
      nebulaMatB.dispose();
      planetGeo.dispose();
      planetMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      outerRing.geo.dispose();
      outerRing.mat.dispose();
      innerRing.geo.dispose();
      innerRing.mat.dispose();
      archiveRingGeo.dispose();
      archiveRingMat.dispose();
      beaconGeo.dispose();
      beaconWireGeo.dispose();
      beaconMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      diskGeo.dispose();
      diskMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      formGeo.dispose();
      formMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [cameraProgressRef, reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`fixed inset-0 z-0 pointer-events-none ${webglActive ? '' : 'cosmic-poster'}`}
    />
  );
}
