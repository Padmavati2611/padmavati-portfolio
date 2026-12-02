import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const Contact: React.FC = () => {
  const { data } = usePortfolio();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <>
      <hr className="model-divider" />
      <section className="section-wrapper !pt-14" id="contact">
        <div className="section-eyebrow">Let&apos;s Connect</div>
        <h2 className="section-title">Get In Touch</h2>

        <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] glass p-8 sm:p-12 text-center">
          <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-[var(--accent)]/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-violet-500/15 blur-3xl pointer-events-none" />

          <div className="relative">
            <h3 className="font-serif-fraunces text-2xl sm:text-3xl font-bold text-[var(--dark)] max-w-2xl mx-auto leading-tight">
              Open to Internship Opportunities, Full Stack Development Roles,
              and AI/ML Projects.
            </h3>
            <p className="text-sm text-[var(--muted)] mt-3 max-w-xl mx-auto leading-relaxed">
              Have an opportunity, collaboration, or project in mind? I&apos;d love
              to hear from you.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <button
                onClick={() => copyToClipboard(data.personalInfo.email, 'email')}
                className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--dark)] text-white hover:bg-[var(--brown)] text-sm font-semibold transition-all cursor-pointer shadow-md"
                title="Copy email address"
              >
                <Mail className="w-4 h-4" />
                <span>
                  {copiedKey === 'email' ? 'Email copied!' : 'Copy Email'}
                </span>
                {copiedKey === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-300" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60" />
                )}
              </button>

              <a
                href={`mailto:${data.personalInfo.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--white)] text-[var(--text)] hover:text-[var(--accent)] border border-[var(--border)] hover:border-[var(--accent)] text-sm font-semibold transition-all"
              >
                <span>Send Email</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-9 text-left">
              <div className="bg-[var(--white)]/70 border border-[var(--border)] rounded-xl p-4">
                <Mail className="w-4 h-4 text-[var(--accent)] mb-2" />
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[var(--muted)]">
                  Email
                </div>
                <button
                  onClick={() => copyToClipboard(data.personalInfo.email, 'email-card')}
                  className="text-xs font-medium text-[var(--dark)] hover:text-[var(--accent)] transition-colors break-all text-left cursor-pointer"
                >
                  {copiedKey === 'email-card' ? 'Copied!' : data.personalInfo.email}
                </button>
              </div>

              <div className="bg-[var(--white)]/70 border border-[var(--border)] rounded-xl p-4">
                <Phone className="w-4 h-4 text-[var(--accent)] mb-2" />
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[var(--muted)]">
                  Phone
                </div>
                <button
                  onClick={() => copyToClipboard(data.personalInfo.phone, 'phone-card')}
                  className="text-xs font-medium text-[var(--dark)] hover:text-[var(--accent)] transition-colors text-left cursor-pointer"
                >
                  {copiedKey === 'phone-card' ? 'Copied!' : data.personalInfo.phone}
                </button>
              </div>

              <a
                href={data.personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[var(--white)]/70 hover:bg-[var(--accent-light)] border border-[var(--border)] hover:border-[var(--accent)] rounded-xl p-4 transition-all"
              >
                <Linkedin className="w-4 h-4 text-[var(--accent)] mb-2" />
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[var(--muted)]">
                  LinkedIn
                </div>
                <div className="text-xs font-medium text-[var(--dark)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1">
                  Connect <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>

              <a
                href={data.personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[var(--white)]/70 hover:bg-[var(--accent-light)] border border-[var(--border)] hover:border-[var(--accent)] rounded-xl p-4 transition-all"
              >
                <Github className="w-4 h-4 text-[var(--accent)] mb-2" />
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[var(--muted)]">
                  GitHub
                </div>
                <div className="text-xs font-medium text-[var(--dark)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1">
                  View Profile <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
