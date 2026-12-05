import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Search, X } from 'lucide-react';
import { PROFILE, SECTORS, type SectorId } from '@/data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  reducedMotion?: boolean;
  onClose: () => void;
  onJumpSector: (id: SectorId) => void;
}

interface PaletteAction {
  id: string;
  label: string;
  meta: string;
  perform: () => void;
}

export function CommandPalette({
  open,
  reducedMotion = false,
  onClose,
  onJumpSector,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const sectorActions: PaletteAction[] = SECTORS.map((s) => ({
      id: `sector-${s.anchorId}`,
      label: `Warp to ${s.code} ${s.label}`,
      meta: s.telemetry,
      perform: () => {
        onJumpSector(s.anchorId);
        onClose();
      },
    }));

    return [
      ...sectorActions,
      {
        id: 'copy-email',
        label: copiedEmail ? `Copied ${PROFILE.email}` : `Copy Email (${PROFILE.email})`,
        meta: 'DIRECT SIGNAL',
        perform: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
          setCopiedEmail(true);
          window.setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: 'open-resume',
        label: 'Open Resume PDF',
        meta: 'RESUME.PDF',
        perform: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub Profile',
        meta: 'GITHUB.COM/HIMANSHSHARMAA',
        perform: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile',
        meta: 'LINKEDIN.COM/IN/HIMANSHSHARMAA',
        perform: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [copiedEmail, onClose, onJumpSector]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[16vh] px-4 bg-black/65 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg hull-glass-strong rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-4 h-4 text-[#94A3B8] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump sector, copy email, or open resume..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#8595AA] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="max-h-72 overflow-y-auto divide-y divide-white/[0.05]">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center tabular-mono text-xs text-[#94A3B8]">
              NO MATCHING TELEMETRY TARGETS
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={item.perform}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.05] interactive-row"
                >
                  <span className="text-sm text-[#F8FAFC] flex items-center gap-2">
                    {item.id === 'copy-email' ? (
                      copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-[#F8FAFC]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                      )
                    ) : item.id === 'open-resume' ? (
                      <FileText className="w-3.5 h-3.5 text-[#94A3B8]" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                    )}
                    <span>{item.label}</span>
                  </span>
                  <span className="tabular-mono text-xs text-[#94A3B8] shrink-0">
                    {item.meta}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
