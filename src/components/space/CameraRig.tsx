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

function computeTransitFogDensity(progress: number): number {
  let minDist = 1;
  for (let i = 0; i < SECTOR_ANCHORS.length; i++) {
    const d = Math.abs(progress - SECTOR_ANCHORS[i]);
    if (d < minDist) minDist = d;
  }
  // Smooth bell from 0.012 at sector anchors up to 0.022 mid-flight between sectors
  const normalized = THREE.MathUtils.clamp(minDist / 0.125, 0, 1);
  const breath = Math.sin((normalized * Math.PI) / 2);
  return 0.012 + breath * 0.01;
}

export function CameraRig({ telemetryRef, reducedMotion, irisStarted }: CameraRigProps) {
  const { camera, scene } = useThree();

  const introZOffset = useRef(reducedMotion ? 0 : 1.2);
  const smoothedParallax = useRef({ x: 0, y: 0 });
  const smoothedPos = useRef(new THREE.Vector3(0, 0.25, 6.2 + (reducedMotion ? 0 : 1.2)));
  const smoothedLook = useRef(new THREE.Vector3(0.65, -0.08, 0));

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
      new THREE.Vector3(0.35, 0.15, -33.0),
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
    const safeDelta = Math.min(delta, 0.1);
    const p = THREE.MathUtils.clamp(telemetryRef.current.scrollProgress, 0, 1);
    posCurve.getPointAt(p, targetPos);
    lookCurve.getPointAt(p, targetLook);

    if (!reducedMotion) {
      // Intro Z settle: glide +1.2 units back into Sector 01 framing when iris opens
      if (irisStarted) {
        introZOffset.current = THREE.MathUtils.damp(introZOffset.current, 0, 3.0, safeDelta);
      }

      // Pointer parallax smoothed independently at lambda = 3.0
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

      // Frame-rate independent damping for spline position (lambda = 4.2) & lookAt (lambda = 5.0)
      smoothedPos.current.x = THREE.MathUtils.damp(smoothedPos.current.x, targetPos.x, 4.2, safeDelta);
      smoothedPos.current.y = THREE.MathUtils.damp(smoothedPos.current.y, targetPos.y, 4.2, safeDelta);
      smoothedPos.current.z = THREE.MathUtils.damp(smoothedPos.current.z, targetPos.z, 4.2, safeDelta);

      smoothedLook.current.x = THREE.MathUtils.damp(smoothedLook.current.x, targetLook.x, 5.0, safeDelta);
      smoothedLook.current.y = THREE.MathUtils.damp(smoothedLook.current.y, targetLook.y, 5.0, safeDelta);
      smoothedLook.current.z = THREE.MathUtils.damp(smoothedLook.current.z, targetLook.z, 5.0, safeDelta);

      // Modulate scene FogExp2 density smoothly during inter-sector transitions (0.012 -> 0.022)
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
