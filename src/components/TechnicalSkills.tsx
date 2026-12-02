import React from 'react';
import {
  Code2,
  Layout,
  Server,
  Layers,
  BrainCircuit,
  Database,
  Wrench,
  Edit2,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PortfolioData } from '../types';
import { Reveal } from './Reveal';

type SkillKey = keyof PortfolioData['skills'];

interface CategoryMeta {
  key: SkillKey;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accent: string;
  core?: boolean;
}

const CATEGORIES: CategoryMeta[] = [
  {
    key: 'fullStack',
    title: 'Full Stack Development',
    subtitle: 'Building complete, production-minded applications',
    icon: Layers,
    accent: '#8b5cf6',
    core: true,
  },
  {
    key: 'aiMl',
    title: 'AI & Machine Learning',
    subtitle: 'Applied intelligence and data-driven models',
    icon: BrainCircuit,
    accent: '#38bdf8',
  },
  {
    key: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive, accessible interfaces',
    icon: Layout,
    accent: '#d9914f',
  },
  {
    key: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, services, and server logic',
    icon: Server,
    accent: '#10b981',
  },
  {
    key: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages I build with',
    icon: Code2,
    accent: '#f43f5e',
  },
  {
    key: 'databases',
    title: 'Databases',
    subtitle: 'Structured and document data stores',
    icon: Database,
    accent: '#eab308',
  },
  {
    key: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Day-to-day development and deployment',
    icon: Wrench,
    accent: '#94a3b8',
  },
];

export const TechnicalSkills: React.FC = () => {
  const { data, openEditor } = usePortfolio();

  return (
    <>
      <hr className="model-divider" />
      <section className="section-wrapper" id="skills">
        <div className="section-eyebrow">Toolkit</div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="section-title !mb-2">Skills &amp; Technologies</h2>
            <p className="text-sm text-[var(--muted)] max-w-xl leading-relaxed">
              A growing toolkit spanning full-stack engineering, backend services,
              and applied AI/ML — presented as areas of hands-on practice.
            </p>
          </div>

          <button
            onClick={() => openEditor('skills')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--white)] hover:bg-[var(--accent-light)] text-[var(--text)] hover:text-[var(--accent)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-semibold transition-all self-start sm:self-auto cursor-pointer shadow-sm"
          >
            <Edit2 className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Manage Skills</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            const skills = data.skills[cat.key] || [];
            return (
              <Reveal key={cat.key} delay={(i % 3) * 80}>
                <div
                  className="skill-category-card p-5 h-full"
                  style={
                    cat.core
                      ? {
                          borderColor: `${cat.accent}66`,
                          background: `linear-gradient(150deg, ${cat.accent}10, transparent 60%), var(--glass-bg)`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center border"
                        style={{
                          color: cat.accent,
                          background: `${cat.accent}16`,
                          borderColor: `${cat.accent}44`,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-[0.95rem] text-[var(--dark)] leading-tight">
                          {cat.title}
                        </h3>
                        <p className="text-[11px] text-[var(--muted)] mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>
                    {cat.core && (
                      <span
                        className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full"
                        style={{ color: cat.accent, background: `${cat.accent}18` }}
                      >
                        <Sparkles className="w-2.5 h-2.5" />
                        Core
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                    {skills.length === 0 && (
                      <span className="text-xs text-[var(--muted)] italic">
                        Add skills via Manage Skills.
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-[11px] text-[var(--muted)] text-center font-mono tracking-wide">
          Technologies I actively build and learn with — no proficiency ratings attached.
        </p>
      </section>
    </>
  );
};
