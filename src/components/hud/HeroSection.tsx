import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE, type SectorId } from '@/data/portfolio';

interface HeroSectionProps {
  onJumpSector: (id: SectorId) => void;
}

export function HeroSection({ onJumpSector }: HeroSectionProps) {
  const [firstName, lastName] = PROFILE.name.split(' ');

  return (
    <section
      id="earth"
      data-sector-index="0"
      className="relative min-h-[108vh] flex items-center pt-24 pb-28 px-6 sm:px-10 lg:pl-20 xl:pl-28"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-[490px]">
          <div className="tabular-mono text-xs uppercase text-[#94A3B8] mb-5">
            SECTOR 01 // LEO 408 KM
          </div>

          <h1 className="display-title font-semibold text-[#F8FAFC] text-[clamp(3.2rem,6.5vw,5.6rem)]">
            <span className="block">{firstName}</span>
            <span className="block">{lastName}</span>
          </h1>

          <p className="mt-4 font-display font-medium text-xl sm:text-2xl text-[#F8FAFC]/90 tracking-tight">
            {PROFILE.role}
          </p>

          <p className="mt-5 text-[15px] sm:text-base leading-[1.65] text-[#94A3B8] max-w-lg">
            {PROFILE.heroBio}
          </p>

          {/* Zero solid hero buttons — crisp 1px hairline text CTAs only */}
          <div className="mt-9 flex flex-wrap items-center gap-7">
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
              className="inline-flex items-center gap-1.5 text-sm sm:text-base text-[#94A3B8] hover:text-[#F8FAFC] transition-colors pb-[5px]"
            >
              <span>Download Resume</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
