import { motion } from 'framer-motion';
import { Award, Maximize2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface AchievementsSectionProps {
  onViewCertificate: () => void;
}

export function AchievementsSection({
  onViewCertificate,
}: AchievementsSectionProps) {
  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <MotionReveal className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
            Achievements
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Certifications, hackathon participation, service, and merit
          </h2>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={{ y: -3 }}
              transition={{
                duration: 0.44,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-6 sm:p-7 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="font-mono tabular-nums text-cyan-700 dark:text-cyan-400">
                    {item.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>
                {item.hasCertificate && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/12 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    <Award className="h-3 w-3" />
                    <span>Elite</span>
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-slate-950 dark:text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>

              {(item.hasCertificate || item.placeholderField) && (
                <div className="mt-auto pt-5 border-t border-slate-900/[0.07] dark:border-white/[0.08]">
                  {item.hasCertificate ? (
                    <button
                      type="button"
                      onClick={onViewCertificate}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 transition-colors hover:text-cyan-900 dark:hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>View NPTEL Elite Certificate</span>
                    </button>
                  ) : (
                    <p className="text-xs italic text-slate-500 dark:text-slate-400">
                      {item.placeholderField}
                    </p>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
