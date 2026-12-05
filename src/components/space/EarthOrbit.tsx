import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SHADER_SIMPLEX_NOISE, type SpaceTelemetryRef } from './spaceState';
import { useSafeTexture } from './useSafeTexture';

interface EarthOrbitProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
}

const EARTH_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAGMENT = /* glsl */ `
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform float uHasDay;
  uniform float uHasNight;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  ${SHADER_SIMPLEX_NOISE}

  void main() {
    vec3 dayColor;
    if (uHasDay > 0.5) {
      dayColor = texture2D(uDayMap, vUv).rgb;
    } else {
      float continent = smoothstep(-0.08, 0.24, fbm3(vObjectPos * 3.1));
      vec3 ocean = vec3(0.05, 0.08, 0.14);
      vec3 land = vec3(0.20, 0.24, 0.29);
      dayColor = mix(ocean, land, continent);
    }

    // Restrained ~22% desaturation so oceans and clouds match slate-silver void
    float luma = dot(dayColor, vec3(0.299, 0.587, 0.114));
    dayColor = mix(dayColor, vec3(luma), 0.22);

    vec3 nightLights;
    if (uHasNight > 0.5) {
      nightLights = texture2D(uNightMap, vUv).rgb;
    } else {
      float cityMask = smoothstep(0.32, 0.65, fbm3(vObjectPos * 14.0)) * smoothstep(0.02, 0.2, fbm3(vObjectPos * 3.1));
      nightLights = vec3(0.92, 0.78, 0.54) * cityMask * 0.45;
    }

    vec3 n = normalize(vWorldNormal);
    vec3 s = normalize(uSunDir);
    float ndl = dot(n, s);
    float sunFactor = smoothstep(-0.18, 0.28, ndl);

    // Dramatic day-to-night crescent terminator with deep void night hemisphere
    vec3 litDay = dayColor * (0.04 + 1.02 * sunFactor);
    vec3 darkSide = vec3(0.002, 0.003, 0.006);
    vec3 color = mix(darkSide, litDay, sunFactor);
    color += nightLights * (1.0 - sunFactor) * 1.95;

    // Crisp atmospheric silver-slate limb glow on sunlit edge
    float rim = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.4);
    color += vec3(0.72, 0.80, 0.92) * rim * (0.04 + 0.44 * sunFactor);

    // Subtle transit depth breathing during inter-sector flight without obscuring planet
    float fogBreath = clamp((uFogDensity - 0.012) * 18.0, 0.0, 0.28);
    color = mix(color, vec3(0.0018, 0.0022, 0.0032), fogBreath);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const CLOUDS_FRAGMENT = /* glsl */ `
  uniform sampler2D uCloudMap;
  uniform float uHasClouds;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${SHADER_SIMPLEX_NOISE}

  void main() {
    float alpha = uHasClouds > 0.5
      ? texture2D(uCloudMap, vUv).r
      : smoothstep(0.15, 0.58, fbm3(vObjectPos * 4.5));

    float sunFactor = smoothstep(-0.16, 0.34, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 cloudTone = vec3(0.84, 0.89, 0.96) * (0.03 + 0.95 * sunFactor);
    gl_FragColor = vec4(cloudTone, alpha * 0.36 * sunFactor);
  }
`;

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    vViewNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  uniform vec3 uSunDir;
  varying vec3 vViewNormal;
  varying vec3 vWorldNormal;
  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.6);
    float sunWrap = smoothstep(-0.35, 0.35, dot(normalize(vWorldNormal), normalize(uSunDir)));
    vec3 halo = vec3(0.66, 0.74, 0.84) * 0.42;
    gl_FragColor = vec4(halo, fresnel * (0.12 + 0.88 * sunWrap));
  }
`;

export function EarthOrbit({ telemetryRef, reducedMotion }: EarthOrbitProps) {
  const planetRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  const dayMap = useSafeTexture('/textures/earth_day.jpg', { srgb: true });
  const nightMap = useSafeTexture('/textures/earth_night.jpg', { srgb: true });
  const cloudMap = useSafeTexture('/textures/earth_clouds.jpg', { srgb: false });

  const fallbackTex = useMemo(() => {
    const data = new Uint8Array([0, 0, 0, 255]);
    const tex = new THREE.DataTexture(data, 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Left-backwards directional sun illuminates left horizon brightly while revealing city lights on the right night hemisphere
  const sunDirection = useMemo(() => new THREE.Vector3(-0.92, 0.28, -0.26).normalize(), []);

  const earthUniforms = useMemo(
    () => ({
      uDayMap: { value: fallbackTex as THREE.Texture },
      uNightMap: { value: fallbackTex as THREE.Texture },
      uHasDay: { value: 0 },
      uHasNight: { value: 0 },
      uFogDensity: { value: 0.012 },
      uSunDir: { value: sunDirection },
    }),
    [fallbackTex, sunDirection]
  );

  const cloudUniforms = useMemo(
    () => ({
      uCloudMap: { value: fallbackTex as THREE.Texture },
      uHasClouds: { value: 0 },
      uSunDir: { value: sunDirection },
    }),
    [fallbackTex, sunDirection]
  );

  const atmoUniforms = useMemo(() => ({ uSunDir: { value: sunDirection } }), [sunDirection]);

  useEffect(() => {
    earthUniforms.uDayMap.value = dayMap ?? fallbackTex;
    earthUniforms.uHasDay.value = dayMap ? 1 : 0;
  }, [dayMap, fallbackTex, earthUniforms]);

  useEffect(() => {
    earthUniforms.uNightMap.value = nightMap ?? fallbackTex;
    earthUniforms.uHasNight.value = nightMap ? 1 : 0;
  }, [nightMap, fallbackTex, earthUniforms]);

  useEffect(() => {
    cloudUniforms.uCloudMap.value = cloudMap ?? fallbackTex;
    cloudUniforms.uHasClouds.value = cloudMap ? 1 : 0;
  }, [cloudMap, fallbackTex, cloudUniforms]);

  const orbitalLine = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * 2.86, Math.sin(a) * 2.86, 0));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: '#94A3B8',
      transparent: true,
      opacity: 0.14,
    });
    const line = new THREE.Line(geo, mat);
    line.rotation.set(0.12, -0.18, 0.2);
    return line;
  }, []);

  useEffect(() => {
    return () => {
      orbitalLine.geometry.dispose();
      (orbitalLine.material as THREE.Material).dispose();
      fallbackTex.dispose();
    };
  }, [orbitalLine, fallbackTex]);

  useFrame((_, delta) => {
    earthUniforms.uFogDensity.value = telemetryRef.current.fogDensity;
    if (reducedMotion) return;
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.016;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.021;
    }
  });

  return (
    <group position={[3.06, -0.46, -0.45]}>
      {/* Earth Globe tilted so sunlit crescent hugs left limb and European/Middle-East city lights glow in right night side */}
      <mesh ref={planetRef} rotation={[0.28, -0.18, -0.18]}>
        <sphereGeometry args={[2.52, 72, 72]} />
        <shaderMaterial
          uniforms={earthUniforms}
          vertexShader={EARTH_VERTEX}
          fragmentShader={EARTH_FRAGMENT}
        />
      </mesh>

      {/* Atmospheric Cloud Shell */}
      <mesh ref={cloudsRef} rotation={[0.28, -0.14, -0.18]}>
        <sphereGeometry args={[2.542, 64, 64]} />
        <shaderMaterial
          uniforms={cloudUniforms}
          vertexShader={EARTH_VERTEX}
          fragmentShader={CLOUDS_FRAGMENT}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* BackSide Fresnel Atmospheric Shell (1.028x) */}
      <mesh scale={1.028}>
        <sphereGeometry args={[2.52, 64, 64]} />
        <shaderMaterial
          uniforms={atmoUniforms}
          vertexShader={ATMOSPHERE_VERTEX}
          fragmentShader={ATMOSPHERE_FRAGMENT}
          side={THREE.BackSide}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <primitive object={orbitalLine} />
    </group>
  );
}
