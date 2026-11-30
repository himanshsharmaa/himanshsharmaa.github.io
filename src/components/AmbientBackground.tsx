import { useEffect, useRef } from 'react';

interface LightOrb {
  color: string;
  x: number;
  y: number;
  radius: number;
  driftX: number;
  driftY: number;
  speed: number;
  phase: number;
}

const orbs: LightOrb[] = [
  { color: '29, 78, 216', x: 0.18, y: 0.28, radius: 0.68, driftX: 0.11, driftY: 0.1, speed: 0.19, phase: 0.2 },
  { color: '14, 165, 233', x: 0.78, y: 0.32, radius: 0.62, driftX: 0.1, driftY: 0.13, speed: 0.16, phase: 2.4 },
  { color: '49, 46, 129', x: 0.44, y: 0.82, radius: 0.76, driftX: 0.13, driftY: 0.08, speed: 0.13, phase: 4.1 },
  { color: '14, 165, 233', x: 0.94, y: 0.82, radius: 0.52, driftX: 0.08, driftY: 0.11, speed: 0.17, phase: 5.2 },
];

export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !context) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let scroll = 0;
    let targetScroll = 0;
    let elapsed = 0;
    let lastFrame = 0;
    let frameId = 0;
    let running = false;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw();
    };

    const draw = () => {
      if (!width || !height) return;
      context.fillStyle = '#06080D';
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = 'screen';

      const parallaxX = pointer.x * 26;
      const parallaxY = pointer.y * 22 - scroll * 18;
      const baseRadius = Math.max(width, height);

      orbs.forEach((orb) => {
        const drift = elapsed * orb.speed + orb.phase;
        const centerX =
          width * (orb.x + Math.sin(drift) * orb.driftX) +
          parallaxX * (orb.x < 0.5 ? 1 : -1);
        const centerY =
          height * (orb.y + Math.cos(drift * 0.82) * orb.driftY) +
          parallaxY * (orb.y < 0.5 ? 1 : -1);
        const radius = baseRadius * orb.radius;
        const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        glow.addColorStop(0, `rgba(${orb.color}, 0.17)`);
        glow.addColorStop(0.34, `rgba(${orb.color}, 0.085)`);
        glow.addColorStop(1, `rgba(${orb.color}, 0)`);
        context.fillStyle = glow;
        context.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);
      });

      context.globalCompositeOperation = 'source-over';
    };

    const animate = (now: number) => {
      if (!running) return;
      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 1 / 60;
      lastFrame = now;
      pointer.x += (pointer.targetX - pointer.x) * (1 - Math.exp(-5 * delta));
      pointer.y += (pointer.targetY - pointer.y) * (1 - Math.exp(-5 * delta));
      scroll += (targetScroll - scroll) * (1 - Math.exp(-5 * delta));
      elapsed += delta;
      draw();
      frameId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (running || document.hidden || mediaQuery.matches) {
        draw();
        return;
      }
      running = true;
      lastFrame = 0;
      frameId = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frameId);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX / Math.max(width, 1) - 0.5;
      pointer.targetY = event.clientY / Math.max(height, 1) - 0.5;
      gridRef.current?.style.setProperty('--cursor-x', `${event.clientX}px`);
      gridRef.current?.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    const onScroll = () => {
      targetScroll = window.scrollY / Math.max(document.documentElement.scrollHeight - height, 1);
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionPreferenceChange = () => {
      if (mediaQuery.matches) {
        stop();
        draw();
      } else {
        start();
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    mediaQuery.addEventListener('change', onMotionPreferenceChange);
    onScroll();
    resize();
    start();

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      mediaQuery.removeEventListener('change', onMotionPreferenceChange);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      <div
        ref={gridRef}
        aria-hidden="true"
        className="ambient-dot-grid pointer-events-none fixed inset-0 z-[1]"
      />
    </>
  );
}
