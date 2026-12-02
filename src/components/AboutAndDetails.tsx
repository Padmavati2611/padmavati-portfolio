import React, { useState } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Code2,
  BrainCircuit,
  Server,
  Database,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const INTERESTS = [
  'Full Stack Development',
  'Artificial Intelligence & Machine Learning',
  'Python Development',
  'Web Application Development',
  'Software Engineering',
];

export const AboutAndDetails: React.FC = () => {
  const { data } = usePortfolio();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <>
      <hr className="model-divider !my-0" />
      <section className="section-wrapper !pt-10 !pb-14" id="about">
        <div className="section-eyebrow">Profile</div>
        <h2 className="section-title">About Me</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-[1rem] text-[var(--muted)] leading-[1.85] space-y-4">
              <p>
                Hi, I&apos;m{' '}
                <strong className="text-[var(--dark)] font-semibold">
                  {data.personalInfo.name}
                </strong>{' '}
                — a{' '}
                <strong className="text-[var(--dark)] font-semibold">
                  Full Stack Developer and AI/ML enthusiast
                </strong>{' '}
                currently in my 3rd year of BE Engineering at Aditya College of
                Engineering and Technology, Bangalore.
              </p>

              <p>{data.personalInfo.aboutBio}</p>

              <div className="about-highlight">
                I care about building intelligent, scalable, and user-friendly
                applications — pairing clean full-stack architecture with
                practical machine learning to turn ideas into working products.
              </div>

              <p>
                Whether it&apos;s a React interface, a Node or Flask API, a
                PostgreSQL database, or a machine learning model, I enjoy owning
                the whole journey from problem to deployment — and learning
                something new with every build.
              </p>
            </div>

            {/* Interests */}
            <div className="pt-2">
              <div className="text-[0.72rem] font-bold tracking-[0.12em] uppercase text-[var(--muted)] mb-3">
                Professional Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--white)] border border-[var(--border)] text-[var(--text)]"
                  >
                    <Sparkles className="w-3 h-3 text-[var(--accent)]" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Code2, label: 'Full Stack', value: 'End-to-end apps' },
                { icon: BrainCircuit, label: 'AI / ML', value: 'Applied models' },
                { icon: Server, label: 'Backend', value: 'APIs & services' },
                { icon: Database, label: 'Data', value: 'SQL & NoSQL' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="glass rounded-xl p-3.5 border border-[var(--border)]"
                  >
                    <Icon className="w-4 h-4 text-[var(--accent)] mb-2" />
                    <div className="text-[0.7rem] font-mono uppercase tracking-[0.08em] text-[var(--muted)]">
                      {item.label}
                    </div>
                    <div className="text-xs font-semibold text-[var(--dark)] mt-0.5">
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Contact credentials */}
            <div className="bg-[var(--white)] border border-[var(--border)] rounded-xl p-4 space-y-2.5 text-xs shadow-sm">
              <div className="text-[0.72rem] font-bold tracking-[0.12em] uppercase text-[var(--muted)] mb-1">
                Contact Credentials
              </div>

              <div className="flex items-center justify-between py-1 border-b border-[var(--border)]">
                <span className="text-[var(--muted)] font-mono">Name</span>
                <span className="font-semibold text-[var(--dark)]">
                  {data.personalInfo.name}
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-[var(--border)]">
                <span className="text-[var(--muted)] font-mono">Role</span>
                <span className="text-[var(--accent)] font-medium text-right">
                  Full Stack Developer | AI/ML
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-[var(--border)]">
                <span className="text-[var(--muted)] font-mono">Email</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.email, 'email')}
                    className="text-[var(--accent)] hover:underline font-mono text-left cursor-pointer"
                    title="Click to copy email address"
                  >
                    {copiedKey === 'email' ? 'Copied!' : data.personalInfo.email}
                  </button>
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.email, 'email')}
                    className="p-1 rounded text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                    title="Copy email to clipboard"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-[var(--border)]">
                <span className="text-[var(--muted)] font-mono">Phone</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.phone, 'phone')}
                    className="text-[var(--accent)] hover:underline font-mono text-left cursor-pointer"
                    title="Click to copy phone number"
                  >
                    {copiedKey === 'phone' ? 'Copied!' : data.personalInfo.phone}
                  </button>
                  <button
                    onClick={() => copyToClipboard(data.personalInfo.phone, 'phone')}
                    className="p-1 rounded text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                    title="Copy phone number to clipboard"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-[var(--border)]">
                <span className="text-[var(--muted)] font-mono">LinkedIn</span>
                <a
                  href={data.personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline inline-flex items-center gap-1 font-mono"
                >
                  <span>padmavati-b-aa8314329</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex items-center justify-between py-1">
                <span className="text-[var(--muted)] font-mono">GitHub</span>
                <a
                  href={data.personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline flex items-center gap-1 font-mono"
                >
                  <span>github.com/Padmavati2611</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
