import { motion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECTS,
  PortfolioCustomization,
  ProjectItem,
  isValidHttpUrl,
} from '../data/portfolioData';
import { GithubIcon } from './GithubIcon';
import { MotionReveal } from './MotionReveal';

interface ProjectsSectionProps {
  customization: PortfolioCustomization;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectImage({
  src,
  alt,
  accentClass,
  label,
}: {
  src: string;
  alt: string;
  accentClass: string;
  label: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br ${accentClass} bg-[#080d1d] px-6 text-center`}
      >
        <Code2 className="h-8 w-8 text-cyan-300" />
        <p className="mt-3 font-display text-lg font-semibold text-white">{label}</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060a18]">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={() => setErrored(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a18]/80 via-[#060a18]/18 to-transparent"
      />
    </div>
  );
}

export function ProjectsSection({
  customization,
  onSelectProject,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <MotionReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
              Selected Projects
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Applied AI, computer vision, and learning systems
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Open any project card to explore its architecture breakdown, features, and GitHub
            repository.
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const githubUrl = customization[project.githubKey].trim();
            const hasGithub = isValidHttpUrl(githubUrl);
            const statusText = hasGithub
              ? 'Project Available on GitHub'
              : 'In Development';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={{ y: -5 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full text-left focus-visible:outline-none"
                  aria-label={`View details for ${project.title}`}
                >
                  <ProjectImage
                    src={project.imagePath}
                    alt={project.imageAlt}
                    accentClass={project.accentClass}
                    label={project.shortTitle}
                  />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums text-cyan-700 dark:text-cyan-400">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.subtitle}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-slate-950 dark:text-white">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left transition-colors hover:text-cyan-700 dark:hover:text-cyan-300"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <div className="mt-2.5">
                    <span
                      className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide border ${
                        hasGithub
                          ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300'
                          : 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                      }`}
                    >
                      {statusText}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  {/* Clean unboxed technology list */}
                  <p className="mt-4 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-auto pt-6 space-y-2.5 border-t border-slate-900/10 dark:border-white/10">
                    {hasGithub ? (
                      <motion.a
                        whileTap={{ scale: 0.98 }}
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shadow-sm shadow-indigo-600/20 transition-opacity hover:opacity-95"
                      >
                        <GithubIcon className="h-4 w-4" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </motion.a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300/80 dark:border-white/12 bg-slate-100/70 dark:bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap select-none"
                      >
                        <GithubIcon className="h-4 w-4 opacity-70" />
                        <span>GitHub Link Coming Soon</span>
                      </span>
                    )}

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white/75 dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap transition-colors hover:border-cyan-400/70 hover:text-cyan-700 dark:hover:text-cyan-200"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
