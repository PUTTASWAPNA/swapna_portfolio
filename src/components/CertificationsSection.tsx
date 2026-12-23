import { motion } from 'framer-motion';
import { Award, Download, Maximize2 } from 'lucide-react';
import { NPTEL_CERTIFICATE } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface CertificationsSectionProps {
  onViewCertificate: () => void;
}

export function CertificationsSection({
  onViewCertificate,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <MotionReveal className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
            Verified Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
            NPTEL Certifications &amp; Achievements
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            National-level certification earned alongside undergraduate Computer Science studies at
            RGUKT RK Valley.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <article className="mt-10 glass-panel glass-panel-hover overflow-hidden rounded-2xl transition-all duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 relative bg-slate-100 dark:bg-[#070b1b] p-5 sm:p-7 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-white/10">
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={onViewCertificate}
                  aria-label={`View full size ${NPTEL_CERTIFICATE.title} certificate`}
                  className="group relative block w-full overflow-hidden rounded-xl border border-slate-300/80 dark:border-white/15 bg-white shadow-xl focus-visible:outline-none"
                >
                  <img
                    src={NPTEL_CERTIFICATE.previewImagePath}
                    alt="NPTEL Elite Certificate in Advanced Distributed Systems awarded to Putta Swapna"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain block"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-slate-950/0 transition-colors duration-200 group-hover:bg-slate-950/25 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/85 px-3.5 py-2 text-xs font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Expand Preview</span>
                    </span>
                  </div>
                </motion.button>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/45 bg-amber-500/12 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                      <Award className="h-3.5 w-3.5" />
                      <span>{NPTEL_CERTIFICATE.achievement}</span>
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {NPTEL_CERTIFICATE.platform} · {NPTEL_CERTIFICATE.session}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {NPTEL_CERTIFICATE.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                    {NPTEL_CERTIFICATE.issuer}
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {NPTEL_CERTIFICATE.description}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-900/10 dark:border-white/10 pt-5 text-xs">
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">Consolidated Score</dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-950 dark:text-white">
                        {NPTEL_CERTIFICATE.score}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">Course Duration</dt>
                      <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                        {NPTEL_CERTIFICATE.duration}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">Online Assignments</dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium tabular-nums text-slate-900 dark:text-slate-100">
                        {NPTEL_CERTIFICATE.assignmentScore}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">Proctored Exam</dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium tabular-nums text-slate-900 dark:text-slate-100">
                        {NPTEL_CERTIFICATE.examScore}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-slate-500 dark:text-slate-400">Certificate Roll No</dt>
                      <dd className="mt-0.5 font-mono text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200 break-all">
                        {NPTEL_CERTIFICATE.rollNo} · {NPTEL_CERTIFICATE.credits}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={onViewCertificate}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-md shadow-indigo-600/20 transition-opacity hover:opacity-95"
                  >
                    <Maximize2 className="h-4 w-4" />
                    <span>View Certificate</span>
                  </motion.button>

                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={NPTEL_CERTIFICATE.pdfPath}
                    download="Putta_Swapna_NPTEL_Advanced_Distributed_Systems.pdf"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap transition-colors hover:border-cyan-400/70 hover:text-cyan-700 dark:hover:text-white"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </article>
        </MotionReveal>
      </div>
    </section>
  );
}
