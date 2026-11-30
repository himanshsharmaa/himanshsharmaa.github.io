import { motion } from 'framer-motion';
import type { MouseEvent } from 'react';
import { FiCode, FiCpu, FiDatabase, FiLayers } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import Container from '../components/Container';
import { skillGroups } from '../data/skills';

const categoryIcons = [FiCode, FiCpu, FiDatabase, FiLayers];

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
  },
};

const pillVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ease: [0.16, 1, 0.3, 1] },
  },
};

export default function SkillsSection() {
  const setSpotlight = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="w-full bg-transparent py-24">
      <Container>
        <SectionHeading id="skills-heading" title="Core skills and tools" description="Frontend, backend, databases, AI/ML, and developer tooling used across production and experimental projects." />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
          variants={containerVariants}
          className="grid w-full grid-cols-1 gap-6 md:grid-cols-2"
        >
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              variants={cardVariants}
              onMouseMove={setSpotlight}
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="glass-panel spotlight-surface flex h-full flex-col rounded-2xl p-6 text-left md:p-8"
            >
              <div className="mb-5 flex min-w-0 items-center gap-3">
                <span className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-glacier-cyan">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-glacier-cyan/20 bg-glacier-cyan/10 text-glacier-cyan">
                  {(() => {
                    const Icon = categoryIcons[i] ?? FiLayers;
                    return <Icon className="h-4 w-4" aria-hidden="true" />;
                  })()}
                </span>
                <p className="min-w-0 font-body text-xs font-bold uppercase tracking-[0.2em] text-silver md:text-sm">{group.title}</p>
              </div>
              <motion.div variants={containerVariants} className="flex flex-grow flex-wrap items-start gap-2.5">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    variants={pillVariants}
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-body text-sm font-normal text-silver transition-colors hover:border-glacier-cyan/40 hover:bg-glacier-cyan/10 hover:text-main"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}