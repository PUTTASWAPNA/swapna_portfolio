import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Save, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  DEFAULT_CUSTOMIZATION,
  PortfolioCustomization,
} from '../data/portfolioData';

interface CustomizeModalProps {
  isOpen: boolean;
  customization: PortfolioCustomization;
  onClose: () => void;
  onSave: (next: PortfolioCustomization) => void;
}

export function CustomizeModal({
  isOpen,
  customization,
  onClose,
  onSave,
}: CustomizeModalProps) {
  const [draft, setDraft] = useState<PortfolioCustomization>(customization);

  useEffect(() => {
    if (isOpen) {
      setDraft(customization);
    }
  }, [isOpen, customization]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  const updateField = <K extends keyof PortfolioCustomization>(
    key: K,
    value: string
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition-colors';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="customize-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="customize-modal-title"
          onClick={onClose}
        >
          <motion.form
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#070c1b] text-slate-900 dark:text-slate-100 shadow-2xl shadow-black/60"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 sm:px-6 py-5">
              <div>
                <h2
                  id="customize-modal-title"
                  className="font-display text-xl font-bold text-slate-950 dark:text-white"
                >
                  Customize Portfolio Details
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Updates your Contact section, project GitHub repository links, and live resume
                  summary locally in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-cyan-400/60 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
              {/* Contact & Resume Info */}
              <div>
                <h3 className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  Contact &amp; Header Details
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="custom-email" className="block text-xs font-medium">
                      Email Address
                    </label>
                    <input
                      id="custom-email"
                      type="email"
                      value={draft.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-phone" className="block text-xs font-medium">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="custom-phone"
                      type="tel"
                      value={draft.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 ..."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-location" className="block text-xs font-medium">
                      Location / City (Optional)
                    </label>
                    <input
                      id="custom-location"
                      type="text"
                      value={draft.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="Andhra Pradesh, India"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="custom-summary" className="block text-xs font-medium">
                      Resume Summary
                    </label>
                    <textarea
                      id="custom-summary"
                      rows={3}
                      value={draft.resumeSummary}
                      onChange={(e) => updateField('resumeSummary', e.target.value)}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </div>
              </div>

              {/* GitHub Repository URLs */}
              <div className="border-t border-slate-200 dark:border-white/10 pt-5">
                <h3 className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  GitHub Repository URLs
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Leave blank to show “GitHub Link Coming Soon”. Entering a real repository URL
                  enables the clickable “View on GitHub” button.
                </p>

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label htmlFor="resumeiq-github" className="block text-xs font-medium">
                      ResumeIQ – AI Resume Analyzer (GitHub URL)
                    </label>
                    <input
                      id="resumeiq-github"
                      type="url"
                      value={draft.resumeiqGithub}
                      onChange={(e) => updateField('resumeiqGithub', e.target.value)}
                      placeholder="https://github.com/PUTTASWAPNA/ResumeIQ"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="survivor-github" className="block text-xs font-medium">
                      AI Survivor Detection &amp; Live Communication System (GitHub URL)
                    </label>
                    <input
                      id="survivor-github"
                      type="url"
                      value={draft.survivorDetectionGithub}
                      onChange={(e) =>
                        updateField('survivorDetectionGithub', e.target.value)
                      }
                      placeholder="https://github.com/PUTTASWAPNA/Image_Recognition"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="edutech-github" className="block text-xs font-medium">
                      EduTech AI Personalized Learning Assistant (GitHub URL)
                    </label>
                    <input
                      id="edutech-github"
                      type="url"
                      value={draft.edutechGithub}
                      onChange={(e) => updateField('edutechGithub', e.target.value)}
                      placeholder="https://github.com/PUTTASWAPNA/edutech"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 px-5 sm:px-6 py-4">
              <button
                type="button"
                onClick={() => setDraft(DEFAULT_CUSTOMIZATION)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-400/60 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-300 dark:border-white/15 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-slate-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-5 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
