import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { MutableRefObject } from 'react';

interface CosmicBackgroundProps {
  progressRef: MutableRefObject<number>;
}

const CAMERA_POSES = [
  { position: [2, 0, 24], target: [4, -2, -18], fov: 46 },        // 0: Intro
  { position: [8, 4, 20], target: [13, 0, -24], fov: 44 },        // 1: About
  { position: [16, 1, 17], target: [20, -2, -31], fov: 42 },      // 2: Engineering Focus
  { position: [-4, 5, 19], target: [-8, 1, -35], fov: 40 },       // 3: Projects
  { position: [7, 0, 16], target: [8, -3, -38], fov: 38 },        // 4: Experience
  { position: [13, 4, 19], target: [15, 1, -43], fov: 42 },       // 5: Skills
  { position: [-2, -7, 21], target: [1, -13, -38], fov: 48 },     // 6: Recognition
  { position: [-8, -3, 22], target: [-12, -8, -40], fov: 50 },    // 7: Contact
] as const;

const nebulaVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const nebulaFragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uStage;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p, int octaves) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 6; i++) {
      if (i >= octaves) break;
      value += amplitude * noise(p);
      p = p * 2.03 + 13.7;
      amplitude *= 0.5;
    }
    return value;
  }

  float fbmRidged(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      float n = abs(noise(p));
      n = 1.0 - n;
      n = n * n;
      value += amplitude * n;
      p = p * 2.03 + 13.7;
      amplitude *= 0.5;
    }
    return value;
  }

  // 3D noise for volumetric nebula
  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash3(i), hash3(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm3(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise3(p);
      p = p * 2.03 + vec3(13.7, 7.3, 5.1);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 uv2 = uv * 2.0 - 1.0;
    
    // Multi-layer nebula with ridged noise for filamentary structure
    float clouds1 = fbm(uv * vec2(6.0, 4.0) + vec2(uTime * 0.006, uStage * 0.08), 5);
    float clouds2 = fbmRidged(uv * vec2(12.0, 8.0) + vec2(uTime * 0.004, uStage * 0.12));
    float clouds3 = fbm(uv * vec2(3.0, 2.0) + vec2(uTime * 0.01, uStage * 0.05), 4);
    
    // Volumetric 3D noise for depth
    float volumetric = fbm3(vec3(uv * 4.0, uTime * 0.003 + uStage * 0.02));
    
    // Galactic center glow
    float galacticCenter = exp(-length(uv - vec2(0.35, 0.55)) * 3.5);
    
    // Spiral arm structures
    float angle = atan(uv2.y, uv2.x);
    float radius = length(uv2);
    float spiral = sin(radius * 18.0 - angle * 3.0 + uTime * 0.02) * 0.5 + 0.5;
    float spiralMask = smoothstep(0.3, 0.8, radius) * spiral * 0.3;
    
    // Color composition - palette aligned
    vec3 deepSpace = vec3(0.027, 0.051, 0.114);       // #07111C / #091827
    vec3 cyanGlow = vec3(0.569, 0.847, 0.949);        // #91D8F2 glacier cyan
    vec3 silverGlow = vec3(0.776, 0.831, 0.882);      // #C6D4E1 silver
    vec3 warmGlow = vec3(0.776, 0.655, 0.482);        // #C6A77B champagne
    vec3 champagneGlow = vec3(0.85, 0.72, 0.55);
    
    vec3 color = deepSpace;
    color += cyanGlow * clouds1 * 0.5;
    color += silverGlow * clouds2 * 0.35;
    color += warmGlow * clouds3 * 0.2;
    color += champagneGlow * galacticCenter * 0.35;
    color += cyanGlow * spiralMask * 0.3;
    color += vec3(0.1, 0.15, 0.2) * volumetric * 0.4;
    
    // Vignette
    float vignette = 1.0 - length(uv2) * 0.45;
    color *= vignette;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

const planetVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewDirection;
  varying vec2 vUv;
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vViewDirection = normalize(-viewPosition.xyz);
    vUv = uv;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const planetFragmentShader = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vViewDirection;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uOpacity;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash(i), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec3(13.7, 7.3, 5.1);
      amplitude *= 0.5;
    }
    return value;
  }

  float fbmRidged(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      float n = abs(noise(p));
      n = 1.0 - n;
      n = n * n;
      value += amplitude * n;
      p = p * 2.03 + vec3(13.7, 7.3, 5.1);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 light = normalize(vec3(0.48, 0.68, 0.55));
    
    // Multi-layer surface detail
    float terrain = fbm(vPosition * 8.0 + vec3(0.0, uTime * 0.0005, 0.0));
    float terrainDetail = fbmRidged(vPosition * 24.0 + vec3(uTime * 0.001, 0.0, 0.0));
    float clouds = fbm(vPosition * 18.0 + vec3(0.0, uTime * 0.002, 0.0));
    float cloudDetail = fbmRidged(vPosition * 36.0 + vec3(0.0, uTime * 0.003, 0.0));
    
    // Palette-aligned colors
    vec3 deepSpace = vec3(0.027, 0.051, 0.114);       // #07111C
    vec3 midnight = vec3(0.035, 0.07, 0.15);          // #091827
    vec3 sapphire = vec3(0.055, 0.098, 0.20);
    vec3 glacierCyan = vec3(0.569, 0.847, 0.949);     // #91D8F2
    vec3 silver = vec3(0.776, 0.831, 0.882);          // #C6D4E1
    vec3 champagne = vec3(0.776, 0.655, 0.482);       // #C6A77B
    
    float diffuse = max(dot(normal, light), 0.0);
    
    // Surface with terrain variation
    vec3 surface = mix(midnight, sapphire, smoothstep(0.0, 0.85, diffuse));
    surface = mix(surface, glacierCyan * 0.3, terrain * 0.15);
    surface = mix(surface, silver * 0.2, terrainDetail * 0.08);
    
    // Cloud layer
    vec3 cloudColor = mix(vec3(0.05, 0.08, 0.15), silver * 0.4, smoothstep(0.3, 0.7, clouds));
    cloudColor = mix(cloudColor, champagne * 0.3, cloudDetail * 0.15);
    float cloudMask = smoothstep(0.4, 0.8, clouds) * (1.0 - smoothstep(0.7, 1.0, clouds));
    
    surface = mix(surface, cloudColor, cloudMask * 0.6);
    
    float fresnel = pow(1.0 - max(dot(normal, normalize(vViewDirection)), 0.0), 3.0);
    float sunArc = pow(max(dot(normal, normalize(vec3(0.52, 0.72, 0.48))), 0.0), 16.0);
    vec3 rim = mix(glacierCyan * 0.5, silver, smoothstep(0.18, 0.9, fresnel));
    rim = mix(rim, champagne, sunArc * 0.68);
    vec3 color = surface * (0.74 + diffuse * 0.26) + rim * fresnel * 0.72;
    
    gl_FragColor = vec4(color, uOpacity);
  }
`;

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewDirection;
  varying vec3 vPosition;
  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDirection = normalize(-viewPosition.xyz);
    vPosition = position;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const atmosphereFragmentShader = `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewDirection;
  varying vec3 vPosition;
  uniform float uTime;
  uniform float uOpacity;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash(i), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec3(13.7, 7.3, 5.1);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 normal = normalize(vNormal);
    float facing = max(dot(normal, normalize(vViewDirection)), 0.0);
    float rim = pow(1.0 - facing, 2.5);
    float sunArc = pow(max(dot(normal, normalize(vec3(0.52, 0.72, 0.48))), 0.0), 14.0);
    
    // Atmospheric turbulence
    float turb = fbm(vPosition * 6.0 + vec3(uTime * 0.001, 0.0, 0.0));
    
    vec3 glacierCyan = vec3(0.569, 0.847, 0.949);     // #91D8F2
    vec3 silver = vec3(0.776, 0.831, 0.882);          // #C6D4E1
    vec3 champagne = vec3(0.776, 0.655, 0.482);       // #C6A77B
    
    vec3 color = mix(glacierCyan * 0.6, silver, smoothstep(0.12, 0.92, rim));
    color = mix(color, champagne, sunArc * 0.68);
    color = mix(color, silver * 1.2, turb * 0.15);
    
    float alpha = rim * (0.14 + sunArc * 0.18) * (1.0 + turb * 0.2) * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;

const diskVertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const diskFragmentShader = `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float uTime;
  uniform float uOpacity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + 13.7;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float radius = length(centered) * 2.0;
    float angle = atan(centered.y, centered.x);
    
    // Accretion disk shape with inner/outer edges
    float outerEdge = smoothstep(1.02, 0.76, radius);
    float innerEdge = smoothstep(0.40, 0.52, radius);
    float edge = outerEdge * innerEdge;
    
    // Spiral arm structure
    float spiralAngle = angle + radius * 8.0 - uTime * 0.15;
    float spiral = sin(spiralAngle * 3.0) * 0.5 + 0.5;
    float spiralMask = smoothstep(0.45, 0.95, radius) * spiral * 0.4;
    
    // Turbulence
    float turb = fbm(vec2(radius * 12.0, angle * 4.0 + uTime * 0.05));
    
    // Temperature gradient (hotter inside)
    float temp = 1.0 - smoothstep(0.45, 0.95, radius);
    
    // Palette-aligned colors
    vec3 glacierCyan = vec3(0.569, 0.847, 0.949);     // #91D8F2
    vec3 silver = vec3(0.776, 0.831, 0.882);          // #C6D4E1
    vec3 warm = vec3(0.85, 0.55, 0.35);
    vec3 hot = vec3(1.0, 0.85, 0.6);
    vec3 champagne = vec3(0.776, 0.655, 0.482);       // #C6A77B
    
    vec3 color = mix(glacierCyan * 0.6, silver, temp * 0.5);
    color = mix(color, warm, temp * 0.6);
    color = mix(color, hot, temp * temp * 0.8);
    color = mix(color, champagne, temp * 0.3);
    
    // Apply spiral and turbulence
    color *= 0.7 + spiralMask + turb * 0.2;
    
    // Doppler shift simulation (brighter on approaching side)
    float doppler = 1.0 + sin(angle - uTime * 0.1) * 0.15;
    color *= doppler;
    
    gl_FragColor = vec4(color, edge * 0.5 * uOpacity);
  }
`;

// Particle system for subtle motion
const particleVertexShader = `
  attribute float aSize;
  attribute float aSpeed;
  attribute vec3 aOffset;
  varying float vAlpha;
  varying float vSize;
  uniform float uTime;
  uniform float uProgress;
  void main() {
    vec3 pos = position + aOffset;
    // Slow orbital motion
    float orbitAngle = uTime * aSpeed + aOffset.x * 10.0;
    pos.xz = mat2(cos(orbitAngle), -sin(orbitAngle), sin(orbitAngle), cos(orbitAngle)) * pos.xz;
    // Gentle vertical drift
    pos.y += sin(uTime * 0.5 + aOffset.z * 5.0) * 0.5;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vSize = aSize * (300.0 / -mvPosition.z);
    vAlpha = smoothstep(-50.0, -10.0, mvPosition.z) * smoothstep(-10.0, -50.0, mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = vSize;
  }
`;

const particleFragmentShader = `
  precision highp float;
  varying float vAlpha;
  varying float vSize;
  uniform float uTime;
  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float dist = length(centered) * 2.0;
    float alpha = smoothstep(1.0, 0.0, dist) * vAlpha;
    // Soft glow
    vec3 color = mix(vec3(0.569, 0.847, 0.949), vec3(0.776, 0.831, 0.882), sin(uTime * 0.3 + vSize * 10.0) * 0.5 + 0.5);
    gl_FragColor = vec4(color, alpha * 0.4);
  }
`;

export default function CosmicBackground({ progressRef }: CosmicBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (
      !container ||
      shouldReduceMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let disposed = false;
    let frameId = 0;
    let renderer: import('three').WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const initialize = async () => {
      const THREE = await import('three');
      if (disposed || !container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 500);
      camera.position.fromArray(CAMERA_POSES[0].position);
      camera.lookAt(...CAMERA_POSES[0].target);

      const geometries: import('three').BufferGeometry[] = [];
      const materials: import('three').Material[] = [];

      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: width > 900,
          powerPreference: 'low-power',
        });
      } catch (error) {
        console.warn('Cosmic background is unavailable; using the static backdrop.', error);
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = 'cosmic-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      container.appendChild(renderer.domElement);

      const nebulaGeometry = new THREE.PlaneGeometry(420, 230);
      const nebulaMaterial = new THREE.ShaderMaterial({
        vertexShader: nebulaVertexShader,
        fragmentShader: nebulaFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uStage: { value: 0 },
        },
        depthWrite: false,
        toneMapped: false,
      });
      const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
      nebula.position.set(0, 0, -92);
      scene.add(nebula);
      geometries.push(nebulaGeometry);
      materials.push(nebulaMaterial);

      const starCount = 1800;
      const starPositions = new Float32Array(starCount * 3);
      let seed = 93751;
      const random = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let index = 0; index < starCount; index += 1) {
        const offset = index * 3;
        starPositions[offset] = (random() - 0.5) * 340;
        starPositions[offset + 1] = (random() - 0.5) * 210;
        starPositions[offset + 2] = -180 - random() * 220;
      }
      const starGeometry = new THREE.BufferGeometry();
      starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
      const starMaterial = new THREE.PointsMaterial({
        color: 0xcbd8e6,
        size: 1.55,
        transparent: true,
        opacity: 0.66,
        sizeAttenuation: true,
        depthWrite: false,
      });
      const stars = new THREE.Points(starGeometry, starMaterial);
      scene.add(stars);
      geometries.push(starGeometry);
      materials.push(starMaterial);

      const planetGroup = new THREE.Group();
      planetGroup.position.set(31, -13, -38);
      const planetGeometry = new THREE.SphereGeometry(24, 128, 128);
      const planetMaterial = new THREE.ShaderMaterial({
        vertexShader: planetVertexShader,
        fragmentShader: planetFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      });
      const planet = new THREE.Mesh(planetGeometry, planetMaterial);
      planetGroup.add(planet);
      geometries.push(planetGeometry);
      materials.push(planetMaterial);

      const atmosphereGeometry = new THREE.SphereGeometry(24.8, 112, 112);
      const atmosphereMaterial = new THREE.ShaderMaterial({
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
              uniforms: {
                uTime: { value: 0 },
                uOpacity: { value: 1 },
              },
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        depthWrite: false,
        toneMapped: false,
      });
      planetGroup.add(new THREE.Mesh(atmosphereGeometry, atmosphereMaterial));
      scene.add(planetGroup);
      geometries.push(atmosphereGeometry);
      materials.push(atmosphereMaterial);

      const blackHoleGroup = new THREE.Group();
      blackHoleGroup.position.set(-10, 1, -48);
      const horizonGeometry = new THREE.SphereGeometry(4.1, 64, 64);
      const horizonMaterial = new THREE.MeshBasicMaterial({
        color: 0x020407,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      });
      blackHoleGroup.add(new THREE.Mesh(horizonGeometry, horizonMaterial));
      geometries.push(horizonGeometry);
      materials.push(horizonMaterial);

      const diskGeometry = new THREE.RingGeometry(4.7, 14.5, 192, 6);
      const diskMaterial = new THREE.ShaderMaterial({
        vertexShader: diskVertexShader,
        fragmentShader: diskFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
        },
        transparent: true,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const disk = new THREE.Mesh(diskGeometry, diskMaterial);
      disk.rotation.x = Math.PI * 0.35;
      blackHoleGroup.add(disk);
      scene.add(blackHoleGroup);
      geometries.push(diskGeometry);
      materials.push(diskMaterial);

            // Particle system for subtle ambient motion
            const particleCount = 800;
            const particleGeometry = new THREE.BufferGeometry();
            const particlePositions = new Float32Array(particleCount * 3);
            const particleSizes = new Float32Array(particleCount);
            const particleSpeeds = new Float32Array(particleCount);
            const particleOffsets = new Float32Array(particleCount * 3);
      
            let pSeed = 12345;
            const pRandom = () => {
              pSeed = (pSeed * 16807) % 2147483647;
              return (pSeed - 1) / 2147483646;
            };
      
            for (let i = 0; i < particleCount; i++) {
              const offset = i * 3;
              // Distribute in a torus around the scene
              const radius = 20 + pRandom() * 60;
              const theta = pRandom() * Math.PI * 2;
              const phi = (pRandom() - 0.5) * Math.PI * 0.5;
        
              particlePositions[offset] = radius * Math.cos(theta) * Math.cos(phi);
              particlePositions[offset + 1] = radius * Math.sin(phi);
              particlePositions[offset + 2] = -radius * Math.sin(theta) * Math.cos(phi) - 50;
        
              particleSizes[i] = 0.5 + pRandom() * 1.5;
              particleSpeeds[i] = 0.0001 + pRandom() * 0.0003;
              particleOffsets[offset] = pRandom() * 100;
              particleOffsets[offset + 1] = pRandom() * 100;
              particleOffsets[offset + 2] = pRandom() * 100;
            }
      
            particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
            particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(particleSizes, 1));
            particleGeometry.setAttribute('aSpeed', new THREE.BufferAttribute(particleSpeeds, 1));
            particleGeometry.setAttribute('aOffset', new THREE.BufferAttribute(particleOffsets, 3));
      
            const particleMaterial = new THREE.ShaderMaterial({
              vertexShader: particleVertexShader,
              fragmentShader: particleFragmentShader,
              uniforms: {
                uTime: { value: 0 },
                uProgress: { value: 0 },
              },
              transparent: true,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              toneMapped: false,
            });
      
            const particles = new THREE.Points(particleGeometry, particleMaterial);
            scene.add(particles);
            geometries.push(particleGeometry);
            materials.push(particleMaterial);

      const targetPosition = new THREE.Vector3();
      const targetLookAt = new THREE.Vector3();
      const currentLookAt = new THREE.Vector3(...CAMERA_POSES[0].target);
      const posePositionA = new THREE.Vector3();
      const posePositionB = new THREE.Vector3();
      const poseTargetA = new THREE.Vector3();
      const poseTargetB = new THREE.Vector3();
      const timer = new THREE.Timer();
      timer.connect(document);
      let lastFrameTime = 0;
      let rendering = false;
      const smoothBlend = (value: number) => value * value * (3 - 2 * value);

      const render = (now: number) => {
        frameId = requestAnimationFrame(render);
        if (document.hidden || now - lastFrameTime < 33) return;
        lastFrameTime = now;

        timer.update(now);
        const delta = Math.min(timer.getDelta(), 0.05);
        const normalizedProgress = THREE.MathUtils.clamp(progressRef.current, 0, 1);
        const progress = normalizedProgress * (CAMERA_POSES.length - 1);
        const segment = Math.min(
          CAMERA_POSES.length - 2,
          Math.floor(progress),
        );
        const blend = progress - segment;
        posePositionA.fromArray(CAMERA_POSES[segment].position);
        posePositionB.fromArray(CAMERA_POSES[segment + 1].position);
        poseTargetA.fromArray(CAMERA_POSES[segment].target);
        poseTargetB.fromArray(CAMERA_POSES[segment + 1].target);
        const interpolatedBlend = smoothBlend(blend);
        targetPosition.lerpVectors(posePositionA, posePositionB, interpolatedBlend);
        targetLookAt.lerpVectors(poseTargetA, poseTargetB, interpolatedBlend);

        const smoothing = 1 - Math.exp(-delta * 2.8);
        camera.position.lerp(targetPosition, smoothing);
        currentLookAt.lerp(targetLookAt, smoothing);
        camera.lookAt(currentLookAt);
        const fovA = CAMERA_POSES[segment].fov;
        const fovB = CAMERA_POSES[segment + 1].fov;
        camera.fov = THREE.MathUtils.lerp(fovA, fovB, interpolatedBlend);
        camera.updateProjectionMatrix();
        camera.rotateZ(Math.sin(normalizedProgress * Math.PI * 2) * 0.006);

        const elapsed = timer.getElapsed();
        stars.rotation.y = elapsed * 0.0015;
        planet.rotation.y = elapsed * 0.012;
        const planetOpacity =
          (1 - THREE.MathUtils.smoothstep(normalizedProgress, 0.16, 0.34)) *
          (0.38 + 0.62 * (1 - THREE.MathUtils.smoothstep(normalizedProgress, 0.0, 0.18)));
        const blackHoleOpacity =
          THREE.MathUtils.smoothstep(normalizedProgress, 0.42, 0.54) *
          (1 - THREE.MathUtils.smoothstep(normalizedProgress, 0.76, 0.86));
        nebulaMaterial.uniforms.uTime.value = elapsed;
        nebulaMaterial.uniforms.uStage.value = progress;
        planetMaterial.uniforms.uTime.value = elapsed;
        planetMaterial.uniforms.uOpacity.value = planetOpacity;
              atmosphereMaterial.uniforms.uTime.value = elapsed;
        atmosphereMaterial.uniforms.uOpacity.value = planetOpacity;
        horizonMaterial.opacity = blackHoleOpacity;
        diskMaterial.uniforms.uTime.value = elapsed;
        diskMaterial.uniforms.uOpacity.value = blackHoleOpacity;
              particleMaterial.uniforms.uTime.value = elapsed;
              particleMaterial.uniforms.uProgress.value = normalizedProgress;
        renderer?.render(scene, camera);
      };

      const startRendering = () => {
        if (rendering || document.hidden) return;
        rendering = true;
        frameId = requestAnimationFrame(render);
      };

      const stopRendering = () => {
        rendering = false;
        cancelAnimationFrame(frameId);
      };

      const handleVisibility = () => {
        if (document.hidden) stopRendering();
        else startRendering();
      };

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        stopRendering();
        if (renderer) renderer.domElement.style.opacity = '0';
        console.warn('Cosmic background lost its WebGL context; the static backdrop remains visible.');
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const nextWidth = container.clientWidth;
        const nextHeight = container.clientHeight;
        if (!nextWidth || !nextHeight) return;
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight);
      };

      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      document.addEventListener('visibilitychange', handleVisibility);
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
      startRendering();

      destroyScene = () => {
        stopRendering();
        renderer?.domElement.removeEventListener('webglcontextlost', handleContextLost);
        document.removeEventListener('visibilitychange', handleVisibility);
        timer.dispose();
        resizeObserver?.disconnect();
        geometries.forEach((geometry) => geometry.dispose());
        materials.forEach((material) => material.dispose());
        renderer?.dispose();
        renderer?.forceContextLoss();
        renderer?.domElement.remove();
        renderer = null;
      };
    };

    let destroyScene: (() => void) | undefined;
    void initialize().catch((error: unknown) => {
      if (!disposed) {
        console.warn('Cosmic background failed to initialize; using the static backdrop.', error);
      }
    });

    return () => {
      disposed = true;
      destroyScene?.();
      resizeObserver?.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
        renderer = null;
      }
    };
  }, [progressRef, shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      className="cosmic-background fixed inset-0 z-0"
      aria-hidden="true"
    >
      <div className="cosmic-poster absolute inset-0">
        <span className="cosmic-fallback-planet" />
        <span className="cosmic-fallback-nebula" />
        <span className="cosmic-fallback-stars" />
        <span className="cosmic-fallback-hole" />
      </div>
    </div>
  );
}
