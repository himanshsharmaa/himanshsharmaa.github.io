import { motion } from 'framer-motion';
import { Command, Volume2, VolumeX } from 'lucide-react';
import { PROFILE, SECTORS, type SectorId } from '@/data/portfolio';

interface TopNavbarProps {
  activeSector: number;
  irisStarted: boolean;
  reducedMotion: boolean;
  audioPlaying: boolean;
  audioMuted: boolean;
  onToggleAudio: () => void;
  onJumpSector: (id: SectorId) => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS: { label: string; id: SectorId; index: number }[] = [
  { label: 'About', id: 'earth', index: 0 },
  { label: 'Capabilities', id: 'nebula', index: 1 },
  { label: 'Projects', id: 'saturn', index: 2 },
  { label: 'Trajectory', id: 'mars', index: 3 },
  { label: 'Comms', id: 'comms', index: 4 },
];

export function TopNavbar({
  activeSector,
  irisStarted,
  reducedMotion,
  audioPlaying,
  audioMuted,
  onToggleAudio,
  onJumpSector,
  onOpenPalette,
}: TopNavbarProps) {
  const revealed = reducedMotion || irisStarted;

  return (
    <motion.header
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: reducedMotion ? 0 : 0.72,
        delay: reducedMotion ? 0 : 0.28,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed top-4 inset-x-0 z-40 px-2 sm:px-6 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Center-weighted smoked glass floating pill */}
        <nav
          aria-label="Primary sector navigation"
          className="pointer-events-auto hull-glass rounded-full px-2.5 sm:px-5 py-2 flex items-center gap-1.5 sm:gap-4 mx-auto max-w-full"
        >
          <button
            type="button"
            onClick={() => onJumpSector(SECTORS[0].anchorId)}
            className="flex items-center gap-2 text-left group shrink-0"
            aria-label="Return to Earth orbital sector"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-[#F8FAFC] shrink-0"
            >
              <polygon
                points="12 2 21 7 21 17 12 22 3 17 3 7"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.55"
              />
              <text
                x="12"
                y="15"
                textAnchor="middle"
                fill="currentColor"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="0.06em"
              >
                HS
              </text>
            </svg>
            <span className="hidden sm:inline tabular-mono text-xs text-[#F8FAFC] whitespace-nowrap">
              {PROFILE.name.toUpperCase()}
            </span>
          </button>

          <span className="hidden md:block h-3.5 w-px bg-white/12" aria-hidden="true" />

          <div className="flex items-center gap-0.5 sm:gap-2 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSector === item.index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onJumpSector(item.id)}
                  className={`relative px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-sans transition-colors duration-300 whitespace-nowrap rounded-full ${
                    isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive &&
                    (reducedMotion ? (
                      <span
                        className="absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10"
                        aria-hidden="true"
                      />
                    ) : (
                      <motion.span
                        layoutId="active-nav-line"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/[0.07] border border-white/15 -z-10"
                        aria-hidden="true"
                      />
                    ))}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:block h-3.5 w-px bg-white/12" aria-hidden="true" />

          {/* Monochrome Interstellar BGM Toggle */}
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioPlaying ? 'Mute Interstellar BGM' : 'Play Interstellar BGM'}
            aria-pressed={audioPlaying}
            className={`inline-flex items-center gap-1.5 rounded border border-white/14 bg-white/[0.03] hover:bg-white/[0.08] px-2 py-1 tabular-mono text-[11px] sm:text-xs transition-colors shrink-0 ${
              audioPlaying ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            {audioMuted || !audioPlaying ? (
              <VolumeX className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden md:inline">{audioPlaying ? 'BGM' : 'MUTE'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette (Ctrl+K or Cmd+K)"
            className="hidden sm:inline-flex items-center gap-1.5 rounded border border-white/14 bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1 tabular-mono text-xs text-[#F8FAFC] interactive-row shrink-0"
          >
            <Command className="w-3 h-3 text-[#94A3B8]" aria-hidden="true" />
            <span>Cmd+K</span>
          </button>
        </nav>

        {/* Subtle monochrome status dot matching Sector 01 reference */}
        <div className="hidden lg:flex pointer-events-auto items-center gap-2 tabular-mono text-xs text-[#94A3B8] shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#F8FAFC] shadow-[0_0_8px_rgba(248,250,252,0.45)]" />
          <span className="text-[#F8FAFC]">{PROFILE.status}</span>
        </div>
      </div>
    </motion.header>
  );
}
