import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Pause, Play } from 'lucide-react';
import { Suspense, lazy, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NeuralNetworkCanvas = lazy(() => import('./NeuralNetworkCanvas'));

interface HeroSectionProps {
  isDark: boolean;
  onDownloadResume: () => void;
}

export function HeroSection({ isDark, onDownloadResume }: HeroSectionProps) {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#f4f7fc] dark:bg-[#04060d] pt-24 pb-16"
    >
      {/* Subtle obsidian-navy, electric blue, purple, and cyan atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ambient-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-violet-600/12 dark:bg-violet-600/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[-8%] h-[480px] w-[480px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/14 blur-[120px]"
      />

      {/* Code-split interactive Three.js 3D neural network */}
      <Suspense fallback={null}>
        <NeuralNetworkCanvas isDark={isDark} isPaused={motionPaused} />
      </Suspense>

      {/* Readability scrim (no backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f4f7fc]/92 via-[#f4f7fc]/70 to-[#f4f7fc]/35 dark:from-[#04060d]/92 dark:via-[#04060d]/65 dark:to-[#04060d]/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#f4f7fc] dark:from-[#04060d] to-transparent"
      />

      {/* Balanced 2-column Hero: Introduction + Personal Portrait */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Introduction & primary actions */}
          <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.6rem,5.2vw,4.6rem)] font-bold leading-[1.03] tracking-tight text-slate-950 dark:text-white"
            >
              <span className="bg-gradient-to-r from-slate-950 via-indigo-900 to-cyan-700 dark:from-white dark:via-blue-100 dark:to-cyan-300 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200"
            >
              {PROFILE.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 mx-auto lg:mx-0 max-w-lg text-[15.5px] leading-[1.68] text-slate-600 dark:text-slate-300"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg shadow-indigo-600/20 transition-opacity hover:opacity-95"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/20 bg-white/90 dark:bg-[#090f22]/90 px-6 py-3 text-sm font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/70 hover:text-cyan-700 dark:hover:text-cyan-200"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>

            {/* Quiet factual anchor row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 border-t border-slate-900/10 dark:border-white/10 pt-5 text-xs text-slate-600 dark:text-slate-400"
            >
              <span>
                Focus:{' '}
                <strong className="font-medium text-slate-900 dark:text-slate-200">
                  Generative AI, Computer Vision &amp; AI Agents
                </strong>
              </span>
              <span>
                CGPA:{' '}
                <strong className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-200">
                  {PROFILE.cgpa}
                </strong>
              </span>
              <span>
                Certified:{' '}
                <strong className="font-medium text-slate-900 dark:text-slate-200">
                  NPTEL Elite
                </strong>
              </span>
            </motion.div>
          </div>

          {/* Right column: Personal photograph in glowing blue/purple/cyan circular portrait frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-600/35 via-violet-500/25 to-cyan-400/35 blur-2xl opacity-80 dark:opacity-90"
              />

              <div className="relative rounded-full bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 p-[3px] shadow-2xl shadow-indigo-950/35 dark:shadow-cyan-950/45">
                <div className="rounded-full bg-[#f4f7fc] dark:bg-[#050814] p-[5px]">
                  <div className="relative h-56 w-56 sm:h-72 sm:w-72 lg:h-[320px] lg:w-[320px] overflow-hidden rounded-full bg-slate-200 dark:bg-[#0b1124]">
                    <img
                      src={PROFILE.photoPath}
                      alt="Portrait photograph of Putta Swapna"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Unobtrusive 3D interaction note + pause control */}
      <div className="relative z-10 hidden sm:flex absolute bottom-6 right-6 items-center gap-3">
        <span className="text-xs text-slate-600 dark:text-slate-400 select-none">
          Drag to rotate 3D neural graph
        </span>
        <motion.button
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={() => setMotionPaused((p) => !p)}
          aria-label={motionPaused ? 'Resume 3D animation' : 'Pause 3D animation'}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/80 dark:border-white/15 bg-white/85 dark:bg-[#090f22]/85 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap transition-colors hover:border-cyan-400/70 hover:text-cyan-700 dark:hover:text-white"
        >
          {motionPaused ? (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause</span>
            </>
          )}
        </motion.button>
      </div>
    </section>
  );
}
