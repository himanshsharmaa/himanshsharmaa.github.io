import { FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi';
import Container from '../components/Container';

const footerLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/himanshsharmaa', Icon: FiLinkedin },
  { label: 'GitHub', href: 'https://github.com/himanshsharmaa', Icon: FiGithub },
];

export default function FooterSection() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-transparent py-8">
      <Container className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-['Inter'] text-sm text-slate-300">
            Designed &amp; built by <a href="https://www.linkedin.com/in/himanshsharmaa" className="font-semibold text-slate-200 transition hover:text-sky-200">Himansh Sharma</a>
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">Engineering intelligent systems and scalable web products.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {footerLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-300/40 hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}

          <a
            href="#intro"
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 font-['Inter'] text-sm font-semibold text-slate-300 transition hover:border-sky-300/40 hover:bg-white/10 hover:text-white"
          >
            Back to top
            <FiArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}