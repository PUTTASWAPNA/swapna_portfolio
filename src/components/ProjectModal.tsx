import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PortfolioCustomization,
  ProjectItem,
  isValidHttpUrl,
} from '../data/portfolioData';
import { GithubIcon } from './GithubIcon';
import { SurvivorDetectionShowcase } from './SurvivorDetectionShowcase';

interface ProjectModalProps {
  project: ProjectItem | null;
  customization: PortfolioCustomization;
  onClose: () => void;
}

export function ProjectModal({
  project,
  customization,
  onClose,
}: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const githubUrl = project ? customization[project.githubKey].trim() : '';
  const hasGithub = isValidHttpUrl(githubUrl);
  const statusLabel = hasGithub
    ? 'Project Available on GitHub'
    : 'In Development';
  const isSurvivorProject = project?.id === 'survivor-detection';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#070c1b] text-slate-900 dark:text-slate-100 shadow-2xl shadow-black/60 ${
              isSurvivorProject ? 'max-w-4xl' : 'max-w-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top image header */}
            <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden bg-[#04060d]">
              {!imgError ? (
                <img
                  src={project.imagePath}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${project.accentClass}`}
                >
                  <Code2 className="h-10 w-10 text-cyan-300" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070c1b] via-[#070c1b]/45 to-transparent"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/75 text-white border border-white/15 transition-colors hover:border-cyan-400/60 hover:bg-slate-900"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute inset-x-6 bottom-4">
                <p className="text-xs font-medium text-cyan-300">
                  <span className="font-mono tabular-nums">{project.index}</span>
                  <span className="mx-2 text-white/40" aria-hidden="true">
                    ·
                  </span>
                  <span>{project.subtitle}</span>
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-5 sm:px-6 py-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold border ${
                    hasGithub
                      ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300'
                      : 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                  }`}
                >
                  {statusLabel}
                </span>

                {hasGithub ? (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/80 dark:border-white/12 bg-slate-100/70 dark:bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-500 dark:text-slate-400"
                  >
                    <GithubIcon className="h-3.5 w-3.5 opacity-70" />
                    <span>GitHub Link Coming Soon</span>
                  </span>
                )}
              </div>

              {project.categoryLine && (
                <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  {project.categoryLine}
                </p>
              )}

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
                  Overview
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.detailedOverview}
                </p>
              </div>

              {isSurvivorProject ? (
                <SurvivorDetectionShowcase compact />
              ) : (
                <>
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
                      Core Capabilities &amp; Architecture
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {project.architectureHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
                      Technologies Used
                    </h3>
                    <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
