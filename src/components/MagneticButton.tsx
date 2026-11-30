import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from 'framer-motion';

interface MagneticButtonProps extends Omit<HTMLMotionProps<'a'>, 'href'> {
  href: string;
  external?: boolean;
  variant?: 'primary' | 'secondary';
}

export default function MagneticButton({
  children,
  href,
  external = false,
  variant = 'primary',
  className,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 350, damping: 25 });
  const ySpring = useSpring(y, { stiffness: 350, damping: 25 });

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(Math.max(-6, Math.min(6, (e.clientX - rect.left - rect.width / 2) * 0.12)));
    y.set(Math.max(-6, Math.min(6, (e.clientY - rect.top - rect.height / 2) * 0.12)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClasses =
      'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-3 font-body text-sm font-semibold text-text-main transition-colors duration-200 backdrop-blur-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glacier-cyan';

  const variantClasses =
    variant === 'primary'
        ? 'border-glacier-cyan/40 bg-gradient-to-r from-glacier-cyan/15 to-glacier-cyan/20 shadow-[0_8px_24px_rgba(145,216,242,0.12)] hover:border-glacier-cyan/60 hover:from-glacier-cyan/20 hover:to-glacier-cyan/25'
        : 'border-champagne/25 bg-deep-space/70 hover:border-champagne/45 hover:bg-deep-space/90';

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover="hover"
      className={`${baseClasses} ${variantClasses} ${className ?? ''}`}
      {...props}
    >
      <motion.span style={{ x: xSpring, y: ySpring }} className="relative flex h-5 items-center overflow-hidden">
        <motion.span
          variants={{ initial: { y: 0 }, hover: { y: '-110%' } }}
          initial="initial"
          className="flex h-5 items-center gap-2 whitespace-nowrap leading-none"
        >
          {children}
        </motion.span>
        <motion.span
          aria-hidden="true"
          variants={{ initial: { y: '110%' }, hover: { y: 0 } }}
          initial="initial"
          className="absolute inset-0 flex h-5 items-center gap-2 whitespace-nowrap leading-none"
        >
          {children}
        </motion.span>
      </motion.span>
    </motion.a>
  );
}
