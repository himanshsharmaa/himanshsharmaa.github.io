import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SHADER_SIMPLEX_NOISE, type SpaceTelemetryRef } from './spaceState';
import { useSafeTexture } from './useSafeTexture';

interface NebulaBeltProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
}

const STAR_VERTEX = /* glsl */ `
  attribute float aScale;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aScale * (170.0 / max(-mvPos.z, 1.0)), 1.0, 2.8);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const STAR_FRAGMENT = /* glsl */ `
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, dist);
    gl_FragColor = vec4(vec3(0.86, 0.90, 0.95), soft * vAlpha);
  }
`;

const SILK_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SILK_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uVisibility;
  varying vec2 vUv;

  ${SHADER_SIMPLEX_NOISE}

  void main() {
    vec2 centered = vUv - vec2(0.5);
    float band = exp(-pow((vUv.y - 0.5 + 0.14 * sin(vUv.x * 5.0 + uTime * 0.08)) * 3.8, 2.0));
    float f = fbm3(vec3(vUv.x * 3.6 + uTime * 0.025, vUv.y * 2.8, uTime * 0.02));
    float ridge = smoothstep(0.05, 0.65, f * 0.6 + 0.45);
    float radialFade = smoothstep(0.52, 0.12, length(centered));

    vec3 slateTone = mix(vec3(0.32, 0.38, 0.48), vec3(0.84, 0.88, 0.94), ridge);
    float alpha = band * ridge * radialFade * 0.11 * uVisibility;

    gl_FragColor = vec4(slateTone, alpha);
  }
`;

const SKYBOX_FRAGMENT = /* glsl */ `
  uniform sampler2D uSkyMap;
  uniform float uHasSky;
  varying vec2 vUv;

  void main() {
    // True linear-space obsidian #050608 baseline (~0.0018 linear) so toneMapping does not lift void to grey
    vec3 voidLinear = vec3(0.0018, 0.0022, 0.0032);
    vec3 sky = uHasSky > 0.5 ? texture2D(uSkyMap, vUv).rgb : vec3(0.0);
    float luma = dot(sky, vec3(0.299, 0.587, 0.114));
    vec3 dust = vec3(0.012, 0.015, 0.022) * pow(clamp(luma, 0.0, 1.0), 1.6);
    gl_FragColor = vec4(voidLinear + dust, 1.0);
  }
`;

export function NebulaBelt({ telemetryRef, reducedMotion }: NebulaBeltProps) {
  const { gl } = useThree();
  const starsRef = useRef<THREE.Points>(null);
  const silkMeshRef = useRef<THREE.Mesh>(null);
  const skyTexture = useSafeTexture('/textures/stars_milky_way.jpg', { srgb: true });

  const fallbackTex = useMemo(() => {
    const tex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const starGeometry = useMemo(() => {
    const count = 4000;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const alphas = new Float32Array(count);

    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 90;
      positions[i * 3 + 1] = (rand() - 0.5) * 60;
      positions[i * 3 + 2] = 14 - rand() * 116;
      scales[i] = 0.45 + rand() * 1.25;
      alphas[i] = 0.12 + rand() * 0.46;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    return geo;
  }, []);

  const silkUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVisibility: { value: 0 },
    }),
    []
  );

  const skyUniforms = useMemo(
    () => ({
      uSkyMap: { value: fallbackTex as THREE.Texture },
      uHasSky: { value: 0 },
    }),
    [fallbackTex]
  );

  useEffect(() => {
    skyUniforms.uSkyMap.value = skyTexture ?? fallbackTex;
    skyUniforms.uHasSky.value = skyTexture ? 1 : 0;
    if (skyTexture) {
      gl.initTexture(skyTexture);
    }
  }, [skyTexture, fallbackTex, skyUniforms, gl]);

  useEffect(() => {
    return () => {
      starGeometry.dispose();
      fallbackTex.dispose();
    };
  }, [starGeometry, fallbackTex]);

  useFrame(({ clock }, delta) => {
    const p = telemetryRef.current.scrollProgress;
    // Silk ribbon fades in exclusively across Sector 02 (p ~ 0.12..0.44)
    const vis = THREE.MathUtils.smoothstep(p, 0.1, 0.22) * (1 - THREE.MathUtils.smoothstep(p, 0.34, 0.46));
    silkUniforms.uVisibility.value = vis;
    if (silkMeshRef.current) {
      silkMeshRef.current.visible = vis > 0.01;
    }

    if (reducedMotion) return;
    silkUniforms.uTime.value = clock.getElapsedTime();
    if (starsRef.current) {
      starsRef.current.rotation.z += delta * 0.002;
    }
  });

  return (
    <group>
      <mesh position={[0, 0, -35]}>
        <sphereGeometry args={[155, 32, 32]} />
        <shaderMaterial
          uniforms={skyUniforms}
          vertexShader={SILK_VERTEX}
          fragmentShader={SKYBOX_FRAGMENT}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      <points ref={starsRef} geometry={starGeometry}>
        <shaderMaterial
          vertexShader={STAR_VERTEX}
          fragmentShader={STAR_FRAGMENT}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <mesh ref={silkMeshRef} position={[0.4, 0.3, -20.5]} rotation={[0.14, 0.08, -0.22]}>
        <planeGeometry args={[28, 12]} />
        <shaderMaterial
          uniforms={silkUniforms}
          vertexShader={SILK_VERTEX}
          fragmentShader={SILK_FRAGMENT}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
