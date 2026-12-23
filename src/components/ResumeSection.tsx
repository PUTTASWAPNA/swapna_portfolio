import { motion } from 'framer-motion';
import {
  Download,
  Eye,
  FileText,
  PencilLine,
  Printer,
  Trash2,
  Upload,
} from 'lucide-react';
import { ChangeEvent } from 'react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  NPTEL_CERTIFICATE,
  PROFILE,
  PROJECTS,
  PortfolioCustomization,
  SKILLS,
  isValidHttpUrl,
} from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface ResumeSectionProps {
  customization: PortfolioCustomization;
  uploadedResumeUrl: string | null;
  uploadedResumeName: string | null;
  isResumeLocalUpload: boolean;
  onUploadResume: (file: File) => void;
  onClearResume: () => void;
  onDownloadPdf: () => void;
  onPreviewResumePdf: () => void;
  onOpenCustomize: () => void;
}

export function ResumeSection({
  customization,
  uploadedResumeUrl,
  uploadedResumeName,
  isResumeLocalUpload,
  onUploadResume,
  onClearResume,
  onDownloadPdf,
  onPreviewResumePdf,
  onOpenCustomize,
}: ResumeSectionProps) {
  const languages = SKILLS.filter((s) => s.category === 'Languages').map((s) => s.name);
  const webStack = SKILLS.filter((s) => s.category === 'Web & Backend').map((s) => s.name);
  const aiStack = SKILLS.filter((s) => s.category === 'AI & Data').map((s) => s.name);

  const missingItems: string[] = [];
  if (!customization.email.trim()) missingItems.push('Email address');
  if (!customization.phone.trim()) missingItems.push('Phone number (optional)');
  if (!customization.location.trim()) missingItems.push('Location / City (optional)');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onUploadResume(file);
    e.target.value = '';
  };

  return (
    <section
      id="resume"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <MotionReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between no-print">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Resume
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Resume preview &amp; official PDF
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                Attach your official resume PDF for direct preview and download, or inspect the
                verified profile summary sheet below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onOpenCustomize}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap transition-colors hover:border-cyan-500/60 dark:hover:border-cyan-400/50"
              >
                <PencilLine className="h-3.5 w-3.5" />
                <span>Customize Info</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap transition-colors hover:border-cyan-500/60 dark:hover:border-cyan-400/50"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Summary</span>
              </motion.button>
              {uploadedResumeUrl ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shadow-md shadow-indigo-600/25 transition-all hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume PDF</span>
                </motion.button>
              ) : (
                <motion.label
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shadow-md shadow-indigo-600/25 transition-all hover:brightness-110"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload Resume PDF</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </motion.label>
              )}
            </div>
          </div>
        </MotionReveal>

        {/* Honest Official Resume PDF Status Panel */}
        <MotionReveal delay={0.06} className="no-print mt-6">
          {uploadedResumeUrl ? (
            <div className="glass-panel rounded-xl px-5 py-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-cyan-500/30">
              <div className="flex items-start gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-950 dark:text-white truncate">
                    {uploadedResumeName ?? 'Putta_Swapna_Resume.pdf'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Original PDF attached — formatting is preserved exactly when previewed or
                    downloaded.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onPreviewResumePdf}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap transition-colors hover:border-cyan-400"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview PDF</span>
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap transition-colors hover:border-cyan-400">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Replace</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                {isResumeLocalUpload && (
                  <button
                    type="button"
                    onClick={onClearResume}
                    aria-label="Remove locally attached resume PDF"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="glass-panel rounded-xl px-5 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-amber-500/30">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    No official resume PDF uploaded yet
                  </p>
                  <p className="mt-0.5">
                    To avoid generating a placeholder file, upload your actual PDF resume here to
                    enable direct download and preview.
                  </p>
                </div>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 whitespace-nowrap shrink-0 hover:bg-amber-500/20 transition-colors self-start sm:self-auto">
                <Upload className="h-3.5 w-3.5" />
                <span>Select PDF</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>
          )}
        </MotionReveal>

        {missingItems.length > 0 && (
          <MotionReveal delay={0.1} className="no-print mt-4">
            <div className="glass-panel rounded-xl px-5 py-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Profile summary fields to fill in:
                </strong>{' '}
                {missingItems.join(' · ')}
              </div>
              <button
                type="button"
                onClick={onOpenCustomize}
                className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 whitespace-nowrap shrink-0 hover:underline self-start sm:self-auto"
              >
                Fill in now
              </button>
            </div>
          </MotionReveal>
        )}

        {/* Paper-sheet ATS-friendly Resume Summary Sheet */}
        <MotionReveal delay={0.12}>
          <div
            id="resume-sheet"
            className="mt-8 mx-auto max-w-4xl rounded-2xl border border-slate-200 dark:border-white/15 bg-white text-slate-900 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 p-6 sm:p-12"
          >
            {/* Sheet header */}
            <div className="border-b border-slate-200 pb-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950">
                  {PROFILE.name}
                </h3>
                <p className="text-sm font-medium text-indigo-700">{PROFILE.title}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span>
                  Email:{' '}
                  {customization.email.trim() ? (
                    <strong className="font-medium text-slate-900">
                      {customization.email.trim()}
                    </strong>
                  ) : (
                    <em className="text-amber-700">[Placeholder — add email]</em>
                  )}
                </span>
                <span>LinkedIn: linkedin.com/in/{PROFILE.linkedinHandle}</span>
                <span>GitHub: github.com/{PROFILE.githubHandle}</span>
                {customization.phone.trim() && <span>Phone: {customization.phone.trim()}</span>}
                {customization.location.trim() && (
                  <span>Location: {customization.location.trim()}</span>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                Career Objective
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {customization.resumeSummary.trim()}
              </p>
            </div>

            {/* Education */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                Education
              </h4>
              <div className="mt-2.5 space-y-3">
                {[...EDUCATION].reverse().map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                      <p className="text-sm font-semibold text-slate-950">{edu.title}</p>
                      <p className="font-mono text-xs font-medium tabular-nums text-indigo-700">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </p>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {[
                        edu.institution,
                        edu.qualification ? `Qualification: ${edu.qualification}` : null,
                        edu.stream,
                        edu.status,
                        edu.expectedGraduation
                          ? `Expected Graduation: ${edu.expectedGraduation}`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                Technical Skills
              </h4>
              <div className="mt-2 space-y-1.5 text-sm text-slate-700">
                <p>
                  <strong className="font-semibold text-slate-900">Languages:</strong>{' '}
                  {languages.join(', ')}
                </p>
                <p>
                  <strong className="font-semibold text-slate-900">Web &amp; Backend:</strong>{' '}
                  {webStack.join(', ')}
                </p>
                <p>
                  <strong className="font-semibold text-slate-900">AI &amp; ML:</strong>{' '}
                  {aiStack.join(', ')}
                </p>
              </div>
            </div>

            {/* Projects */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                Projects
              </h4>
              <div className="mt-2.5 space-y-4">
                {PROJECTS.map((project) => {
                  const repo = customization[project.githubKey].trim();
                  const hasRepo = isValidHttpUrl(repo);
                  return (
                    <div key={project.id}>
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <p className="text-sm font-semibold text-slate-950">
                          {project.title}{' '}
                          <span className="ml-1 text-[11px] font-medium text-slate-500">
                            ({hasRepo ? 'Project Available on GitHub' : 'In Development'})
                          </span>
                        </p>
                        <p className="text-xs font-medium text-indigo-700">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {project.description}
                      </p>
                      {hasRepo && (
                        <p className="mt-1 text-[11px] text-slate-600 break-all">
                          GitHub: {repo}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                Certifications
              </h4>
              <div className="mt-2 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-sm font-semibold text-slate-950">
                  {NPTEL_CERTIFICATE.platform} {NPTEL_CERTIFICATE.achievement} —{' '}
                  {NPTEL_CERTIFICATE.title}
                </p>
                <p className="font-mono text-xs tabular-nums text-slate-600">
                  {NPTEL_CERTIFICATE.session}
                </p>
              </div>
              <p className="mt-0.5 text-xs text-slate-700">
                {NPTEL_CERTIFICATE.issuer} · Score: {NPTEL_CERTIFICATE.score} (Assignments{' '}
                {NPTEL_CERTIFICATE.assignmentScore}, Exam {NPTEL_CERTIFICATE.examScore}) · Roll
                No: {NPTEL_CERTIFICATE.rollNo}
              </p>
            </div>

            {/* Achievements */}
            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                Achievements
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {ACHIEVEMENTS.map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-600" />
                    <span>
                      <strong className="font-medium text-slate-950">{item.title}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
