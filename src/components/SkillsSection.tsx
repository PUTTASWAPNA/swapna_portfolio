import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { SKILLS, SkillCategory } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

type FilterOption = 'All' | SkillCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Languages', 'Web & Backend', 'AI & Data'];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredSkills = useMemo(
    () =>
      selectedCategory === 'All'
        ? SKILLS
        : SKILLS.filter((skill) => skill.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <MotionReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
              Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Core languages, frameworks, and AI stack
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillFilterActiveBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </MotionReveal>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.035, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-cyan-700/90 dark:text-cyan-300/90">
                  {skill.category}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.note}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
