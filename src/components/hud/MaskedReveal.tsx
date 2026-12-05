import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Attaches IntersectionObserver to an unclipped wrapper div so Chromium/Brave never
 * deadlocks intersectionRatio at 0 while the inner element animates from inset(0 0 100% 0).
 */
export function MaskedReveal({
  children,
  delay = 0,
  reducedMotion = false,
  className = '',
}: MaskedRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const visible = reducedMotion || inView;

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.25 }}
        animate={
          visible
            ? { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
            : { clipPath: 'inset(0 0 100% 0)', opacity: 0.25 }
        }
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
