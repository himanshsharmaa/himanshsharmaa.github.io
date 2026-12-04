import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface BootSequenceProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

export function BootSequence({ reducedMotion, onComplete }: BootSequenceProps) {
  const [stage, setStage] = useState<'scan' | 'iris' | 'done'>(reducedMotion ? 'done' : 'scan');

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setStage('iris'), 520);
    const t2 = window.setTimeout(() => {
      setStage('done');
      onComplete();
    }, 1050);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reducedMotion, onComplete]);

  if (stage === 'done') return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
      animate={
        stage === 'iris'
          ? { clipPath: 'circle(0% at 50% 50%)', opacity: 0 }
          : { clipPath: 'circle(150% at 50% 50%)', opacity: 1 }
      }
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050608] pointer-events-none select-none"
    >
      <div className="relative flex items-center justify-center w-36 h-36">
        <span className="absolute inset-0 rounded-full border border-white/10" />
        <span className="absolute inset-4 rounded-full border border-white/15 animate-[spin_6s_linear_infinite] border-t-white/60" />
        <span className="absolute inset-9 rounded-full border border-white/10" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#F8FAFC]" />
      </div>
      <div className="mt-6 tabular-mono text-xs uppercase text-[#94A3B8]">
        SYS // ORBITAL TELEMETRY LOCK
      </div>
    </motion.div>
  );
}
