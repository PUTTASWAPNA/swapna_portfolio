import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, School } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

const EDUCATION_ICONS = [School, BookOpen, GraduationCap];

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <MotionReveal className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
            Education
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Academic background
          </h2>
        </MotionReveal>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 sm:left-6 top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-blue-500/45 via-violet-500/60 to-cyan-400/75"
          />

          <div className="space-y-6">
            {EDUCATION.map((entry, idx) => {
              const Icon = EDUCATION_ICONS[idx] ?? GraduationCap;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-14 sm:pl-[72px]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-6 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-blue-600/20 via-violet-600/20 to-cyan-500/20 text-indigo-700 dark:text-cyan-200 shadow-lg shadow-indigo-950/15 dark:shadow-cyan-950/35"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <article className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono tabular-nums text-cyan-700 dark:text-cyan-400">
                            {entry.index}
                          </span>
                          {entry.status && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-indigo-700 dark:text-violet-300">
                                {entry.status}
                              </span>
                            </>
                          )}
                          {entry.expectedGraduation && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                Expected Graduation: {entry.expectedGraduation}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                          {entry.title}
                        </h3>

                        <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                          {entry.institution && (
                            <div>
                              <dt className="inline text-xs font-medium text-slate-500 dark:text-slate-400">
                                Institution:{' '}
                              </dt>
                              <dd className="inline font-medium text-slate-900 dark:text-slate-100">
                                {entry.institution}
                              </dd>
                            </div>
                          )}
                          {entry.qualification && (
                            <div>
                              <dt className="inline text-xs font-medium text-slate-500 dark:text-slate-400">
                                Qualification:{' '}
                              </dt>
                              <dd className="inline font-medium text-slate-900 dark:text-slate-100">
                                {entry.qualification}
                              </dd>
                            </div>
                          )}
                          {entry.stream && (
                            <div>
                              <dt className="inline text-xs font-medium text-slate-500 dark:text-slate-400">
                                Stream:{' '}
                              </dt>
                              <dd className="inline font-medium text-slate-900 dark:text-slate-100">
                                {entry.stream}
                              </dd>
                            </div>
                          )}
                        </dl>
                      </div>

                      <div className="shrink-0 self-start rounded-xl border border-cyan-500/25 bg-gradient-to-br from-blue-600/10 via-violet-600/12 to-cyan-500/12 px-4 py-2.5 text-left sm:text-right">
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {entry.scoreLabel}
                        </p>
                        <p className="mt-0.5 font-mono text-xl font-bold tabular-nums bg-gradient-to-r from-blue-700 via-violet-700 to-cyan-700 dark:from-blue-300 dark:via-violet-300 dark:to-cyan-300 bg-clip-text text-transparent">
                          {entry.scoreValue}
                        </p>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
