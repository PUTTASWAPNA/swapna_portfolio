import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import {
  CUSTOMIZATION_STORAGE_KEY,
  DEFAULT_CUSTOMIZATION,
  PortfolioCustomization,
  ProjectItem,
  THEME_STORAGE_KEY,
} from './data/portfolioData';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const CertificateModal = lazy(() =>
  import('./components/CertificateModal').then((m) => ({ default: m.CertificateModal }))
);
const CustomizeModal = lazy(() =>
  import('./components/CustomizeModal').then((m) => ({ default: m.CustomizeModal }))
);
const ResumePdfModal = lazy(() =>
  import('./components/ResumePdfModal').then((m) => ({ default: m.ResumePdfModal }))
);

const DEFAULT_PUBLIC_RESUME_PATH = '/assets/aistudio/Putta_Swapna_Resume.pdf';

function readStoredTheme(): boolean {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // ignore storage errors
  }
  return true; // Default to futuristic dark theme
}

function readStoredCustomization(): PortfolioCustomization {
  try {
    const raw = window.localStorage.getItem(CUSTOMIZATION_STORAGE_KEY);
    if (!raw) return DEFAULT_CUSTOMIZATION;
    const parsed = JSON.parse(raw) as Partial<PortfolioCustomization>;
    return {
      email: parsed.email ?? DEFAULT_CUSTOMIZATION.email,
      phone: parsed.phone ?? DEFAULT_CUSTOMIZATION.phone,
      location: parsed.location ?? DEFAULT_CUSTOMIZATION.location,
      resumeSummary: parsed.resumeSummary ?? DEFAULT_CUSTOMIZATION.resumeSummary,
      resumeiqGithub: parsed.resumeiqGithub ?? DEFAULT_CUSTOMIZATION.resumeiqGithub,
      survivorDetectionGithub:
        parsed.survivorDetectionGithub ??
        DEFAULT_CUSTOMIZATION.survivorDetectionGithub,
      edutechGithub: parsed.edutechGithub ?? DEFAULT_CUSTOMIZATION.edutechGithub,
    };
  } catch {
    return DEFAULT_CUSTOMIZATION;
  }
}

interface ToastState {
  message: string;
  tone: 'success' | 'info';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(readStoredTheme);
  const [customization, setCustomization] = useState<PortfolioCustomization>(
    readStoredCustomization
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [resumePdfModalOpen, setResumePdfModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  // Track real uploaded resume PDF (either discovered in /public/assets/aistudio or selected locally)
  const [publicResumeExists, setPublicResumeExists] = useState(false);
  const [localResumeUrl, setLocalResumeUrl] = useState<string | null>(null);
  const [localResumeName, setLocalResumeName] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Check if an actual uploaded resume PDF exists at the static path
  useEffect(() => {
    let active = true;
    fetch(DEFAULT_PUBLIC_RESUME_PATH, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') ?? '';
        if (res.ok && contentType.toLowerCase().includes('pdf')) {
          setPublicResumeExists(true);
        }
      })
      .catch(() => {
        // No static resume PDF present; keep honest empty state
      });
    return () => {
      active = false;
    };
  }, []);

  // Revoke object URL on change / unmount
  useEffect(() => {
    return () => {
      if (localResumeUrl) {
        URL.revokeObjectURL(localResumeUrl);
      }
    };
  }, [localResumeUrl]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback(
    (message: string, tone: 'success' | 'info' = 'success') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ message, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 3400);
    },
    []
  );

  const handleSaveCustomization = useCallback(
    (next: PortfolioCustomization) => {
      setCustomization(next);
      try {
        window.localStorage.setItem(CUSTOMIZATION_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      showToast('Details saved locally.');
    },
    [showToast]
  );

  const uploadedResumeUrl =
    localResumeUrl ?? (publicResumeExists ? DEFAULT_PUBLIC_RESUME_PATH : null);
  const uploadedResumeName =
    localResumeName ?? (publicResumeExists ? 'Putta_Swapna_Resume.pdf' : null);

  const handleUploadResume = useCallback(
    (file: File) => {
      const isPdf =
        file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      if (!isPdf) {
        showToast('Please select a valid PDF file.', 'info');
        return;
      }
      setLocalResumeUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(file);
      });
      setLocalResumeName(file.name);
      showToast(`Attached ${file.name} for preview & download.`);
    },
    [showToast]
  );

  const handleClearResume = useCallback(() => {
    setLocalResumeUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setLocalResumeName(null);
    setResumePdfModalOpen(false);
    showToast('Removed locally attached resume PDF.', 'info');
  }, [showToast]);

  const handleDownloadResume = useCallback(() => {
    if (!uploadedResumeUrl) {
      const resumeEl = document.getElementById('resume');
      resumeEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(
        'No resume PDF uploaded yet. Attach your PDF in the Resume section to download it.',
        'info'
      );
      return;
    }

    const link = document.createElement('a');
    link.href = uploadedResumeUrl;
    link.download = uploadedResumeName ?? 'Putta_Swapna_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading original resume PDF.');
  }, [uploadedResumeUrl, uploadedResumeName, showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#f4f7fc] text-[#0b1120] dark:bg-[#04060d] dark:text-[#eef2ff] transition-colors duration-200">
        <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

        <main>
          <HeroSection isDark={isDark} onDownloadResume={handleDownloadResume} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection
            customization={customization}
            onSelectProject={(project) => setSelectedProject(project)}
          />
          <CertificationsSection
            onViewCertificate={() => setCertificateModalOpen(true)}
          />
          <AchievementsSection
            onViewCertificate={() => setCertificateModalOpen(true)}
          />
          <ResumeSection
            customization={customization}
            uploadedResumeUrl={uploadedResumeUrl}
            uploadedResumeName={uploadedResumeName}
            isResumeLocalUpload={Boolean(localResumeUrl)}
            onUploadResume={handleUploadResume}
            onClearResume={handleClearResume}
            onDownloadPdf={handleDownloadResume}
            onPreviewResumePdf={() => setResumePdfModalOpen(true)}
            onOpenCustomize={() => setCustomizeOpen(true)}
          />
          <ContactSection
            customization={customization}
            onOpenCustomize={() => setCustomizeOpen(true)}
          />
        </main>

        <Footer />

        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            customization={customization}
            onClose={() => setSelectedProject(null)}
          />
          <CertificateModal
            isOpen={certificateModalOpen}
            onClose={() => setCertificateModalOpen(false)}
          />
          <CustomizeModal
            isOpen={customizeOpen}
            customization={customization}
            onClose={() => setCustomizeOpen(false)}
            onSave={handleSaveCustomization}
          />
          <ResumePdfModal
            isOpen={resumePdfModalOpen}
            pdfUrl={uploadedResumeUrl}
            fileName={uploadedResumeName}
            onClose={() => setResumePdfModalOpen(false)}
            onDownload={handleDownloadResume}
          />
        </Suspense>

        {/* Non-intrusive transient feedback toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key="app-toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100vw-2rem)] inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium text-white shadow-2xl shadow-black/50 ${
                toast.tone === 'info'
                  ? 'border-cyan-500/40 bg-[#071022]/95'
                  : 'border-violet-500/40 bg-[#090f24]/95'
              }`}
            >
              {toast.tone === 'info' ? (
                <Info className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              ) : (
                <Check className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
