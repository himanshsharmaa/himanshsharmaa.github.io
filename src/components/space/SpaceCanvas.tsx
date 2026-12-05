import {
  Component,
  memo,
  Suspense,
  startTransition,
  useDeferredValue,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { EarthOrbit } from './EarthOrbit';
import { MarsTrajectory } from './MarsTrajectory';
import { NebulaBelt } from './NebulaBelt';
import { SaturnSystem } from './SaturnSystem';
import { Singularity } from './Singularity';
import type { SpaceTelemetryRef } from './spaceState';

interface SpaceCanvasProps {
  telemetryRef: SpaceTelemetryRef;
  reducedMotion: boolean;
  irisStarted: boolean;
  onCanvasReady: () => void;
  onWebGLStatus: (supported: boolean) => void;
}

class PostProcessingBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function ShaderPrewarmer({ active }: { active: boolean }) {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    // Force full WebGL/ANGLE shader pipeline warm-up into a 1x1 offscreen FBO behind idle budget
    const prewarm = () => {
      if (cancelled) return;
      const hidden: THREE.Object3D[] = [];
      const culled: THREE.Object3D[] = [];
      scene.traverse((obj) => {
        if (!obj.visible) {
          hidden.push(obj);
          obj.visible = true;
        }
        if (obj.frustumCulled) {
          culled.push(obj);
          obj.frustumCulled = false;
        }
      });

      const rt = new THREE.WebGLRenderTarget(1, 1);
      const prevTarget = gl.getRenderTarget();
      try {
        gl.compile(scene, camera);
        gl.setRenderTarget(rt);
        gl.render(scene, camera);
      } finally {
        gl.setRenderTarget(prevTarget);
        rt.dispose();
        for (let i = 0; i < hidden.length; i++) {
          hidden[i].visible = false;
        }
        for (let i = 0; i < culled.length; i++) {
          culled[i].frustumCulled = true;
        }
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(prewarm, { timeout: 350 });
    } else {
      timeoutId = window.setTimeout(prewarm, 100);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [active, gl, scene, camera]);

  return null;
}

export const SpaceCanvas = memo(function SpaceCanvas({
  telemetryRef,
  reducedMotion,
  irisStarted,
  onCanvasReady,
  onWebGLStatus,
}: SpaceCanvasProps) {
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [enableBloom, setEnableBloom] = useState<boolean>(true);
  const [canvasCreated, setCanvasCreated] = useState<boolean>(false);
  const [mountOuterPlanets, setMountOuterPlanets] = useState<boolean>(false);
  const deferredOuter = useDeferredValue(mountOuterPlanets);

  useEffect(() => {
    const supported = detectWebGLSupport();
    setWebglReady(supported);
    onWebGLStatus(supported);
    if (!supported) {
      onCanvasReady();
    }
    setEnableBloom(window.innerWidth >= 768);
    const onResize = () => setEnableBloom(window.innerWidth >= 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [onCanvasReady, onWebGLStatus]);

  // Defer outer-sector 2K planet systems & starfield until iris reveal begins and main thread is idle
  useEffect(() => {
    if (!canvasCreated || !irisStarted) return;
    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const triggerMount = () => {
      if (cancelled) return;
      startTransition(() => {
        setMountOuterPlanets(true);
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(triggerMount, { timeout: 300 });
    } else {
      timeoutId = window.setTimeout(triggerMount, 150);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [canvasCreated, irisStarted]);

  if (!webglReady || contextLost) {
    return (
      <div
        aria-hidden="true"
        data-space-fallback="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#050608]"
      >
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(60% 50% at 76% 56%, rgba(148, 163, 184, 0.14), rgba(5, 6, 8, 0) 68%), radial-gradient(36% 36% at 24% 28%, rgba(226, 232, 240, 0.06), transparent 72%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(1px 1px at 14% 22%, #F8FAFC, transparent), radial-gradient(1px 1px at 38% 66%, #94A3B8, transparent), radial-gradient(1px 1px at 64% 18%, #F8FAFC, transparent), radial-gradient(1px 1px at 84% 48%, #E2E8F0, transparent), radial-gradient(1px 1px at 52% 84%, #94A3B8, transparent)',
            backgroundSize: '360px 360px',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-[#050608]"
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{
          fov: 45,
          near: 0.1,
          far: 250,
          position: [0, 0.25, reducedMotion ? 6.2 : 3.0],
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          setCanvasCreated(true);
          onCanvasReady();
        }}
      >
        <color attach="background" args={['#050608']} />
        <fogExp2 attach="fog" args={['#050608', 0.012]} />
        <ambientLight intensity={0.22} color="#CBD5E1" />
        <directionalLight position={[-8, 4, 6]} intensity={1.1} color="#E2E8F0" />

        <CameraRig
          telemetryRef={telemetryRef}
          reducedMotion={reducedMotion}
          irisStarted={irisStarted}
        />

        {/* Primary immediate Sector 01 Earth orbit */}
        <Suspense fallback={null}>
          <EarthOrbit telemetryRef={telemetryRef} reducedMotion={reducedMotion} />
        </Suspense>

        {/* Deferred secondary starfield & outer planetary systems */}
        {deferredOuter && (
          <Suspense fallback={null}>
            <NebulaBelt telemetryRef={telemetryRef} reducedMotion={reducedMotion} />
            <SaturnSystem telemetryRef={telemetryRef} reducedMotion={reducedMotion} />
            <MarsTrajectory telemetryRef={telemetryRef} reducedMotion={reducedMotion} />
            <Singularity telemetryRef={telemetryRef} reducedMotion={reducedMotion} />
            <ShaderPrewarmer active={deferredOuter} />
          </Suspense>
        )}

        {enableBloom && (
          <PostProcessingBoundary>
            <EffectComposer multisampling={0}>
              <Bloom luminanceThreshold={0.85} intensity={0.32} mipmapBlur />
            </EffectComposer>
          </PostProcessingBoundary>
        )}
      </Canvas>
    </div>
  );
});
