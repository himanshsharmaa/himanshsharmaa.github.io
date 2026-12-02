import { useEffect, useRef } from 'react';
import { useOrbitalStage } from '../context/OrbitalStageContext';

/**
 * Diffused pointer-following illumination behind editorial content.
 * Keeps the native cursor visible, causes zero React re-renders on pointer move,
 * and disables cleanly on coarse touch pointers and reduced-motion preferences.
 */
export function CursorLight() {
  const { reducedMotion } = useOrbitalStage();
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el || reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      if (el) el.style.opacity = '0';
      return;
    }

    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointerMq.matches) {
      el.style.opacity = '0';
      return;
    }

    let rafId = 0;
    let isRunning = false;
    let hasMoved = false;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let targetOpacity = 0;
    let currentOpacity = 0;
    let lastTime = performance.now();

    const interactiveSelector = 'a, button, input, textarea, [role="button"], [role="tab"]';

    const updateFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const factor = 1 - Math.exp(-dt * 12);
      currentX += (targetX - currentX) * factor;
      currentY += (targetY - currentY) * factor;
      currentOpacity += (targetOpacity - currentOpacity) * factor;

      // 256px diameter element centered around pointer
      el.style.transform = `translate3d(${(currentX - 128).toFixed(1)}px, ${(currentY - 128).toFixed(1)}px, 0)`;
      el.style.opacity = currentOpacity.toFixed(3);

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);
      const dOp = Math.abs(targetOpacity - currentOpacity);

      if (dx > 0.25 || dy > 0.25 || dOp > 0.005) {
        rafId = requestAnimationFrame(updateFrame);
      } else {
        isRunning = false;
      }
    };

    const ensureRunning = () => {
      if (isRunning) return;
      isRunning = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(updateFrame);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
      }

      const targetEl = e.target as Element | null;
      const isInteractive = Boolean(targetEl?.closest(interactiveSelector));
      targetOpacity = isInteractive ? 1 : 0.78;
      ensureRunning();
    };

    const onPointerLeave = () => {
      targetOpacity = 0;
      ensureRunning();
    };

    const onPointerCapabilityChange = () => {
      if (!finePointerMq.matches) {
        targetOpacity = 0;
        el.style.opacity = '0';
        cancelAnimationFrame(rafId);
        isRunning = false;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    finePointerMq.addEventListener('change', onPointerCapabilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      finePointerMq.removeEventListener('change', onPointerCapabilityChange);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      data-testid="cursor-light"
      className="cursor-light-glow"
    />
  );
}
