import { AnimatePresence, motion } from 'framer-motion';
import type { MouseEvent } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks } from '../data/profile';
import Container from './Container';

interface NavbarProps {
  activeSection: string;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigate: (event: MouseEvent<HTMLElement>, hash: string) => void;
}

export default function Navbar({
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
}: NavbarProps) {
  const navItems = navLinks;

  return (
    <header className="safe-header fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[var(--bg)]/80 shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-2xl xl:rounded-full">
      <Container className="flex items-center justify-between py-3">
        <a
          href="#intro"
          onClick={(event) => onNavigate(event, '#intro')}
          aria-label="Himansh Sharma — home"
          className="group inline-flex items-center gap-3 whitespace-nowrap text-sm font-bold tracking-[0.2em] text-[var(--text-main)] sm:gap-4 font-body"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-[var(--text-main)] shadow-[0_0_30px_rgba(145,216,242,0.15)] transition group-hover:border-[var(--glacier-cyan)]/50 group-hover:bg-white/10 font-body">
            HS
          </span>
          <span className="hidden whitespace-nowrap font-body text-xs text-[var(--text-secondary)] sm:inline sm:text-sm">HIMANSH SHARMA</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 backdrop-blur-xl lg:flex" aria-label="Main navigation">
            {navItems.map((link) => {
              const linkId = link.href.slice(1);
              const isActive =
                activeSection === linkId ||
                (activeSection === 'about' && linkId === 'engineering-focus');

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => onNavigate(event, link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'text-[var(--text-main)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/15"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  ) : null}
                  <span className="font-body relative z-10 whitespace-nowrap">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="font-body inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[var(--text-secondary)] transition-colors hover:border-[var(--glacier-cyan)]/50 hover:bg-white/10 hover:text-[var(--text-main)] lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FiX className="h-5 w-5" aria-hidden="true" /> : <FiMenu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden rounded-b-2xl border-t border-white/10 bg-[var(--bg)]/95 backdrop-blur-2xl lg:hidden"
          >
            <Container className="py-4">
              <div className="glass-panel grid gap-2 rounded-3xl p-3">
                {navItems.map((link) => {
                  const linkId = link.href.slice(1);
                  const isActive =
                    activeSection === linkId ||
                    (activeSection === 'about' && linkId === 'engineering-focus');

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(event) => onNavigate(event, link.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`font-body whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        isActive ? 'bg-white/10 text-[var(--text-main)] ring-1 ring-white/15' : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-main)]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
