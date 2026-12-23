import { PROFILE } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <MotionReveal className="max-w-3xl">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
            About Me
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            Building at the intersection of software engineering and applied AI
          </h2>

          <div className="mt-6 space-y-4 max-w-[68ch] text-[15.5px] leading-[1.72] text-slate-600 dark:text-slate-300">
            <p>
              I am Putta Swapna, pursuing a B.Tech in Computer Science and Engineering at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                {PROFILE.institution}
              </strong>{' '}
              with a current CGPA of{' '}
              <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-white">
                {PROFILE.cgpa}
              </span>{' '}
              and an expected graduation year of{' '}
              <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-white">
                {PROFILE.graduationYear}
              </span>
              .
            </p>
            <p>
              My long-term goal is to grow into an AI Engineer and Generative AI Developer who
              pairs strong computer science fundamentals with practical system design. I am
              especially interested in{' '}
              <span className="text-slate-900 dark:text-slate-100 font-medium">
                Generative AI
              </span>
              ,{' '}
              <span className="text-slate-900 dark:text-slate-100 font-medium">
                AI Agents
              </span>
              , and{' '}
              <span className="text-slate-900 dark:text-slate-100 font-medium">
                AI Security
              </span>{' '}
              — focusing on intelligent applications that are genuinely useful, well-engineered,
              and safe to deploy.
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
