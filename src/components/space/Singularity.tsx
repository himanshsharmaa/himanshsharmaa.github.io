import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SHADER_SIMPLEX_NOISE, type SpaceTelemetryRef } from './spaceState';

interface SingularityProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
}

const SINGULARITY_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SINGULARITY_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${SHADER_SIMPLEX_NOISE}

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float angle = atan(p.y, p.x);

    float horizon = smoothstep(0.22, 0.255, r);
    vec2 discCoord = vec2(p.x, p.y * 2.35);
    float discRadius = length(discCoord);
    float ringBand = exp(-pow((r - 0.34) * 9.0, 2.0));
    float discBand = exp(-pow((discRadius - 0.42) * 5.8, 2.0));

    float swirl = fbm3(vec3(
      cos(angle + uTime * 0.14) * 2.2,
      sin(angle + uTime * 0.14) * 2.2,
      r * 5.5 - uTime * 0.08
    ));
    float detail = smoothstep(-0.25, 0.65, swirl);

    float intensity = (ringBand * 0.92 + discBand * 0.72) * (0.52 + 0.48 * detail) * horizon;
    float outerFade = smoothstep(0.98, 0.34, r);

    vec3 col = mix(vec3(0.28, 0.33, 0.41), vec3(0.89, 0.91, 0.94), clamp(ringBand + detail * 0.4, 0.0, 1.0));
    float alpha = intensity * outerFade * 0.62 * uVisibility;

    gl_FragColor = vec4(col * (0.9 + ringBand * 0.25), alpha);
  }
`;

export function Singularity({ telemetryRef, reducedMotion }: SingularityProps) {
  const groupRef = useRef<THREE.Group>(null);
  const planeRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uVisibility: { value: 0 } }), []);

  useFrame(({ clock }) => {
    const p = telemetryRef.current.scrollProgress;
    // Fade Singularity halo exclusively inside Sector 05 approach (p > 0.84)
    const vis = p > 0.84 ? THREE.MathUtils.smoothstep(p, 0.84, 0.94) : 0;
    uniforms.uVisibility.value = vis;
    if (groupRef.current) {
      groupRef.current.visible = vis > 0.01;
    }
    if (vis <= 0.01) return;

    if (!reducedMotion) {
      uniforms.uTime.value = clock.getElapsedTime();
    }
    if (planeRef.current) {
      planeRef.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -76]}>
      <mesh>
        <sphereGeometry args={[1.18, 48, 48]} />
        <meshBasicMaterial color="#050608" />
      </mesh>

      <mesh ref={planeRef}>
        <planeGeometry args={[11.5, 11.5]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={SINGULARITY_VERTEX}
          fragmentShader={SINGULARITY_FRAGMENT}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
