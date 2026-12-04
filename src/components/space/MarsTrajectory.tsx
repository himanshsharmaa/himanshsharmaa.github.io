import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SHADER_SIMPLEX_NOISE } from './spaceState';
import { useSafeTexture } from './useSafeTexture';

interface MarsTrajectoryProps {
  reducedMotion: boolean;
}

const MARS_VERTEX = /* glsl */ `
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

const MARS_FRAGMENT = /* glsl */ `
  uniform sampler2D uMarsMap;
  uniform float uHasMars;
  uniform vec3 uSunDir;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewNormal;
  varying vec3 vObjectPos;

  ${SHADER_SIMPLEX_NOISE}

  void main() {
    vec3 surf;
    if (uHasMars > 0.5) {
      surf = texture2D(uMarsMap, vUv).rgb;
    } else {
      float terrain = fbm3(vObjectPos * 4.5);
      surf = mix(vec3(0.28, 0.20, 0.18), vec3(0.56, 0.42, 0.36), terrain * 0.5 + 0.5);
    }

    // Desaturated rust-slate aesthetic matching restrained monochrome palette
    float luma = dot(surf, vec3(0.299, 0.587, 0.114));
    vec3 slateMars = mix(vec3(luma) * vec3(0.95, 0.90, 0.92), surf, 0.34);

    float ndl = dot(normalize(vWorldNormal), normalize(uSunDir));
    float light = smoothstep(-0.22, 0.65, ndl);
    vec3 color = slateMars * (0.05 + 0.96 * light);

    float rim = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.5);
    color += vec3(0.68, 0.72, 0.78) * rim * 0.22 * light;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function MarsTrajectory({ reducedMotion }: MarsTrajectoryProps) {
  const marsRef = useRef<THREE.Mesh>(null);
  const marsMap = useSafeTexture('/textures/mars.jpg', { srgb: true });

  const fallbackTex = useMemo(() => {
    const tex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const sunDirection = useMemo(() => new THREE.Vector3(0.68, 0.36, 0.62).normalize(), []);

  const uniforms = useMemo(
    () => ({
      uMarsMap: { value: fallbackTex as THREE.Texture },
      uHasMars: { value: 0 },
      uSunDir: { value: sunDirection },
    }),
    [fallbackTex, sunDirection]
  );

  useEffect(() => {
    uniforms.uMarsMap.value = marsMap ?? fallbackTex;
    uniforms.uHasMars.value = marsMap ? 1 : 0;
  }, [marsMap, fallbackTex, uniforms]);

  const trajectoryLine = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.4, -1.6, -42.5),
      new THREE.Vector3(-2.6, -0.35, -49.2),
      new THREE.Vector3(0.8, 0.7, -54.0),
      new THREE.Vector3(3.6, 1.1, -58.5),
    ]);
    const pts = curve.getPoints(96);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: '#94A3B8',
      transparent: true,
      opacity: 0.34,
    });
    return new THREE.Line(geo, mat);
  }, []);

  useEffect(() => {
    return () => {
      trajectoryLine.geometry.dispose();
      (trajectoryLine.material as THREE.Material).dispose();
      fallbackTex.dispose();
    };
  }, [trajectoryLine, fallbackTex]);

  useFrame((_, delta) => {
    if (reducedMotion || !marsRef.current) return;
    marsRef.current.rotation.y += delta * 0.028;
  });

  return (
    <group>
      <mesh ref={marsRef} position={[-2.6, -0.35, -49.2]} rotation={[0.14, 0, -0.18]}>
        <sphereGeometry args={[1.38, 64, 64]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={MARS_VERTEX}
          fragmentShader={MARS_FRAGMENT}
        />
      </mesh>
      <primitive object={trajectoryLine} />
    </group>
  );
}
