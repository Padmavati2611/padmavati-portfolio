import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const Footer: React.FC = () => {
  const { data } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative z-[1] border-t border-[var(--border)] mt-8">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-8 h-8 rounded-lg bg-[var(--accent-light)] border border-[#e8c49a] flex items-center justify-center text-[var(--accent)]">
                <Code2 className="w-4 h-4" />
              </span>
              <span className="font-serif-fraunces text-lg font-bold text-[var(--dark)]">
                {data.personalInfo.name}
              </span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              Full Stack Developer &amp; AI/ML enthusiast building intelligent,
              scalable, and user-friendly applications. Currently open to
              internships, full stack roles, and AI/ML projects.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8">
            <div>
              <div className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[var(--muted)] mb-3">
                Navigate
              </div>
              <ul className="space-y-2 text-xs">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[var(--muted)] mb-3">
                Connect
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={data.personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={data.personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${data.personalInfo.email}`}
                  className="p-2 rounded-lg border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
                  title="Email"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[var(--muted)]">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-semibold text-[var(--dark)]">
              {data.personalInfo.name}
            </span>{' '}
            • Full Stack Developer | AI/ML Enthusiast
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors cursor-pointer"
            title="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
