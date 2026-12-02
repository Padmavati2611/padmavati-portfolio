import React, { useRef } from 'react';
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Mail,
  Server,
  Sprout,
  Layers,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectItem } from '../types';
import { Reveal } from './Reveal';

const ACCENTS: Record<string, string> = {
  amber: '#d9914f',
  violet: '#8b5cf6',
  emerald: '#10b981',
  sky: '#38bdf8',
  rose: '#f43f5e',
};

const ICONS: Record<string, React.ElementType> = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  mail: Mail,
  server: Server,
  sprout: Sprout,
};

const ProjectCard: React.FC<{ project: ProjectItem; index: number }> = ({
  project,
  index,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const accent = ACCENTS[project.accent || 'amber'] || ACCENTS.amber;
  const Icon = ICONS[project.icon || ''] || Layers;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(max-width: 1023px)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 9;
    el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(
      2
    )}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <Reveal delay={(index % 3) * 90}>
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="project-card glass group h-full flex flex-col overflow-hidden"
        style={{ ['--card-accent' as string]: accent }}
      >
        {/* Glare that follows the pointer */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(220px circle at var(--mx, 50%) var(--my, 0%), ${accent}22, transparent 70%)`,
          }}
        />

        {/* Header */}
        <div className="relative p-6 pb-5 overflow-hidden">
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background: `linear-gradient(140deg, ${accent}26 0%, transparent 55%)`,
            }}
          />
          <div
            className="absolute -right-8 -top-10 w-32 h-32 rounded-full blur-2xl"
            style={{ background: `${accent}33` }}
          />

          <div className="relative flex items-start justify-between gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm shrink-0"
              style={{
                background: `${accent}1f`,
                borderColor: `${accent}55`,
                color: accent,
              }}
            >
              <Icon className="w-6 h-6" />
            </div>

            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--muted)] pt-1.5">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="relative mt-4">
            <span
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border"
              style={{
                color: accent,
                borderColor: `${accent}55`,
                background: `${accent}14`,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: accent }}
              />
              {project.category || 'Featured'}
            </span>
            <h3 className="font-serif-fraunces text-xl font-bold text-[var(--dark)] mt-3 leading-snug">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="relative px-6 pb-5 flex-1 flex flex-col">
          <p className="text-[0.82rem] text-[var(--muted)] leading-relaxed mb-4">
            {project.shortDescription}
          </p>

          {project.problemSolved && (
            <details className="group/problem mb-4">
              <summary className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent)] cursor-pointer select-none list-none">
                <Sparkles className="w-3 h-3" />
                Problem it solves
                <ArrowUpRight className="w-3 h-3 transition-transform group-open/problem:rotate-90" />
              </summary>
              <p className="mt-2 text-[11.5px] text-[var(--muted)] leading-relaxed p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                {project.problemSolved}
              </p>
            </details>
          )}

          <div className="flex flex-wrap gap-1.5 mt-auto">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[10.5px] font-mono px-2 py-1 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="relative px-6 py-4 border-t border-[var(--border)] flex items-center gap-2.5 bg-[var(--white)]/40">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} source code on GitHub`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-[11.5px] font-semibold bg-[var(--surface)] hover:bg-[var(--accent-light)] text-[var(--text)] hover:text-[var(--accent)] border border-[var(--border)] hover:border-[var(--accent)] transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="btn-shine flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-[11.5px] font-semibold text-white transition-all shadow-sm hover:brightness-110"
              style={{
                background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
              }}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
};

export const Projects: React.FC = () => {
  const { data } = usePortfolio();

  return (
    <>
      <hr className="model-divider" />
      <section className="section-wrapper !pb-16" id="projects">
        <div className="section-eyebrow">Featured Work</div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title !mb-2">Featured Projects</h2>
            <p className="text-sm text-[var(--muted)] max-w-xl leading-relaxed">
              End-to-end builds across full-stack engineering, AI, and cloud —
              each shipped with a source repository and a live deployment.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--muted)] bg-[var(--white)] border border-[var(--border)] rounded-full px-3.5 py-2 self-start">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {data.projects.length} Live Projects
          </div>
        </div>

        {data.projects.length === 0 ? (
          <div className="bg-[var(--white)] border border-[var(--border)] rounded-2xl p-10 text-center max-w-2xl mx-auto shadow-sm">
            <h3 className="font-serif-fraunces text-lg font-bold text-[var(--dark)]">
              Projects will be added here.
            </h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {data.projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};
