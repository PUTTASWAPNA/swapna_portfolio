import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-900/10 dark:border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            © 2026 {PROFILE.name} · {PROFILE.institution}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-600 dark:text-slate-400"
        >
          <a href="#about" className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
            About
          </a>
          <a href="#education" className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
            Education
          </a>
          <a href="#skills" className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
            Projects
          </a>
          <a href="#certifications" className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
            Certifications
          </a>
          <a href="#achievements" className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
            Achievements
          </a>
          <a href="#resume" className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">
            Resume
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-slate-800 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
