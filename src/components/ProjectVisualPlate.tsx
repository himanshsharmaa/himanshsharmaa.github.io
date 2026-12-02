import type { ProjectEntry } from '../data/projects';

interface ProjectVisualPlateProps {
  project: ProjectEntry;
}

export function ProjectVisualPlate({ project }: ProjectVisualPlateProps) {
  if (project.imageSrc) {
    return (
      <figure className="relative w-full aspect-[16/9] bg-[#13262F] border border-[var(--line-hair)] overflow-hidden group">
        <img
          src={project.imageSrc}
          alt={`${project.title} — ${project.subtitle} interface screen capture`}
          className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05070B]/90 via-[#05070B]/45 to-transparent"
        />
        <figcaption className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between font-telemetry text-[0.72rem] tracking-[0.1em] uppercase text-[var(--ink-secondary)]">
          <span>Verified Production Capture</span>
          <span className="text-[var(--accent-solar)]">{project.code}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className="relative w-full aspect-[16/10] bg-[#070B12] border border-[var(--line-hair)] overflow-hidden p-5 sm:p-7 flex flex-col justify-between"
      aria-label={`${project.title} system architecture diagram`}
    >
      {/* Background orbital coordinate grid */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 400"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`lineGrad-${project.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#84CEEE" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#D4AF7A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#84CEEE" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id={`halo-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF7A" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#05070B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle reference arcs & axes */}
        <circle cx="320" cy="200" r="158" fill="none" stroke="rgba(218,229,240,0.08)" strokeDasharray="3 6" />
        <circle cx="320" cy="200" r="102" fill="none" stroke="rgba(212,175,122,0.12)" />
        <line x1="36" y1="200" x2="604" y2="200" stroke="rgba(218,229,240,0.08)" />
        <circle cx="320" cy="200" r="95" fill={`url(#halo-${project.id})`} />

        {project.id === 'aura' && (
          <g>
            {/* Dual multimodal ingest converging to Llama 2 core -> Edge-TTS */}
            <path
              d="M 96 118 C 190 118, 225 180, 292 192"
              fill="none"
              stroke={`url(#lineGrad-${project.id})`}
              strokeWidth="1.5"
            />
            <path
              d="M 96 282 C 190 282, 225 220, 292 208"
              fill="none"
              stroke="#84CEEE"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <path
              d="M 358 200 C 425 200, 465 200, 534 200"
              fill="none"
              stroke="#D4AF7A"
              strokeWidth="1.75"
            />
            {/* Nodes */}
            <g transform="translate(52, 96)">
              <rect width="128" height="44" rx="2" fill="#0B111C" stroke="rgba(132,206,238,0.45)" />
              <text x="12" y="19" fill="#84CEEE" fontSize="10" fontFamily="IBM Plex Mono, monospace">AUDIO STREAM</text>
              <text x="12" y="34" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">Whisper STT</text>
            </g>
            <g transform="translate(52, 260)">
              <rect width="128" height="44" rx="2" fill="#0B111C" stroke="rgba(132,206,238,0.45)" />
              <text x="12" y="19" fill="#84CEEE" fontSize="10" fontFamily="IBM Plex Mono, monospace">VISION AFFECT</text>
              <text x="12" y="34" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">OpenCV / DeepFace</text>
            </g>
            <g transform="translate(262, 168)">
              <rect width="116" height="64" rx="2" fill="#101826" stroke="#D4AF7A" />
              <text x="14" y="25" fill="#D4AF7A" fontSize="10" fontFamily="IBM Plex Mono, monospace">REASONING</text>
              <text x="14" y="45" fill="#F3F6FA" fontSize="14" fontFamily="Zodiak, serif">Llama 2 Context</text>
            </g>
            <g transform="translate(466, 174)">
              <rect width="124" height="52" rx="2" fill="#0B111C" stroke="rgba(212,175,122,0.55)" />
              <text x="12" y="21" fill="#D4AF7A" fontSize="10" fontFamily="IBM Plex Mono, monospace">&lt;200MS VOICE</text>
              <text x="12" y="39" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">Edge-TTS Out</text>
            </g>
          </g>
        )}

        {project.id === 'ghost' && (
          <g>
            <path d="M 140 120 L 260 120 L 320 180 L 430 180" fill="none" stroke="#84CEEE" strokeOpacity="0.65" strokeWidth="1.5" />
            <path d="M 140 280 L 260 280 L 320 220 L 430 220" fill="none" stroke="#D4AF7A" strokeWidth="1.5" />
            <g transform="translate(44, 96)">
              <rect width="136" height="48" rx="2" fill="#0B111C" stroke="rgba(132,206,238,0.45)" />
              <text x="12" y="20" fill="#84CEEE" fontSize="10" fontFamily="IBM Plex Mono, monospace">SCHEMA TRACE</text>
              <text x="12" y="36" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">SQLite FK Graph</text>
            </g>
            <g transform="translate(44, 256)">
              <rect width="136" height="48" rx="2" fill="#0B111C" stroke="rgba(212,175,122,0.45)" />
              <text x="12" y="20" fill="#D4AF7A" fontSize="10" fontFamily="IBM Plex Mono, monospace">LOG PARSER</text>
              <text x="12" y="36" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">Pandas Residue Scan</text>
            </g>
            <g transform="translate(244, 170)">
              <rect width="144" height="60" rx="2" fill="#101826" stroke="#D4AF7A" />
              <text x="14" y="24" fill="#D4AF7A" fontSize="10" fontFamily="IBM Plex Mono, monospace">AUDIT AGENT</text>
              <text x="14" y="43" fill="#F3F6FA" fontSize="13" fontFamily="Zodiak, serif">Deletion Verifier</text>
            </g>
            <g transform="translate(454, 170)">
              <rect width="140" height="60" rx="2" fill="#0B111C" stroke="rgba(218,229,240,0.35)" />
              <text x="12" y="24" fill="#B2C0CE" fontSize="10" fontFamily="IBM Plex Mono, monospace">ORCHESTRATE&apos;26</text>
              <text x="12" y="43" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">Compliance Report</text>
            </g>
          </g>
        )}

        {project.id === 'sentimentai' && (
          <g>
            <path d="M 164 200 L 236 132 L 380 132 L 456 200" fill="none" stroke="#84CEEE" strokeOpacity="0.65" strokeWidth="1.5" />
            <path d="M 164 200 L 236 268 L 380 268 L 456 200" fill="none" stroke="#D4AF7A" strokeWidth="1.5" />
            <g transform="translate(44, 174)">
              <rect width="122" height="52" rx="2" fill="#0B111C" stroke="rgba(218,229,240,0.35)" />
              <text x="12" y="21" fill="#8D9FB0" fontSize="10" fontFamily="IBM Plex Mono, monospace">INGEST</text>
              <text x="12" y="38" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">Text Payload</text>
            </g>
            <g transform="translate(236, 104)">
              <rect width="150" height="54" rx="2" fill="#101826" stroke="rgba(132,206,238,0.5)" />
              <text x="12" y="22" fill="#84CEEE" fontSize="10" fontFamily="IBM Plex Mono, monospace">TRANSFORMER</text>
              <text x="12" y="40" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">DistilBERT Context</text>
            </g>
            <g transform="translate(236, 240)">
              <rect width="150" height="54" rx="2" fill="#101826" stroke="rgba(212,175,122,0.55)" />
              <text x="12" y="22" fill="#D4AF7A" fontSize="10" fontFamily="IBM Plex Mono, monospace">LEXICON</text>
              <text x="12" y="40" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">VADER Polarity</text>
            </g>
            <g transform="translate(456, 172)">
              <rect width="140" height="56" rx="2" fill="#0B111C" stroke="#D4AF7A" />
              <text x="12" y="22" fill="#D4AF7A" fontSize="10" fontFamily="IBM Plex Mono, monospace">FASTAPI + DB</text>
              <text x="12" y="40" fill="#F3F6FA" fontSize="12" fontFamily="Switzer, sans-serif">SQLite Scoring</text>
            </g>
          </g>
        )}
      </svg>

      <div className="pt-3 border-t border-[var(--line-hair)] flex items-center justify-between font-telemetry text-[0.72rem] tracking-[0.1em] uppercase text-[var(--ink-muted)]">
        <span>System Architecture Schematic</span>
        <span className="text-[var(--accent-solar)]">{project.code}</span>
      </div>
    </div>
  );
}
