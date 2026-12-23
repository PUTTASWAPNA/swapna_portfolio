import { AnimatePresence, motion } from 'framer-motion';
import { Award, Download, X } from 'lucide-react';
import { useEffect } from 'react';
import { NPTEL_CERTIFICATE } from '../data/portfolioData';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CertificateModal({ isOpen, onClose }: CertificateModalProps) {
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
      {isOpen && (
        <motion.div
          key="certificate-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#070c1b] text-slate-900 dark:text-slate-100 shadow-2xl shadow-black/60"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 sm:px-6 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/45 bg-amber-500/12 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    <Award className="h-3 w-3" />
                    <span>{NPTEL_CERTIFICATE.achievement}</span>
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {NPTEL_CERTIFICATE.platform} · {NPTEL_CERTIFICATE.session}
                  </span>
                </div>
                <h2
                  id="certificate-modal-title"
                  className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white"
                >
                  {NPTEL_CERTIFICATE.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-cyan-400/60 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto bg-slate-100 dark:bg-[#04060d] p-4 sm:p-6 flex items-center justify-center">
              <img
                src={NPTEL_CERTIFICATE.previewImagePath}
                alt="Full view of NPTEL Elite Certificate in Advanced Distributed Systems awarded to Putta Swapna"
                className="w-full max-w-3xl h-auto rounded-lg border border-slate-300/80 dark:border-white/10 shadow-xl bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 px-5 sm:px-6 py-4 text-xs">
              <p className="text-slate-600 dark:text-slate-400 font-mono">
                Roll No: {NPTEL_CERTIFICATE.rollNo}
              </p>
              <a
                href={NPTEL_CERTIFICATE.pdfPath}
                download="Putta_Swapna_NPTEL_Advanced_Distributed_Systems.pdf"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 py-2 font-semibold text-white transition-all hover:brightness-110"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Original PDF</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
