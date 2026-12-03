import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useOrbitalStage } from '../context/OrbitalStageContext';

/**
 * Diffused pointer-following illumination behind editorial content.
 * Runs inside GSAP's existing single ticker via gsap.quickTo (zero separate RAF loops,
 * zero React state updates), shares pointer coordinates with ParticleUniverse,
 * keeps the native cursor visible, and disables cleanly on touch and reduced motion.
 */
export function CursorLight() {
  const { reducedMotion, pointerRef } = useOrbitalStage();
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el || reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      if (el) el.style.opacity = '0';
      pointerRef.current.active = 0;
      return;
    }

    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointerMq.matches) {
      el.style.opacity = '0';
      pointerRef.current.active = 0;
      return;
    }

    const interactiveSelector = 'a, button, input, textarea, [role="button"], [role="tab"]';

    const xTo = gsap.quickTo(el, 'x', { duration: 0.34, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.34, ease: 'power3.out' });
    const opacityTo = gsap.quickTo(el, 'opacity', { duration: 0.28, ease: 'power2.out' });

    let hasMoved = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const targetX = e.clientX - 134;
      const targetY = e.clientY - 134;

      if (!hasMoved) {
        hasMoved = true;
        gsap.set(el, { x: targetX, y: targetY });
      } else {
        xTo(targetX);
        yTo(targetY);
      }

      const targetEl = e.target as Element | null;
      const isInteractive = Boolean(targetEl?.closest(interactiveSelector));
      opacityTo(isInteractive ? 1 : 0.78);

      pointerRef.current.clientX = e.clientX;
      pointerRef.current.clientY = e.clientY;
      pointerRef.current.nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerRef.current.ny = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      pointerRef.current.active = 1;
    };

    const onPointerLeave = () => {
      opacityTo(0);
      pointerRef.current.active = 0;
    };

    const onPointerCapabilityChange = () => {
      if (!finePointerMq.matches) {
        gsap.set(el, { opacity: 0 });
        pointerRef.current.active = 0;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    finePointerMq.addEventListener('change', onPointerCapabilityChange);

    return () => {
      gsap.killTweensOf(el);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      finePointerMq.removeEventListener('change', onPointerCapabilityChange);
    };
  }, [reducedMotion, pointerRef]);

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
