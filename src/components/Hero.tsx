import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  Copy,
  Check,
  Sparkles,
  Code2,
  BrainCircuit,
  Rocket,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const RIBBON = [
  'Full Stack Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Python',
  'React & Next.js',
  'Node & Express',
  'REST APIs',
  'PostgreSQL',
  'MongoDB',
  'Tailwind CSS',
  'Flask & FastAPI',
  'Deployment',
];

export const Hero: React.FC = () => {
  const { data } = usePortfolio();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    showToast(`${label} copied to clipboard!`);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex items-center pt-24 pb-8 sm:pb-10 lg:pt-28 lg:pb-12"
    >
      <div className="max-w-[1300px] mx-auto px-6 sm:px-10 lg:px-16 w-full">
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[var(--dark)] text-white px-4 py-3 rounded-xl shadow-2xl border border-[var(--accent)] animate-in fade-in slide-in-from-bottom duration-200">
            <CheckCircle className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT */}
          <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1">
            <h1 className="font-serif-fraunces text-[clamp(2.9rem,5.6vw,4.8rem)] font-black leading-[1.02] tracking-[-0.03em] text-[var(--dark)] mb-4">
              {data.personalInfo.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] font-medium text-[var(--muted)] tracking-[0.08em] uppercase mb-5">
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                Full Stack Development
              </span>
              <span className="text-[var(--border)]">•</span>
              <span className="inline-flex items-center gap-1.5">
                <BrainCircuit className="w-3.5 h-3.5 text-[var(--accent)]" />
                Artificial Intelligence &amp; ML
              </span>
              <span className="text-[var(--border)]">•</span>
              <span>Python &amp; Web Apps</span>
            </div>

            <p className="text-[1.02rem] text-[var(--muted)] leading-[1.8] max-w-[540px] mb-7 font-normal">
              {data.personalInfo.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-6">
              <button
                onClick={() => scrollTo('#projects')}
                className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--dark)] text-white hover:bg-[var(--brown)] text-[0.88rem] font-semibold tracking-[0.02em] transition-all shadow-md active:translate-y-0.5 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Prominent call-to-action */}
            <div className="glass w-full max-w-[560px] rounded-xl p-4 flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-[var(--accent-light)] border border-[#e8c49a] flex items-center justify-center text-[var(--accent)] shrink-0">
                <Rocket className="w-4 h-4" />
              </span>
              <p className="text-[0.8rem] leading-relaxed text-[var(--text)]">
                <span className="font-semibold">Open to Internship Opportunities,
                Full Stack Development Roles, and AI/ML Projects.</span>
                <span className="text-[var(--muted)]"> Let&apos;s build something
                intelligent, scalable, and useful.</span>
              </p>
            </div>
          </div>

          {/* RIGHT: Photo card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
            <div className="photo-card float-slow">
              <div className="photo-wrap">
                {data.personalInfo.profileImage ? (
                  <div className="relative">
                    <img
                      src={data.personalInfo.profileImage}
                      alt="Padmavati B — Full Stack Developer and AI/ML Enthusiast"
                      className="photo-img"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[4/4.5] flex flex-col items-center justify-center bg-[var(--surface)] p-6 text-center text-[var(--muted)]">
                    <div className="w-20 h-20 rounded-full bg-[var(--border)] flex items-center justify-center font-serif-fraunces text-3xl font-black text-[var(--brown)] mb-3 shadow-inner">
                      P
                    </div>
                    <div className="font-serif-fraunces text-base font-bold text-[var(--dark)] mb-1">
                      {data.personalInfo.name}
                    </div>
                    <p className="text-xs text-[var(--muted)] max-w-[200px]">
                      Full Stack Developer | AI/ML Enthusiast
                    </p>
                  </div>
                )}

                <div className="photo-info">
                  <div>
                    <div className="photo-info-name">{data.personalInfo.name}</div>
                    <div className="photo-info-role">
                      Full Stack Developer | AI/ML Enthusiast
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-chips">
                <div className="chip flex items-center justify-between gap-1 group">
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.email, 'Email')}
                    className="flex items-center gap-1.5 flex-1 min-w-0 text-left cursor-pointer hover:text-[var(--accent)]"
                    title="Click to copy email address"
                  >
                    <span className="chip-icon">✉</span>
                    <span className="truncate">
                      {copiedKey === 'Email' ? 'Copied!' : data.personalInfo.email}
                    </span>
                  </button>
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.email, 'Email')}
                    className="p-1 rounded text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--surface)] transition-colors shrink-0 cursor-pointer"
                    title="Copy email to clipboard"
                  >
                    {copiedKey === 'Email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={data.personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip"
                  title="LinkedIn Profile"
                >
                  <span className="chip-icon">🔗</span>
                  <span>LinkedIn</span>
                </a>

                <a
                  href={data.personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip"
                  title="GitHub Profile"
                >
                  <span className="chip-icon">💻</span>
                  <span>GitHub</span>
                </a>

                <div className="chip flex items-center justify-between gap-1 group">
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.phone, 'Phone number')}
                    className="flex items-center gap-1.5 flex-1 min-w-0 text-left cursor-pointer hover:text-[var(--accent)]"
                    title="Click to copy phone number"
                  >
                    <span className="chip-icon">📞</span>
                    <span className="truncate">
                      {copiedKey === 'Phone number' ? 'Copied!' : data.personalInfo.phone}
                    </span>
                  </button>
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.phone, 'Phone number')}
                    className="p-1 rounded text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--surface)] transition-colors shrink-0 cursor-pointer"
                    title="Copy phone number to clipboard"
                  >
                    {copiedKey === 'Phone number' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech ribbon */}
        <div className="mt-14 relative overflow-hidden border-y border-[var(--border)] py-4">
          <div className="marquee text-[0.72rem] font-mono uppercase tracking-[0.18em] text-[var(--muted)]">
            {[...RIBBON, ...RIBBON].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <Sparkles className="w-3 h-3 text-[var(--accent)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
