import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SECTORS } from '@/data/portfolio';
import type { SpaceTelemetryRef } from './spaceState';

interface CameraRigProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
  irisStarted: boolean;
}

const SECTOR_ANCHORS = SECTORS.map((s) => s.progress);
const BASE_FOV = 45;
const MAX_FOV = 51;

function computeTransitFogDensity(progress: number): number {
  let minDist = 1;
  for (let i = 0; i < SECTOR_ANCHORS.length; i++) {
    const d = Math.abs(progress - SECTOR_ANCHORS[i]);
    if (d < minDist) minDist = d;
  }
  const normalized = THREE.MathUtils.clamp(minDist / 0.125, 0, 1);
  const breath = Math.sin((normalized * Math.PI) / 2);
  return 0.012 + breath * 0.01;
}

export function CameraRig({ telemetryRef, reducedMotion, irisStarted }: CameraRigProps) {
  const { camera, scene } = useThree();

  // Start +3.2 Z-units closer to Earth (z = 6.2 - 3.2 = 3.0) and glide backward cleanly when scene mask opens
  const introZOffset = useRef(reducedMotion ? 0 : -3.2);
  const smoothedParallax = useRef({ x: 0, y: 0 });
  const smoothedPos = useRef(new THREE.Vector3(0, 0.25, 6.2 + (reducedMotion ? 0 : -3.2)));
  const smoothedLook = useRef(new THREE.Vector3(0.65, -0.08, 0));
  const prevScrollProgress = useRef(0);
  const currentFov = useRef(BASE_FOV);

  useEffect(() => {
    if (reducedMotion) {
      introZOffset.current = 0;
    }
  }, [reducedMotion]);

  const { posCurve, lookCurve } = useMemo(() => {
    const posPoints = [
      new THREE.Vector3(0.0, 0.25, 6.2),   // Sector 01: Earth right 55%
      new THREE.Vector3(-2.5, 1.2, -12.0), // Sector 02: Nebula silk drift
      new THREE.Vector3(-2.2, 0.9, -28.0), // Sector 03: Saturn 2x2 bento right
      new THREE.Vector3(0.4, 0.15, -42.5), // Sector 04: Mars & silver trajectory left-center
      new THREE.Vector3(0.0, 0.0, -66.0),  // Sector 05: Singularity Comms Horizon
    ];

    const lookPoints = [
      new THREE.Vector3(0.65, -0.08, 0.0),
      new THREE.Vector3(0.35, 0.15, -20.0),
      new THREE.Vector3(0.55, 0.15, -33.0),
      new THREE.Vector3(-0.9, -0.25, -49.0),
      new THREE.Vector3(0.0, 0.0, -76.0),
    ];

    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.45),
    };
  }, []);

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const safeDelta = Math.min(Math.max(delta, 0.001), 0.1);
    const p = THREE.MathUtils.clamp(telemetryRef.current.scrollProgress, 0, 1);
    const scrollVelocity = Math.abs(p - prevScrollProgress.current) / safeDelta;
    prevScrollProgress.current = p;

    posCurve.getPointAt(p, targetPos);
    lookCurve.getPointAt(p, targetLook);

    if (!reducedMotion) {
      // Camera orbital dive: pull back cleanly from +3.2 units closer into Sector 01 hero framing
      if (irisStarted) {
        introZOffset.current = THREE.MathUtils.damp(introZOffset.current, 0, 2.5, safeDelta);
      }

      // Pointer parallax (lambda = 3.0)
      smoothedParallax.current.x = THREE.MathUtils.damp(
        smoothedParallax.current.x,
        telemetryRef.current.pointerX * 0.26,
        3.0,
        safeDelta
      );
      smoothedParallax.current.y = THREE.MathUtils.damp(
        smoothedParallax.current.y,
        telemetryRef.current.pointerY * 0.16,
        3.0,
        safeDelta
      );

      targetPos.x += smoothedParallax.current.x;
      targetPos.y += smoothedParallax.current.y;
      targetPos.z += introZOffset.current;

      // Weighty camera position (lambda = 3.6) & lookAt target (lambda = 4.4)
      smoothedPos.current.x = THREE.MathUtils.damp(smoothedPos.current.x, targetPos.x, 3.6, safeDelta);
      smoothedPos.current.y = THREE.MathUtils.damp(smoothedPos.current.y, targetPos.y, 3.6, safeDelta);
      smoothedPos.current.z = THREE.MathUtils.damp(smoothedPos.current.z, targetPos.z, 3.6, safeDelta);

      smoothedLook.current.x = THREE.MathUtils.damp(smoothedLook.current.x, targetLook.x, 4.4, safeDelta);
      smoothedLook.current.y = THREE.MathUtils.damp(smoothedLook.current.y, targetLook.y, 4.4, safeDelta);
      smoothedLook.current.z = THREE.MathUtils.damp(smoothedLook.current.z, targetLook.z, 4.4, safeDelta);

      // Velocity-linked FOV kick: 45 -> 51 during fast travel/warps, settling cleanly to 45
      const targetFov = THREE.MathUtils.clamp(BASE_FOV + scrollVelocity * 16, BASE_FOV, MAX_FOV);
      currentFov.current = THREE.MathUtils.damp(currentFov.current, targetFov, 4.5, safeDelta);
      if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - currentFov.current) > 0.01) {
        camera.fov = currentFov.current;
        camera.updateProjectionMatrix();
      }

      // Inter-sector fog breathing
      const targetDensity = computeTransitFogDensity(p);
      const nextDensity = THREE.MathUtils.damp(
        telemetryRef.current.fogDensity,
        targetDensity,
        4.0,
        safeDelta
      );
      telemetryRef.current.fogDensity = nextDensity;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.density = nextDensity;
      }
    } else {
      introZOffset.current = 0;
      smoothedPos.current.copy(targetPos);
      smoothedLook.current.copy(targetLook);
      if (camera instanceof THREE.PerspectiveCamera && camera.fov !== BASE_FOV) {
        camera.fov = BASE_FOV;
        camera.updateProjectionMatrix();
      }
      telemetryRef.current.fogDensity = 0.012;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.density = 0.012;
      }
    }

    camera.position.copy(smoothedPos.current);
    camera.lookAt(smoothedLook.current);
  });

  return null;
}
