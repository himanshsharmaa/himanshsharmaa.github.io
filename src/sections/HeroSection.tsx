import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { FiArrowRight, FiGithub, FiLinkedin, FiDownload, FiExternalLink, FiMail, FiPhone } from 'react-icons/fi';
import { socialLinks, impactMetrics, contactLinks } from '../data/profile';
import MagneticButton from '../components/MagneticButton';
import Container from '../components/Container';

const heroParentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const heroChildVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
}

const lineVariants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

const roleVariants = {
  hidden: { y: 24 },
  visible: { y: 0 },
  exit: { y: -24 },
};

const ROLES = ['AI/ML Engineer', 'AI Systems Builder', 'Full-Stack Developer'];

function RoleSwitcher() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  return (
    <span className="block min-h-[1.3em] overflow-hidden pb-2 leading-[1.18]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={ROLES[roleIndex]}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          exit={shouldReduceMotion ? undefined : 'exit'}
          variants={roleVariants}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="block whitespace-nowrap font-display italic text-glacier-cyan"
        >
          {ROLES[roleIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface HeroSectionProps {
  onNavigate: (event: ReactMouseEvent<HTMLElement>, hash: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="intro" className="hero-section relative flex w-full flex-col items-start justify-center bg-transparent py-24 text-left" aria-labelledby="hero-title">
      <Container>
        <motion.div initial="hidden" animate="visible" variants={heroParentVariants} className="relative z-10 w-full">
          <div className="flex max-w-[42rem] flex-col items-start text-left">
            <motion.p variants={heroChildVariants} className="pointer-events-auto mb-5 inline-flex w-fit max-w-full flex-nowrap items-start gap-2 rounded-full border border-glacier-cyan/25 bg-deep-space/75 px-3.5 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.16em] text-glacier-cyan backdrop-blur-xl">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-glacier-cyan" aria-hidden="true" />
              <span className="min-w-0">B.TECH CSE '27 · OPEN TO RELOCATION & REMOTE</span>
            </motion.p>

            <motion.h1 id="hero-title" variants={heroChildVariants} className="font-display text-[clamp(3rem,7vw,6.8rem)] font-medium leading-[0.91] tracking-[-0.045em] text-text-main">
              <span className="block overflow-hidden pb-1">
                <motion.span variants={lineVariants} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="block text-text-main">
                  Himansh Sharma
                </motion.span>
              </span>
              <span className="block pt-1">
                <RoleSwitcher />
              </span>
            </motion.h1>

            <motion.p variants={heroChildVariants} className="pointer-events-auto mt-5 max-w-2xl font-body text-lg font-normal leading-relaxed tracking-wide text-text-secondary md:text-xl">
              Computer Science student building production YOLOv8 pipelines, multimodal AI systems, and scalable full-stack applications.
            </motion.p>

            <motion.div variants={heroChildVariants} className="pointer-events-auto mt-7 flex flex-wrap justify-start gap-3">
              <MagneticButton href="#projects" onClick={(event) => onNavigate(event, '#projects')} variant="primary">
                View Projects <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="/Resume.pdf" external variant="secondary">
                <FiDownload className="h-4 w-4" aria-hidden="true" /> Download Resume
              </MagneticButton>
            </motion.div>

            <motion.div variants={heroChildVariants} className="pointer-events-auto mt-7 flex flex-wrap items-center justify-start gap-2.5" aria-label="Social profiles">
              {socialLinks.map((link) => {
                const iconMap: Record<string, typeof FiLinkedin> = { LinkedIn: FiLinkedin, GitHub: FiGithub };
                const Icon = iconMap[link.label] || FiExternalLink;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-glacier-cyan/20 bg-deep-space/70 text-silver transition-colors hover:border-glacier-cyan/50 hover:text-white"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            variants={heroChildVariants}
            className="pointer-events-auto mt-12 grid w-full auto-rows-fr grid-cols-2 gap-4 lg:grid-cols-4"
            role="list"
            aria-label="Key impact metrics"
          >
            {impactMetrics.map((stat) => (
              <div
                key={stat.index}
                className="h-full rounded-xl border border-glacier-cyan/15 bg-deep-space/65 p-4 backdrop-blur-xl glass-panel"
                role="listitem"
              >
                <span className="mb-1 block font-mono text-xs font-medium text-champagne">{stat.index}</span>
                <span className="mb-1 block font-body text-3xl font-semibold tabular-nums text-text-main">{stat.value}</span>
                <span className="block font-body text-sm text-silver">{stat.label}</span>
                <span className="mt-1 block font-body text-xs text-glacier-cyan/90">{stat.context}</span>
              </div>
            ))}
          </motion.div>

          {/* Contact info bar */}
          <motion.div variants={heroChildVariants} className="pointer-events-auto mt-10 flex flex-wrap items-center justify-start gap-6 text-sm font-body text-text-secondary">
            <a href={contactLinks.email} className="flex items-center gap-2 hover:text-glacier-cyan transition-colors" aria-label="Email">
              <FiMail className="h-4 w-4" aria-hidden="true" />
              <span>himanshsharma046@gmail.com</span>
            </a>
            <a href={contactLinks.phone} className="flex items-center gap-2 hover:text-glacier-cyan transition-colors" aria-label="Phone">
              <FiPhone className="h-4 w-4" aria-hidden="true" />
              <span>+91 7678609018</span>
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}