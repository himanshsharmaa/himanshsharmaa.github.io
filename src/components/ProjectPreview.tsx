import { motion, useReducedMotion } from 'framer-motion';

interface ProjectPreviewProps {
  projectTitle: string;
}

const transition = { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const };

function WindowHeader({ title }: { title: string }) {
  return (
    <div className="flex h-7 shrink-0 items-center gap-3 border-b border-glacier-cyan/10 px-3 font-mono text-[10px] text-text-secondary/70">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-glacier-cyan/25" />
        <span className="h-2 w-2 rounded-full bg-glacier-cyan/25" />
        <span className="h-2 w-2 rounded-full bg-glacier-cyan/25" />
      </div>
      <span>{title}</span>
    </div>
  );
}

export default function ProjectPreview({ projectTitle }: ProjectPreviewProps) {
  const shouldReduceMotion = useReducedMotion();
  const animateIn = shouldReduceMotion ? {} : { initial: { opacity: 0, y: 6 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

  if (projectTitle === 'Ghost Data Deletion Audit Agent') {
    return (
      <div aria-hidden="true" className="flex h-48 w-full flex-col justify-between bg-deep-space/80">
        <WindowHeader title="verification_flow" />
        <div className="flex flex-1 items-center justify-center gap-2 px-4 py-3 font-mono text-[9px] text-silver sm:gap-3 sm:text-[10px]">
          {['Deletion request', 'SQL + logs', 'Audit report'].map((step, index) => (
            <div key={step} className="flex min-w-0 items-center gap-2 sm:gap-3">
              <span className="rounded-lg border border-glacier-cyan/10 bg-deep-space/50 px-2 py-2 text-center">
                {step}
              </span>
              {index < 2 && <span className="text-text-secondary/50" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-glacier-cyan/20 to-transparent" />
      </div>
    );
  }

  if (projectTitle === 'SentimentAI') {
    return (
      <div aria-hidden="true" className="flex h-48 w-full flex-col bg-deep-space/80">
        <WindowHeader title="sentiment_pipeline" />
        <div className="flex flex-1 flex-wrap items-center justify-center gap-2 px-4 py-4 font-mono text-[9px] text-silver sm:gap-3 sm:text-[10px]">
          {['DistilBERT + VADER', 'FastAPI', 'SQLite'].map((step, index) => (
            <div key={step} className="flex items-center gap-2 sm:gap-3">
              <span className="rounded-lg border border-glacier-cyan/10 bg-deep-space/50 px-2.5 py-2">
                {step}
              </span>
              {index < 2 && <span className="text-text-secondary/50" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectTitle === 'Aura') {
    return (
      <div aria-hidden="true" className="relative flex h-48 w-full items-center justify-center bg-deep-space/80">
        <span className="absolute right-4 top-4 rounded-full border border-glacier-cyan/20 bg-glacier-cyan/[0.06] px-2.5 py-1 font-mono text-[9px] tracking-wide text-glacier-cyan">
                          {'<' + '200ms'}
        </span>
        <div className="relative flex h-24 w-24 items-center justify-center">
          {!shouldReduceMotion && (
            <>
              <motion.span
                animate={{ scale: [1, 1.28, 1], opacity: [0.28, 0.08, 0.28] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full border border-glacier-cyan/50"
              />
              <motion.span
                animate={{ scale: [1.18, 1, 1.18], opacity: [0.08, 0.24, 0.08] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-1 rounded-full border border-glacier-cyan/30"
              />
            </>
          )}
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-glacier-cyan/30 bg-glacier-cyan/10 shadow-[0_0_34px_rgba(145,216,242,0.22)]">
            <span className="h-2.5 w-2.5 rounded-full bg-glacier-cyan shadow-[0_0_18px_rgba(145,216,242,0.7)]" />
          </div>
        </div>
        <div className="absolute bottom-5 flex h-5 items-center gap-1" aria-hidden="true">
          {[7, 12, 17, 10, 15, 8, 13, 6, 11].map((height, index) => (
            <motion.span
              key={index}
              animate={shouldReduceMotion ? undefined : { scaleY: [0.55, 1, 0.65, 0.9, 0.55] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut', delay: index * 0.07 }}
              style={{ height }}
              className="w-0.5 origin-center rounded-full bg-glacier-cyan/70"
            />
          ))}
        </div>
      </div>
    );
  }

  if (projectTitle === 'Examify') {
    return (
      <div aria-hidden="true" className="flex h-48 w-full flex-col bg-deep-space/80">
        <WindowHeader title="role_access" />
        <div className="grid flex-1 grid-cols-3 gap-2.5 px-4 py-4 sm:px-6">
          {['Role-based access', 'Automated evaluation', 'Result processing'].map((label, index) => (
            <motion.div
              key={label}
              {...animateIn}
              transition={{ ...transition, delay: shouldReduceMotion ? 0 : index * 0.1 }}
              className="flex flex-col items-center justify-center gap-3 rounded-xl border border-glacier-cyan/10 bg-deep-space/50 px-2"
            >
              <span className="text-center font-mono text-[9px] leading-relaxed text-silver sm:text-[10px]">{label}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-glacier-cyan/30 bg-glacier-cyan/[0.07]">
                <span className="h-1.5 w-1.5 rounded-full bg-glacier-cyan" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex h-48 w-full items-center justify-center bg-deep-space/80">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-glacier-cyan/20 bg-deep-space/50 font-mono text-xs text-silver">
        {projectTitle.charAt(0)}
      </div>
    </div>
  );
}