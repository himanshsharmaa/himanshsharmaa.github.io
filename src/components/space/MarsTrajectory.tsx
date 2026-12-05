import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SHADER_SIMPLEX_NOISE, type SpaceTelemetryRef } from './spaceState';
import { useSafeTexture } from './useSafeTexture';

interface MarsTrajectoryProps {
  telemetryRef: SpaceTelemetryRef;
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
  uniform float uVisibility;
  uniform float uFogDensity;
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

    // Restrained desaturated rust-slate aesthetic
    float luma = dot(surf, vec3(0.299, 0.587, 0.114));
    vec3 slateMars = mix(vec3(luma) * vec3(0.95, 0.90, 0.92), surf, 0.24);

    float ndl = dot(normalize(vWorldNormal), normalize(uSunDir));
    float light = smoothstep(-0.22, 0.65, ndl);
    vec3 color = slateMars * (0.04 + 0.95 * light);

    float rim = pow(1.0 - abs(dot(normalize(vViewNormal), vec3(0.0, 0.0, 1.0))), 3.5);
    color += vec3(0.68, 0.72, 0.78) * rim * 0.22 * light;

    float fogBreath = clamp((uFogDensity - 0.012) * 18.0, 0.0, 0.28);
    color = mix(color, vec3(0.0018, 0.0022, 0.0032), fogBreath);

    gl_FragColor = vec4(color, uVisibility);
  }
`;

export function MarsTrajectory({ telemetryRef, reducedMotion }: MarsTrajectoryProps) {
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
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
      uVisibility: { value: 0 },
      uFogDensity: { value: 0.012 },
      uSunDir: { value: sunDirection },
    }),
    [fallbackTex, sunDirection]
  );

  useEffect(() => {
    uniforms.uMarsMap.value = marsMap ?? fallbackTex;
    uniforms.uHasMars.value = marsMap ? 1 : 0;
    if (marsMap) {
      gl.initTexture(marsMap);
    }
  }, [marsMap, fallbackTex, uniforms, gl]);

  const trajectoryLine = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.6, -1.6, -42.5),
      new THREE.Vector3(-2.6, -0.35, -49.2),
      new THREE.Vector3(0.4, 0.55, -53.8),
      new THREE.Vector3(3.4, 0.95, -58.5),
    ]);
    const pts = curve.getPoints(96);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: '#94A3B8',
      transparent: true,
      opacity: 0.42,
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
    const p = telemetryRef.current.scrollProgress;
    // Isolate Mars + Trajectory cleanly to Sector 04 band (p ~ 0.55..0.90)
    const vis = THREE.MathUtils.smoothstep(p, 0.54, 0.66) * (1 - THREE.MathUtils.smoothstep(p, 0.82, 0.92));
    uniforms.uVisibility.value = vis;
    uniforms.uFogDensity.value = telemetryRef.current.fogDensity;
    (trajectoryLine.material as THREE.LineBasicMaterial).opacity = 0.42 * vis;

    if (groupRef.current) {
      groupRef.current.visible = vis > 0.01;
    }
    if (vis <= 0.01 || reducedMotion || !marsRef.current) return;
    marsRef.current.rotation.y += delta * 0.025;
  });

  return (
    <group ref={groupRef}>
      <mesh ref={marsRef} position={[-2.6, -0.35, -49.2]} rotation={[0.14, 0, -0.18]}>
        <sphereGeometry args={[1.38, 64, 64]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={MARS_VERTEX}
          fragmentShader={MARS_FRAGMENT}
          transparent
        />
      </mesh>
      <primitive object={trajectoryLine} />
    </group>
  );
}
