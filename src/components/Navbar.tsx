import { useCallback, useEffect, useRef } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { HEADER_NAV_STAGES, useOrbitalStage } from '../context/OrbitalStageContext';

export function Navbar() {
  const { stages, activeStage, scrolled, menuOpen, setMenuOpen, navigateTo } = useOrbitalStage();

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const prevMenuOpenRef = useRef<boolean>(false);
  const restoreFocusOnCloseRef = useRef<boolean>(true);

  const closeMenu = useCallback(
    (restoreFocus: boolean) => {
      restoreFocusOnCloseRef.current = restoreFocus;
      setMenuOpen(false);
    },
    [setMenuOpen],
  );

  // Focus first drawer link on open; restore focus to trigger when closed via Escape/button
  useEffect(() => {
    const wasOpen = prevMenuOpenRef.current;
    prevMenuOpenRef.current = menuOpen;

    if (menuOpen && !wasOpen) {
      requestAnimationFrame(() => {
        firstLinkRef.current?.focus({ preventScroll: true });
      });
    } else if (!menuOpen && wasOpen && restoreFocusOnCloseRef.current) {
      requestAnimationFrame(() => {
        triggerRef.current?.focus({ preventScroll: true });
      });
    }
  }, [menuOpen]);

  // Escape key & Tab focus trap inside mobile header + drawer while open
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }

      if (e.key === 'Tab') {
        const drawer = drawerRef.current;
        const trigger = triggerRef.current;
        if (!drawer) return;

        const drawerFocusable = Array.from(
          drawer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        const focusables = trigger ? [trigger, ...drawerFocusable] : drawerFocusable;
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey && (active === first || !focusables.includes(active as HTMLElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !focusables.includes(active as HTMLElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        closeMenu(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, closeMenu]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    fromMobileDrawer: boolean,
  ) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const targetId = href.slice(1);
    if (fromMobileDrawer) {
      closeMenu(false);
    }
    navigateTo(targetId);

    if (fromMobileDrawer) {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        if (!targetEl.hasAttribute('tabindex')) {
          targetEl.setAttribute('tabindex', '-1');
        }
        targetEl.focus({ preventScroll: true });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[70] transition-colors duration-300 ${
          menuOpen
            ? 'orbital-header-menu-open'
            : scrolled
              ? 'orbital-header-scrolled'
              : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="orbital-frame flex items-center justify-between h-16 gap-4">
          <a
            href="#intro"
            onClick={(e) => handleLinkClick(e, '#intro', false)}
            className="inline-flex items-center gap-3 min-h-[44px] whitespace-nowrap text-[var(--ink-primary)] hover:text-[var(--accent-solar)] no-underline group shrink-0"
          >
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[var(--accent-solar)] transition-transform duration-300 group-hover:scale-125 shrink-0"
            />
            <span className="font-medium tracking-[-0.01em] text-[0.95rem]">Himansh Sharma</span>
            <span className="hidden xl:inline font-telemetry text-[0.72rem] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              Orbital Archive
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {HEADER_NAV_STAGES.map((stage) => {
              const isActive = activeStage === stage.stageIndex;
              return (
                <a
                  key={stage.id}
                  href={`#${stage.id}`}
                  onClick={(e) => handleLinkClick(e, `#${stage.id}`, false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative inline-flex items-center min-h-[44px] whitespace-nowrap text-[0.875rem] tracking-[0.01em] no-underline ${
                    isActive
                      ? 'text-[var(--ink-primary)] font-medium'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {stage.navLabel}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-2 h-[1px] bg-[var(--accent-solar)] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}

            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] pl-3 border-l border-[var(--line-hair)] whitespace-nowrap text-[0.875rem] text-[var(--accent-solar)] hover:text-[#ebd2aa] no-underline"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => {
              if (menuOpen) {
                closeMenu(true);
              } else {
                setMenuOpen(true);
              }
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-orbital-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-2 text-[var(--ink-primary)] hover:text-[var(--accent-solar)]"
          >
            <span className="font-telemetry text-[0.72rem] tracking-[0.12em] uppercase">
              {menuOpen ? 'Close' : 'Index'}
            </span>
            {menuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={drawerRef}
          id="mobile-orbital-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          data-lenis-prevent
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-[65] mobile-orbital-drawer px-6 py-7 overflow-y-auto overscroll-contain flex flex-col justify-between"
        >
          <nav aria-label="Mobile stage links" className="flex flex-col">
            {stages.map((stage, idx) => {
              const isCurrent = activeStage === stage.stageIndex;
              return (
                <a
                  key={stage.id}
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={`#${stage.id}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={(e) => handleLinkClick(e, `#${stage.id}`, true)}
                  className={`flex items-center justify-between py-3.5 border-b border-[var(--line-hair)] no-underline min-h-[48px] transition-colors ${
                    isCurrent ? 'border-b-[var(--accent-solar)]' : ''
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-telemetry text-xs text-[var(--accent-solar)]">{stage.index}</span>
                    <span
                      className={`font-editorial text-2xl ${
                        isCurrent ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {stage.navLabel}
                    </span>
                    <span className="font-telemetry text-[0.68rem] tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                      {stage.hudLabel}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 ${isCurrent ? 'text-[var(--accent-solar)]' : 'text-[var(--ink-muted)]'}`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[var(--line-hair)] flex flex-col gap-3">
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary w-full justify-between"
            >
              <span>Download Resume (PDF)</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
