import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SpaceTelemetryRef } from './spaceState';

interface CameraRigProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
}

export function CameraRig({ telemetryRef, reducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const smoothedPos = useRef(new THREE.Vector3(0, 0.25, 6.2));
  const smoothedLook = useRef(new THREE.Vector3(0.65, -0.08, 0));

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
    const p = THREE.MathUtils.clamp(telemetryRef.current.scrollProgress, 0, 1);
    posCurve.getPointAt(p, targetPos);
    lookCurve.getPointAt(p, targetLook);

    if (!reducedMotion) {
      targetPos.x += telemetryRef.current.pointerX * 0.26;
      targetPos.y += telemetryRef.current.pointerY * 0.16;
      smoothedPos.current.x = THREE.MathUtils.damp(smoothedPos.current.x, targetPos.x, 4.8, delta);
      smoothedPos.current.y = THREE.MathUtils.damp(smoothedPos.current.y, targetPos.y, 4.8, delta);
      smoothedPos.current.z = THREE.MathUtils.damp(smoothedPos.current.z, targetPos.z, 4.8, delta);

      smoothedLook.current.x = THREE.MathUtils.damp(smoothedLook.current.x, targetLook.x, 5.2, delta);
      smoothedLook.current.y = THREE.MathUtils.damp(smoothedLook.current.y, targetLook.y, 5.2, delta);
      smoothedLook.current.z = THREE.MathUtils.damp(smoothedLook.current.z, targetLook.z, 5.2, delta);
    } else {
      smoothedPos.current.copy(targetPos);
      smoothedLook.current.copy(targetLook);
    }

    camera.position.copy(smoothedPos.current);
    camera.lookAt(smoothedLook.current);
  });

  return null;
}
