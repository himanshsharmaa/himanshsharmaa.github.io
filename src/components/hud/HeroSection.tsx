import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE, type SectorId } from '@/data/portfolio';

interface HeroSectionProps {
  irisStarted: boolean;
  reducedMotion: boolean;
  onJumpSector: (id: SectorId) => void;
}

export function HeroSection({ irisStarted, reducedMotion, onJumpSector }: HeroSectionProps) {
  const [firstName, lastName] = PROFILE.name.split(' ');
  const revealed = reducedMotion || irisStarted;

  const lineUnmask = (step: number) =>
    reducedMotion
      ? {}
      : {
          initial: { y: '112%', opacity: 0 },
          animate: revealed ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 },
          transition: {
            duration: 0.85,
            delay: 0.24 + 0.085 * step,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <section
      id="earth"
      data-sector-index="0"
      className="relative min-h-[108vh] flex items-center pt-24 pb-28 px-6 sm:px-10 lg:pl-20 xl:pl-28"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-[490px]">
          <div className="overflow-hidden mb-5">
            <motion.div
              {...lineUnmask(0)}
              className="tabular-mono text-xs uppercase text-[#94A3B8]"
            >
              SECTOR 01 // LEO 408 KM
            </motion.div>
          </div>

          <h1 className="display-title font-semibold text-[#F8FAFC] text-[clamp(3.1rem,6.5vw,5.6rem)] pb-1">
            <span className="block overflow-hidden">
              <motion.span {...lineUnmask(1)} className="block">
                {firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span {...lineUnmask(2)} className="block">
                {lastName}
              </motion.span>
            </span>
          </h1>

          <div className="overflow-hidden mt-4">
            <motion.p
              {...lineUnmask(3)}
              className="font-display font-medium text-xl sm:text-2xl text-[#F8FAFC]/90 tracking-tight"
            >
              {PROFILE.role}
            </motion.p>
          </div>

          <div className="overflow-hidden mt-5">
            <motion.p
              {...lineUnmask(4)}
              className="text-[15px] sm:text-base leading-[1.65] text-[#94A3B8] max-w-lg"
            >
              {PROFILE.heroBio}
            </motion.p>
          </div>

          {/* Zero solid hero buttons — crisp 1px hairline text CTAs only */}
          <div className="overflow-hidden mt-9">
            <motion.div
              {...lineUnmask(5)}
              className="flex flex-wrap items-center gap-7"
            >
              <button
                type="button"
                onClick={() => onJumpSector('saturn')}
                className="cta-hairline text-sm sm:text-base font-medium"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Himansh_Sharma_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-row inline-flex items-center gap-1.5 text-sm sm:text-base text-[#94A3B8] hover:text-[#F8FAFC] pb-[5px]"
              >
                <span>Download Resume</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
