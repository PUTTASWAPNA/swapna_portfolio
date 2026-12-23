import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import { useEffect } from 'react';

interface ResumePdfModalProps {
  isOpen: boolean;
  pdfUrl: string | null;
  fileName: string | null;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumePdfModal({
  isOpen,
  pdfUrl,
  fileName,
  onClose,
  onDownload,
}: ResumePdfModalProps) {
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

  return (
    <AnimatePresence>
      {isOpen && pdfUrl && (
        <motion.div
          key="resume-pdf-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-pdf-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#070c1b] text-slate-900 dark:text-slate-100 shadow-2xl shadow-black/60"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 sm:px-6 py-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="resume-pdf-modal-title"
                    className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white truncate"
                  >
                    {fileName ?? 'Putta_Swapna_Resume.pdf'}
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Original PDF preview
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume PDF preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-cyan-400/60 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 bg-slate-100 dark:bg-[#04060d]">
              <iframe
                src={pdfUrl}
                title={fileName ?? 'Resume PDF Preview'}
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 px-5 sm:px-6 py-3.5 text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Original file preserved without re-rendering
              </span>
              <button
                type="button"
                onClick={onDownload}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 py-2 font-semibold text-white transition-all hover:brightness-110"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
