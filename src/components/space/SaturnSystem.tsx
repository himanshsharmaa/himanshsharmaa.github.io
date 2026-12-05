import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SHADER_SIMPLEX_NOISE, type SpaceTelemetryRef } from './spaceState';
import { useSafeTexture } from './useSafeTexture';

interface SaturnSystemProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
}

const SATURN_CENTER = new THREE.Vector3(3.05, 0.1, -33.2);
const RING_INNER = 1.38;
const RING_OUTER = 2.48;

const SATURN_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  void main() {
    vUv = uv;
    vObjectPos = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SATURN_FRAGMENT = /* glsl */ `
  uniform sampler2D uSaturnMap;
  uniform float uHasMap;
  uniform float uVisibility;
  uniform float uFogDensity;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vObjectPos;

  ${SHADER_SIMPLEX_NOISE}

  void main() {
    vec3 baseColor;
    if (uHasMap > 0.5) {
      baseColor = texture2D(uSaturnMap, vUv).rgb;
    } else {
      float bands = sin(vObjectPos.y * 18.0 + fbm3(vObjectPos * 4.0) * 1.4) * 0.5 + 0.5;
      baseColor = mix(vec3(0.42, 0.44, 0.48), vec3(0.76, 0.77, 0.78), bands);
    }

    float luma = dot(baseColor, vec3(0.299, 0.587, 0.114));
    vec3 muted = mix(vec3(luma) * vec3(0.94, 0.97, 1.02), baseColor, 0.28);

    float ndl = dot(normalize(vWorldNormal), normalize(uSunDir));
    float light = smoothstep(-0.2, 0.65, ndl);
    vec3 finalColor = muted * (0.04 + 0.98 * light);

    float fogBreath = clamp((uFogDensity - 0.012) * 18.0, 0.0, 0.28);
    finalColor = mix(finalColor, vec3(0.0018, 0.0022, 0.0032), fogBreath);

    gl_FragColor = vec4(finalColor, uVisibility);
  }
`;

const RING_VERTEX = /* glsl */ `
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const RING_FRAGMENT = /* glsl */ `
  uniform sampler2D uRingMap;
  uniform float uHasRing;
  uniform float uVisibility;
  uniform vec3 uSunDir;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;

  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    float dist = length(vLocalPos.xy);
    float r = clamp((dist - ${RING_INNER.toFixed(2)}) / (${RING_OUTER.toFixed(2)} - ${RING_INNER.toFixed(2)}), 0.0, 1.0);

    vec3 ringColor;
    float alpha;
    if (uHasRing > 0.5) {
      vec4 tex = texture2D(uRingMap, vec2(r, 0.5));
      ringColor = tex.rgb;
      alpha = tex.a;
    } else {
      float cassini = smoothstep(0.02, 0.08, abs(r - 0.64));
      float ripples = 0.55 + 0.45 * sin(r * 46.0) * cos(r * 19.0);
      ringColor = mix(vec3(0.45, 0.49, 0.56), vec3(0.84, 0.88, 0.94), ripples);
      alpha = cassini * smoothstep(0.0, 0.08, r) * smoothstep(1.0, 0.88, r) * 0.78;
    }

    float luma = dot(ringColor, vec3(0.299, 0.587, 0.114));
    ringColor = mix(vec3(luma) * vec3(0.92, 0.96, 1.02), ringColor, 0.22);

    vec3 oc = vWorldPos - uPlanetCenter;
    vec3 d = normalize(uSunDir);
    float t = dot(-oc, d);
    float shadow = 1.0;
    if (t > 0.0) {
      float b2 = dot(oc, oc) - t * t;
      shadow = smoothstep(uPlanetRadius * 0.94, uPlanetRadius * 1.04, sqrt(max(b2, 0.0)));
    }

    vec3 shaded = ringColor * (0.08 + 0.94 * shadow);
    gl_FragColor = vec4(shaded, alpha * 0.9 * uVisibility);
  }
`;

export function SaturnSystem({ telemetryRef, reducedMotion }: SaturnSystemProps) {
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const saturnMap = useSafeTexture('/textures/saturn.jpg', { srgb: true });
  const ringMap = useSafeTexture('/textures/saturn_ring.png', { srgb: true, wrapClamp: true });

  const satNodeRefs = useRef<(THREE.Mesh | null)[]>([null, null, null, null]);

  const fallbackTex = useMemo(() => {
    const tex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const sunDirection = useMemo(() => new THREE.Vector3(-0.76, 0.44, 0.48).normalize(), []);

  const planetUniforms = useMemo(
    () => ({
      uSaturnMap: { value: fallbackTex as THREE.Texture },
      uHasMap: { value: 0 },
      uVisibility: { value: 0 },
      uFogDensity: { value: 0.012 },
      uSunDir: { value: sunDirection },
    }),
    [fallbackTex, sunDirection]
  );

  const ringUniforms = useMemo(
    () => ({
      uRingMap: { value: fallbackTex as THREE.Texture },
      uHasRing: { value: 0 },
      uVisibility: { value: 0 },
      uSunDir: { value: sunDirection },
      uPlanetCenter: { value: SATURN_CENTER },
      uPlanetRadius: { value: 0.94 },
    }),
    [fallbackTex, sunDirection]
  );

  useEffect(() => {
    planetUniforms.uSaturnMap.value = saturnMap ?? fallbackTex;
    planetUniforms.uHasMap.value = saturnMap ? 1 : 0;
    if (saturnMap) {
      gl.initTexture(saturnMap);
    }
  }, [saturnMap, fallbackTex, planetUniforms, gl]);

  useEffect(() => {
    ringUniforms.uRingMap.value = ringMap ?? fallbackTex;
    ringUniforms.uHasRing.value = ringMap ? 1 : 0;
    if (ringMap) {
      gl.initTexture(ringMap);
    }
  }, [ringMap, fallbackTex, ringUniforms, gl]);

  const satelliteTrackLine = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * 2.74, 0, Math.sin(a) * 2.74));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: '#94A3B8', transparent: true, opacity: 0.16 });
    return new THREE.Line(geo, mat);
  }, []);

  useEffect(() => {
    return () => {
      satelliteTrackLine.geometry.dispose();
      (satelliteTrackLine.material as THREE.Material).dispose();
      fallbackTex.dispose();
    };
  }, [satelliteTrackLine, fallbackTex]);

  const satAngles = useMemo(() => [0.65, 2.25, 3.85, 5.1], []);

  useFrame(({ clock }, delta) => {
    const p = telemetryRef.current.scrollProgress;
    // Smooth orbital isolation: visible exclusively approaching & within Sector 03 (p ~ 0.30..0.68)
    const vis = THREE.MathUtils.smoothstep(p, 0.28, 0.4) * (1 - THREE.MathUtils.smoothstep(p, 0.58, 0.7));
    planetUniforms.uVisibility.value = vis;
    planetUniforms.uFogDensity.value = telemetryRef.current.fogDensity;
    ringUniforms.uVisibility.value = vis;
    (satelliteTrackLine.material as THREE.LineBasicMaterial).opacity = 0.16 * vis;

    if (groupRef.current) {
      groupRef.current.visible = vis > 0.01;
    }
    if (vis <= 0.01) return;

    if (bodyRef.current && !reducedMotion) {
      bodyRef.current.rotation.y += delta * 0.032;
    }

    const hovered = telemetryRef.current.hoveredProjectIndex;
    const t = reducedMotion ? 0 : clock.getElapsedTime();

    satNodeRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const angle = satAngles[idx] + t * 0.06;
      mesh.position.set(Math.cos(angle) * 2.74, 0.06 * Math.sin(angle * 2), Math.sin(angle) * 2.74);
      const isActive = hovered === idx;
      const targetScale = isActive ? 1.85 : 1.0;
      const nextScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 8, delta);
      mesh.scale.setScalar(nextScale);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.damp(mat.opacity, (isActive ? 0.96 : 0.48) * vis, 8, delta);
    });
  });

  return (
    <group
      ref={groupRef}
      scale={0.94}
      position={[SATURN_CENTER.x, SATURN_CENTER.y, SATURN_CENTER.z]}
      rotation={[THREE.MathUtils.degToRad(18), THREE.MathUtils.degToRad(-8), THREE.MathUtils.degToRad(26.7)]}
    >
      <mesh ref={bodyRef}>
        <sphereGeometry args={[1.0, 64, 64]} />
        <shaderMaterial
          uniforms={planetUniforms}
          vertexShader={SATURN_VERTEX}
          fragmentShader={SATURN_FRAGMENT}
          transparent
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[RING_INNER, RING_OUTER, 128]} />
        <shaderMaterial
          uniforms={ringUniforms}
          vertexShader={RING_VERTEX}
          fragmentShader={RING_FRAGMENT}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <primitive object={satelliteTrackLine} />

      {[0, 1, 2, 3].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            satNodeRefs.current[idx] = el;
          }}
          position={[Math.cos(satAngles[idx]) * 2.74, 0, Math.sin(satAngles[idx]) * 2.74]}
        >
          <octahedronGeometry args={[0.045, 0]} />
          <meshBasicMaterial color="#F8FAFC" transparent opacity={0.48} />
        </mesh>
      ))}
    </group>
  );
}
