import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useOrbitalStage } from '../context/OrbitalStageContext';
import type { ProjectEntry } from '../data/projects';
import { createParticleUniverse, type ParticleUniverseController } from './ParticleUniverse';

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
  // 02 About: Camera ascends steeply above planetary limb; nebula & dust streams emerge
  { pos: [-2.05, 4.15, 7.2], look: [0.35, 1.35, -7.0], fov: 46, bank: -0.018 },
  // 03 Projects: Lateral orbital flyby past foreground archive beacons & flowing particle ribbon
  { pos: [2.55, 1.48, 9.0], look: [-0.25, 0.1, -5.2], fov: 48, bank: 0.03 },
  // 04 Experience: Banks toward right-offset Schwarzschild singularity (text column clear)
  { pos: [1.85, 0.55, 10.4], look: [-0.85, 0.15, -6.0], fov: 44, bank: -0.044 },
  // 05 Skills: Pulls back into deep space as starfield & constellation formations expand
  { pos: [0.25, -0.45, 16.2], look: [0.0, -0.05, -6.5], fov: 50, bank: 0.016 },
  // 06 Recognition: Calm high-altitude drift with serene ambient motion
  { pos: [-0.75, -0.55, 13.0], look: [-0.35, -0.15, -5.0], fov: 46, bank: 0.0 },
  // 07 Contact: Camera pitches downward; luminous planetary dawn rises along bottom horizon
  { pos: [-0.25, 0.85, 7.6], look: [0.3, -2.65, -5.2], fov: 44, bank: 0.0 },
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
    accent: [0.5686, 0.8471, 0.949], // #91D8F2 glacier blue
  },
  ghost: {
    ringRotY: 0.78,
    ringTiltZ: 0.16,
    camBiasX: 0.35,
    camBiasY: -0.15,
    accent: [0.7765, 0.6549, 0.4824], // #C6A77B muted champagne
  },
  sentimentai: {
    ringRotY: -0.52,
    ringTiltZ: -0.38,
    camBiasX: -0.42,
    camBiasY: -0.1,
    accent: [0.7961, 0.8353, 0.8745], // #CBD5DF soft silver
  },
  examify: {
    ringRotY: 1.15,
    ringTiltZ: 0.28,
    camBiasX: 0.22,
    camBiasY: 0.2,
    accent: [0.68, 0.86, 0.94],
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

// Deep obsidian -> deep navy -> secondary depth backdrop with screen-space dithering (zero banding)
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
    vec3 voidBase = vec3(0.0196, 0.0275, 0.0431);       // #05070B near-black
    vec3 deepNavy = vec3(0.0275, 0.0667, 0.1176);       // #07111E deep navy
    vec3 secondaryDepth = vec3(0.0471, 0.0941, 0.1451); // #0C1825 secondary depth
    vec3 warmTrace = vec3(0.095, 0.078, 0.058);

    vec3 samplePos = vec3(aspectUv * 1.42, uScroll * 0.78 + uTime * 0.026);
    float ribbon = fbm(samplePos + vec3(0.0, 0.32, 0.0));
    float wisp = smoothstep(0.44, 0.82, ribbon);
    float secondary = smoothstep(0.52, 0.88, fbm(samplePos * 1.65 + vec3(2.1, -1.2, 0.8)));

    float nebulaGain = 0.52 + uNebulaLift * 0.64;
    vec3 col = mix(voidBase, deepNavy, smoothstep(0.28, 0.85, ribbon) * 0.58);
    col = mix(col, secondaryDepth, wisp * nebulaGain * 0.64);
    col += warmTrace * secondary * (0.14 + uNebulaLift * 0.22);

    float vig = 1.0 - smoothstep(0.45, 1.44, length(aspectUv));
    col = mix(voidBase, col, vig);

    // Subtle 8-bit dither prevents tonal banding across dark navy gradients
    float dither = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
    col = clamp(col + dither, 0.0, 1.0);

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

    float n1 = fbm(vec3(centered * 1.85 + vec2(uTime * 0.042, -uTime * 0.028), 1.4));
    float n2 = fbm(vec3(centered * 3.1 - vec2(uTime * 0.036, 0.4), 3.7));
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

    vec3 surfCoord = normalize(vLocalPos) * 2.45;
    float topo = fbm(surfCoord + vec3(0.4, -0.2, 0.8));
    float continentMask = smoothstep(0.46, 0.55, topo);
    float ridgeMask = smoothstep(0.61, 0.76, topo);

    vec3 cloudCoord = vec3(surfCoord.x * 1.65 + uTime * 0.042, surfCoord.y * 2.9, surfCoord.z * 1.65);
    float cloudNoise = fbm(cloudCoord);
    float cloudBand = smoothstep(0.49, 0.76, cloudNoise);
    float cloudShadow = smoothstep(0.51, 0.78, fbm(cloudCoord - vec3(0.09, 0.04, 0.05)));

    vec3 deepOcean = vec3(0.028, 0.068, 0.132);
    vec3 landTone = vec3(0.11, 0.165, 0.215);
    vec3 ridgeTone = vec3(0.24, 0.28, 0.32);
    vec3 cloudTone = vec3(0.84, 0.90, 0.96);

    vec3 albedo = mix(deepOcean, landTone, continentMask);
    albedo = mix(albedo, ridgeTone, ridgeMask * 0.55);
    albedo *= 1.0 - cloudShadow * 0.22;
    albedo = mix(albedo, cloudTone, cloudBand * 0.68);

    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 46.0) * (1.0 - continentMask) * (1.0 - cloudBand * 0.85);

    // Subtle nightside orbital sensor pings across darkened continents
    float nightMask = 1.0 - smoothstep(-0.18, 0.12, rawSun);
    float pingField = smoothstep(0.73, 0.88, fbm(surfCoord * 7.8));
    vec3 nightSide = vec3(0.012, 0.019, 0.034) + vec3(0.68, 0.54, 0.36) * pingField * continentMask * nightMask * 0.38;

    vec3 litSurface = mix(nightSide, albedo * (0.24 + diffuse * 0.88), diffuse);

    float terminator = exp(-pow((rawSun + 0.04) * 8.0, 2.0));
    litSurface += vec3(0.55, 0.39, 0.24) * terminator * 0.26;
    litSurface += vec3(0.95, 0.86, 0.72) * spec * diffuse * 0.34;

    float fresnel = pow(1.0 - NdotV, 4.4);
    float limbSunFactor = smoothstep(-0.35, 0.45, rawSun);
    vec3 limbColor = mix(vec3(0.57, 0.85, 0.95), vec3(0.86, 0.73, 0.54), terminator);
    litSurface += limbColor * fresnel * (0.18 + limbSunFactor * 1.18);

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
    vec3 solarCol = vec3(0.88, 0.76, 0.58);
    vec3 scatter = mix(ionCol, solarCol, pow(sunFacing, 1.8) * 0.58);

    float alpha = (rim * 0.32 + edgeFade * 0.52) * (0.18 + sunFacing * 0.82) * uOpacity;
    gl_FragColor = vec4(scatter, alpha);
  }
`;

// Schwarzschild Photon Ring & Keplerian Accretion Disk (restrained luminance)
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

    float swirl = angle + 2.4 / max(r, 0.25) - uTime * 0.95;
    float filaments = fbm(vec3(cos(swirl) * 2.6, sin(swirl) * 2.6, r * 6.5 - uTime * 0.18));
    float fineRings = 0.68 + 0.32 * sin(r * 40.0 + filaments * 2.8);

    float innerEdge = smoothstep(0.36, 0.41, r);
    float outerFade = 1.0 - smoothstep(0.48, 0.95, r);
    float photonRing = exp(-pow((r - 0.395) * 20.0, 2.0)) * 0.78;
    float intensity = innerEdge * outerFade * (0.42 + 0.54 * filaments) * fineRings + photonRing;

    float doppler = 0.86 + 0.24 * clamp(-p.x / max(r, 0.01), -1.0, 1.0);

    vec3 coreWhiteGold = vec3(0.92, 0.86, 0.75);
    vec3 champagne = vec3(0.77, 0.65, 0.48);
    vec3 deepEmber = vec3(0.30, 0.20, 0.12);

    vec3 color = mix(coreWhiteGold, champagne, smoothstep(0.0, 0.42, radialNorm));
    color = mix(color, deepEmber, smoothstep(0.38, 0.92, radialNorm));
    color *= doppler * intensity * 0.94;

    float alpha = clamp(intensity * uOpacity * 0.74, 0.0, 0.68);
    gl_FragColor = vec4(color, alpha);
  }
`;

function smoothBlend(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

export function CosmicBackground() {
  const {
    cameraProgressRef,
    scrollVelocityRef,
    scrollTravelRef,
    pointerRef,
    reducedMotion,
    activeProjectId,
    registerFrameTick,
  } = useOrbitalStage();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeProjectRef = useRef<ProjectEntry['id']>(activeProjectId);
  activeProjectRef.current = activeProjectId;
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const demandRenderRef = useRef<(() => void) | null>(null);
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
    let isDisposed = false;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isSmallInitial = width < 768;
    let maxDpr = isSmallInitial ? 1.25 : 1.5;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, maxDpr);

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
      setWebglActive(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 180);
    camera.position.set(...CAMERA_POSES[0].pos);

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

    const sunDirection = new THREE.Vector3(0.55, 0.58, -0.6).normalize();

    // 1. Background stratified void plane (#05070B -> #07111E -> #0C1825)
    const voidGeo = new THREE.PlaneGeometry(2, 2);
    const voidMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uNebulaLift: { value: 0 },
        uResolution: { value: new THREE.Vector2(width * pixelRatio, height * pixelRatio) },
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

    // 2. Soft 3D atmospheric nebula planes (Stage 02 About ascent & Stage 05 open deep field)
    const nebulaGroup = new THREE.Group();
    scene.add(nebulaGroup);

    const nebulaGeo = new THREE.PlaneGeometry(28, 16);
    const nebulaMatA = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uTintA: { value: new THREE.Color(0x0c1825) },
        uTintB: { value: new THREE.Color(0x284b66) },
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
        uTintA: { value: new THREE.Color(0x07111e) },
        uTintB: { value: new THREE.Color(0x3a2e22) },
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
    const planetGroup = new THREE.Group();
    planetGroup.position.set(6.5, -0.35, -7.2);
    scene.add(planetGroup);

    const planetGeo = new THREE.SphereGeometry(3.3, 64, 64);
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

    const atmoGeo = new THREE.SphereGeometry(3.52, 56, 56);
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

    // 4. Subtle Orbital Trajectory Rings & Stage 03 Archive Wireframe Guides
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

    const outerRing = createOrbitRing(7.4, 0xc6a77b, 0.24);
    const innerRing = createOrbitRing(5.5, 0x91d8f2, 0.18);
    const meridianRing = createOrbitRing(6.3, 0xcbd5df, 0.14);
    meridianRing.mesh.rotation.set(0.38, 0.52, 0.22);
    orbitGroup.add(outerRing.mesh);
    orbitGroup.add(innerRing.mesh);
    orbitGroup.add(meridianRing.mesh);

    const archiveGroup = new THREE.Group();
    archiveGroup.position.set(2.4, 0.2, -2.0);
    scene.add(archiveGroup);

    const archiveRingGeo = new THREE.TorusGeometry(2.15, 0.008, 10, 96);
    const archiveRingMat = new THREE.MeshBasicMaterial({
      color: 0x91d8f2,
      transparent: true,
      opacity: 0,
    });
    const archiveRingMesh = new THREE.Mesh(archiveRingGeo, archiveRingMat);
    archiveRingMesh.rotation.set(0.95, 0.35, 0.15);
    archiveGroup.add(archiveRingMesh);

    // 5. Stage 04 Schwarzschild Singularity + Accretion Disk (strictly clear of left ledger)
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

    // 6. Unified Three-Depth Particle Universe + Filaments + Constellations
    const particleUniverse: ParticleUniverseController = createParticleUniverse(
      isSmallInitial,
      pixelRatio,
    );
    scene.add(particleUniverse.group);

    // Interactive subtle pointer damping (desktop non-reduced-motion only)
    const smoothedPointer = new THREE.Vector2(0, 0);
    let smoothedPointerActive = 0;

    const currentLook = new THREE.Vector3(...CAMERA_POSES[0].look);
    const tempTargetPos = new THREE.Vector3();
    const tempTargetLook = new THREE.Vector3();
    const splinePos = new THREE.Vector3();
    const splineLook = new THREE.Vector3();

    let curProjRotY = PROJECT_SPATIAL_CONFIG.aura.ringRotY;
    let curProjTiltZ = PROJECT_SPATIAL_CONFIG.aura.ringTiltZ;
    let curProjCamBiasX = PROJECT_SPATIAL_CONFIG.aura.camBiasX;
    let curProjCamBiasY = PROJECT_SPATIAL_CONFIG.aura.camBiasY;
    const curProjColor = new THREE.Color(...PROJECT_SPATIAL_CONFIG.aura.accent);
    const targetProjColor = new THREE.Color(...PROJECT_SPATIAL_CONFIG.aura.accent);
    const cChampagne = new THREE.Color(0xc6a77b);

    // Rolling frame-budget adaptation
    let frameSampleCount = 0;
    let frameSampleTotalMs = 0;
    let qualityScale = 1.0;

    const applySceneState = (progress: number, elapsed: number, dt: number) => {
      const norm = Math.max(0, Math.min(1, progress));
      const stageFloat = norm * (CAMERA_POSES.length - 1);
      const segIndex = Math.min(CAMERA_POSES.length - 2, Math.floor(stageFloat));
      const segFrac = stageFloat - segIndex;
      const smoothFrac = segFrac * segFrac * (3 - 2 * segFrac);

      const poseA = CAMERA_POSES[segIndex];
      const poseB = CAMERA_POSES[segIndex + 1];

      posSpline.getPoint(norm, splinePos);
      lookSpline.getPoint(norm, splineLook);

      const projCfg = PROJECT_SPATIAL_CONFIG[activeProjectRef.current] ?? PROJECT_SPATIAL_CONFIG.aura;
      const projWeight =
        smoothBlend(0.18, 0.30, norm) * (1.0 - smoothBlend(0.40, 0.52, norm));
      const isReduced = reducedMotionRef.current;
      const camSmoothing = isReduced ? 1.0 : 1 - Math.exp(-dt * 9.0);
      const pFade = isReduced ? 1.0 : 1 - Math.exp(-dt * 7.5);
      const ambientX = isReduced ? 0 : Math.sin(elapsed * 0.34) * 0.16;
      const ambientY = isReduced ? 0 : Math.cos(elapsed * 0.26) * 0.11;
      const ambientLookX = isReduced ? 0 : Math.cos(elapsed * 0.29) * 0.06;
      const ambientLookY = isReduced ? 0 : Math.sin(elapsed * 0.21) * 0.04;

      const ptr = pointerRef.current;
      const targetPtrX = isReduced ? 0 : ptr.nx;
      const targetPtrY = isReduced ? 0 : ptr.ny;
      const targetPtrActive = isReduced ? 0 : ptr.active;
      smoothedPointer.x = THREE.MathUtils.lerp(smoothedPointer.x, targetPtrX, pFade);
      smoothedPointer.y = THREE.MathUtils.lerp(smoothedPointer.y, targetPtrY, pFade);
      smoothedPointerActive = THREE.MathUtils.lerp(smoothedPointerActive, targetPtrActive, pFade);

      curProjRotY = THREE.MathUtils.lerp(curProjRotY, projCfg.ringRotY, camSmoothing);
      curProjTiltZ = THREE.MathUtils.lerp(curProjTiltZ, projCfg.ringTiltZ, camSmoothing);
      curProjCamBiasX = THREE.MathUtils.lerp(curProjCamBiasX, projCfg.camBiasX, camSmoothing);
      curProjCamBiasY = THREE.MathUtils.lerp(curProjCamBiasY, projCfg.camBiasY, camSmoothing);
      targetProjColor.setRGB(...projCfg.accent);
      curProjColor.lerp(targetProjColor, camSmoothing);

      const heroApproachZ =
        (1.0 - smoothBlend(0.0, 0.14, norm)) * -0.45 * smoothBlend(0.0, 0.10, norm);

      tempTargetPos.set(
        splinePos.x + ambientX + smoothedPointer.x * 0.28 * smoothedPointerActive + curProjCamBiasX * projWeight,
        splinePos.y + ambientY + smoothedPointer.y * 0.18 * smoothedPointerActive + curProjCamBiasY * projWeight,
        splinePos.z + heroApproachZ,
      );
      tempTargetLook.set(
        splineLook.x + ambientLookX + smoothedPointer.x * 0.10 * smoothedPointerActive + curProjCamBiasX * 0.42 * projWeight,
        splineLook.y + ambientLookY + smoothedPointer.y * 0.06 * smoothedPointerActive,
        splineLook.z,
      );

      camera.position.lerp(tempTargetPos, camSmoothing);
      currentLook.lerp(tempTargetLook, camSmoothing);
      camera.lookAt(currentLook);

      const targetBank = THREE.MathUtils.lerp(poseA.bank, poseB.bank, smoothFrac);
      camera.rotation.z += targetBank;

      const targetFov = THREE.MathUtils.lerp(poseA.fov, poseB.fov, smoothFrac);
      if (Math.abs(camera.fov - targetFov) > 0.01) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, camSmoothing);
        camera.updateProjectionMatrix();
      }

      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const isNarrow = w < 768;

      // Planet visibility: Stage 01 Hero (right-aligned) -> fades cleanly before Stage 02 About copy ->
      // rises again in Stage 07 Contact as a bottom-horizon orbital dawn below the form.
      const heroPresence = 1.0 - smoothBlend(0.06, 0.155, norm);
      const finalePresence = smoothBlend(0.84, 0.97, norm);
      const mobilePlanetDim = isNarrow ? 0.56 : 1.0;
      const planetVis = Math.max(heroPresence, finalePresence) * mobilePlanetDim;

      const finalePlacementT = smoothBlend(0.55, 0.85, norm);
      const heroPlanetX = isNarrow ? 3.2 : 6.5;
      const heroPlanetY = isNarrow ? -2.9 : -0.35;
      const heroPlanetZ = isNarrow ? -9.5 : -7.2;

      const finalePlanetX = isNarrow ? 1.4 : 2.35;
      const finalePlanetY = isNarrow ? -10.5 : -10.25;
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
      planetMesh.rotation.y = elapsed * 0.048 + norm * 0.65;

      const angleShift = smoothBlend(0.75, 1.0, norm);
      const idleSunDrift = isReduced ? 0 : Math.sin(elapsed * 0.32) * 0.06;
      sunDirection
        .set(
          THREE.MathUtils.lerp(0.55 + idleSunDrift, -0.18, angleShift),
          THREE.MathUtils.lerp(0.58 + idleSunDrift * 0.5, 0.36, angleShift),
          THREE.MathUtils.lerp(-0.6, -0.9, angleShift),
        )
        .normalize();

      // Stage 02, Stage 05 & Stage 06 warm zenith atmospheric curtains
      const nebulaStage02 =
        smoothBlend(0.08, 0.17, norm) * (1.0 - smoothBlend(0.24, 0.36, norm));
      const nebulaStage05 =
        smoothBlend(0.56, 0.67, norm) * (1.0 - smoothBlend(0.76, 0.88, norm));
      const nebulaStage06 =
        smoothBlend(0.72, 0.83, norm) * (1.0 - smoothBlend(0.89, 0.98, norm));
      const nebulaVis = Math.max(nebulaStage02, nebulaStage05 * 0.84, nebulaStage06 * 0.68) * (isNarrow ? 0.65 : 1.0);
      nebulaGroup.visible = nebulaVis > 0.01;
      nebulaMatA.uniforms.uOpacity.value = nebulaVis * 0.48;
      nebulaMatB.uniforms.uOpacity.value = nebulaVis * 0.38;
      nebulaMatA.uniforms.uTime.value = elapsed;
      nebulaMatB.uniforms.uTime.value = elapsed;
      voidMat.uniforms.uNebulaLift.value = nebulaVis;

      // Orbital trajectory rings fade out cleanly before Stage 04 Black Hole singularity
      const orbitVis = Math.max(1.0 - smoothBlend(0.32, 0.44, norm), finalePresence * 0.42);
      orbitGroup.visible = orbitVis > 0.01;
      outerRing.mat.opacity = 0.25 * orbitVis;
      innerRing.mat.opacity = 0.20 * orbitVis;
      meridianRing.mat.opacity = 0.15 * orbitVis;
      outerRing.mat.color.copy(curProjColor).lerp(cChampagne, 1.0 - projWeight * 0.7);
      orbitGroup.rotation.z = -0.24 + norm * 0.42 + curProjTiltZ * projWeight * 0.5;
      orbitGroup.rotation.y = 0.18 + elapsed * 0.025 + curProjRotY * projWeight * 0.45;

      const archiveVis = projWeight * (isNarrow ? 0.26 : 0.48);
      archiveGroup.visible = archiveVis > 0.01;
      archiveRingMat.opacity = archiveVis * 0.22;
      archiveRingMat.color.copy(curProjColor);
      archiveGroup.rotation.y = curProjRotY + elapsed * 0.14;
      archiveGroup.rotation.z = curProjTiltZ * 0.6;

      // Stage 04 Black Hole Singularity (strictly clear of left-hand Experience ledger)
      const bhIn = smoothBlend(0.39, 0.5, norm);
      const bhOut = 1.0 - smoothBlend(0.58, 0.68, norm);
      const bhVis = bhIn * bhOut * (isNarrow ? 0.32 : 0.9);
      blackHoleGroup.visible = bhVis > 0.01;
      blackHoleGroup.scale.setScalar(isNarrow ? 0.52 : 0.88);
      blackHoleGroup.position.set(isNarrow ? 3.4 : 7.0, isNarrow ? -3.1 : 0.35, isNarrow ? -9.5 : -8.2);
      coreMat.opacity = bhVis;
      diskMat.uniforms.uOpacity.value = bhVis;
      diskPrimary.rotation.z = elapsed * 0.32;
      diskLensed.rotation.z = -elapsed * 0.24;

      voidMat.uniforms.uTime.value = elapsed;
      voidMat.uniforms.uScroll.value = norm;
      planetMat.uniforms.uTime.value = elapsed;
      diskMat.uniforms.uTime.value = elapsed;

      // Synchronized continuous Particle Universe update
      particleUniverse.update({
        time: elapsed,
        scrollProgress: norm,
        scrollVelocity: isReduced ? 0 : scrollVelocityRef.current,
        scrollTravel: scrollTravelRef.current,
        pointerNdcX: smoothedPointer.x,
        pointerNdcY: smoothedPointer.y,
        pointerActive: smoothedPointerActive,
        aspect: w / Math.max(1, h),
        pixelRatio,
        isNarrow,
        reducedMotion: isReduced,
        projectBiasX: curProjCamBiasX,
        projectBiasY: curProjCamBiasY,
        projectAccent: curProjColor,
        qualityScale,
      });
    };

    const renderNow = (dt: number, elapsed: number) => {
      if (isDisposed || document.hidden) return;
      applySceneState(cameraProgressRef.current, elapsed, dt || 1 / 60);
      renderer.render(scene, camera);

      // Measure frame delta and adapt DPR cleanly if hardware is under load
      if (!reducedMotionRef.current && dt > 0) {
        frameSampleCount += 1;
        frameSampleTotalMs += dt * 1000;
        if (frameSampleCount >= 60) {
          const avgMs = frameSampleTotalMs / frameSampleCount;
          frameSampleCount = 0;
          frameSampleTotalMs = 0;

          if (avgMs > 24 && maxDpr > 1.0) {
            maxDpr = maxDpr > 1.2 ? 1.15 : 1.0;
            qualityScale = Math.max(0.75, qualityScale - 0.15);
            const w = container.clientWidth || window.innerWidth;
            const h = container.clientHeight || window.innerHeight;
            pixelRatio = Math.min(window.devicePixelRatio || 1, maxDpr);
            renderer.setPixelRatio(pixelRatio);
            renderer.setSize(w, h);
            voidMat.uniforms.uResolution.value.set(w * pixelRatio, h * pixelRatio);
          }
        }
      }
    };

    demandRenderRef.current = () => {
      if (isDisposed) return;
      applySceneState(cameraProgressRef.current, 0, 1);
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      if (isDisposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, maxDpr);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(w, h);
      voidMat.uniforms.uResolution.value.set(w * pixelRatio, h * pixelRatio);
      if (reducedMotionRef.current) {
        demandRenderRef.current?.();
      }
    };
    window.addEventListener('resize', handleResize);

    // Synchronous initial paint before first ticker step
    applySceneState(cameraProgressRef.current, 0, 1);
    renderer.render(scene, camera);

    // Subscribe to single unified GSAP ticker owned by ScrollMotionController
    const unsubscribeTick = registerFrameTick((dt, elapsed) => {
      if (reducedMotionRef.current) {
        demandRenderRef.current?.();
        return;
      }
      renderNow(dt, elapsed);
    });

    return () => {
      isDisposed = true;
      demandRenderRef.current = null;
      unsubscribeTick();
      window.removeEventListener('resize', handleResize);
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
      meridianRing.geo.dispose();
      meridianRing.mat.dispose();
      archiveRingGeo.dispose();
      archiveRingMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      diskGeo.dispose();
      diskMat.dispose();
      particleUniverse.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    cameraProgressRef,
    scrollVelocityRef,
    scrollTravelRef,
    pointerRef,
    registerFrameTick,
  ]);

  // Re-render immediately in reduced-motion mode when project selection or motion mode changes
  useEffect(() => {
    if (reducedMotion) {
      demandRenderRef.current?.();
    }
  }, [reducedMotion, activeProjectId]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="cosmic-canvas-container"
      className={`fixed inset-0 z-0 pointer-events-none ${webglActive ? '' : 'cosmic-poster'}`}
    />
  );
}
