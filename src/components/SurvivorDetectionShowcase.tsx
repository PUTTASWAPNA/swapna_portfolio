import {
  Activity,
  AlertTriangle,
  ArrowDown,
  Brain,
  Camera,
  Code2,
  Cpu,
  Eye,
  ImageIcon,
  Layers,
  Monitor,
  Radio,
  ScanSearch,
  Server,
  SunMedium,
  Upload,
  Wifi,
} from 'lucide-react';
import { ChangeEvent, useEffect, useState } from 'react';
import { SURVIVOR_DETECTION_DETAILS } from '../data/portfolioData';

interface SurvivorDetectionShowcaseProps {
  compact?: boolean;
}

const FEATURE_ICONS = [ScanSearch, SunMedium, Radio, Monitor, Cpu];

const TECH_ITEMS = [
  { name: 'Python', icon: Code2 },
  { name: 'YOLOv8', icon: ScanSearch },
  { name: 'Computer Vision', icon: Eye },
  { name: 'OpenCV', icon: ImageIcon },
  { name: 'FastAPI', icon: Server },
  { name: 'WebSockets', icon: Wifi },
  { name: 'ONNX', icon: Cpu },
  { name: 'Deep Learning', icon: Brain },
  { name: 'Object Detection', icon: Layers },
];

const ARCH_ICONS = [Camera, SunMedium, ScanSearch, Activity, Server, Wifi, Monitor];

export function SurvivorDetectionShowcase({
  compact = false,
}: SurvivorDetectionShowcaseProps) {
  const [selectedStepId, setSelectedStepId] = useState(
    SURVIVOR_DETECTION_DETAILS.architectureSteps[0].id
  );
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [publicImgMissing, setPublicImgMissing] = useState(false);

  const activeStep =
    SURVIVOR_DETECTION_DETAILS.architectureSteps.find(
      (s) => s.id === selectedStepId
    ) ?? SURVIVOR_DETECTION_DETAILS.architectureSteps[0];

  useEffect(() => {
    return () => {
      if (localPreviewUrl) {
        URL.revokeObjectURL(localPreviewUrl);
      }
    };
  }, [localPreviewUrl]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
    }
    setLocalPreviewUrl(URL.createObjectURL(file));
  };

  const displayImageSrc =
    localPreviewUrl ??
    (!publicImgMissing ? SURVIVOR_DETECTION_DETAILS.demoImagePublicPath : null);

  return (
    <div className={compact ? 'space-y-8' : 'space-y-10'}>
      {/* Key Features */}
      <div>
        <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
          Key Features
        </h3>
        <div
          className={`mt-4 grid grid-cols-1 gap-4 ${
            compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {SURVIVOR_DETECTION_DETAILS.features.map((feature, idx) => {
            const Icon = FEATURE_ICONS[idx] ?? ScanSearch;
            return (
              <article
                key={feature.title}
                className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-5 transition-colors hover:border-violet-500/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/20 bg-gradient-to-br from-blue-600/15 to-violet-600/15 text-indigo-600 dark:text-violet-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                    {feature.index}
                  </span>
                </div>
                <h4 className="mt-3.5 font-display text-base font-semibold text-slate-950 dark:text-white">
                  {feature.title}
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-500 dark:bg-violet-400"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      {/* Technology Stack with recognizable icons */}
      <div>
        <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
          Technology Stack
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TECH_ITEMS.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] px-3.5 py-3 text-xs font-medium text-slate-800 dark:text-slate-100"
            >
              <Icon className="h-4 w-4 shrink-0 text-indigo-600 dark:text-violet-300" />
              <span className="truncate">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Project Architecture Diagram */}
      <div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
            Project Architecture
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Select any pipeline stage to inspect its role
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Vertical animated flow pipeline */}
          <div className="lg:col-span-7 flex flex-col items-stretch">
            {SURVIVOR_DETECTION_DETAILS.architectureSteps.map((step, idx) => {
              const Icon = ARCH_ICONS[idx] ?? Activity;
              const isSelected = step.id === activeStep.id;
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedStepId(step.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-cyan-500/60 bg-gradient-to-r from-blue-600/15 via-violet-600/15 to-cyan-500/15 shadow-sm'
                        : 'border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isSelected
                            ? 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white'
                            : 'bg-slate-200/70 dark:bg-white/[0.06] text-indigo-600 dark:text-violet-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-slate-950 dark:text-white truncate">
                          {step.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {step.shortNote}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
                      {step.index}
                    </span>
                  </button>

                  {idx < SURVIVOR_DETECTION_DETAILS.architectureSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex h-6 items-center justify-center text-cyan-600 dark:text-cyan-400"
                    >
                      <ArrowDown className="h-4 w-4 flow-arrow-animate" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active stage inspector */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-white/10 bg-gradient-to-br from-slate-50 to-indigo-50/60 dark:from-[#0b1227] dark:to-[#111530] p-6">
              <div>
                <p className="font-mono text-xs tabular-nums text-cyan-700 dark:text-cyan-400">
                  Stage {activeStep.index} of{' '}
                  {String(SURVIVOR_DETECTION_DETAILS.architectureSteps.length).padStart(2, '0')}
                </p>
                <h4 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                  {activeStep.title}
                </h4>
                <p className="mt-1 text-xs font-medium text-indigo-700 dark:text-violet-300">
                  {activeStep.shortNote}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeStep.detail}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-900/10 dark:border-white/10 pt-4 text-xs text-slate-500 dark:text-slate-400">
                Pipeline direction: Rover-side capture and edge inference → backend event storage →
                surface WebSocket dashboard.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Detection Demonstration */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
            AI Detection Demonstration
          </h3>
          <span className="inline-flex items-center rounded-md border border-blue-500/35 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
            Pretrained Baseline Demonstration
          </span>
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] overflow-hidden">
          {displayImageSrc ? (
            <div className="bg-[#050814] flex items-center justify-center p-4">
              <img
                src={displayImageSrc}
                alt="YOLOv8 pretrained baseline crowd detection demonstration image showing 10 detected people"
                onError={() => {
                  if (!localPreviewUrl) setPublicImgMissing(true);
                }}
                className="max-h-[420px] w-auto rounded-lg object-contain border border-white/10"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center bg-slate-100/80 dark:bg-[#070c1d] border-b border-slate-200/80 dark:border-white/10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-violet-300">
                <ImageIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Awaiting upload: <span className="font-mono text-sm">{SURVIVOR_DETECTION_DETAILS.demoImageFilename}</span>
                </p>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  No synthetic detection image is shown here. Upload your real{' '}
                  <span className="font-mono">demo_detection_proof.jpg</span> file to preview it
                  locally, or attach it to save directly into the site.
                </p>
              </div>
              <label className="mt-1 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0d152e] px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:border-violet-400">
                <Upload className="h-3.5 w-3.5" />
                <span>Preview demo_detection_proof.jpg</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-2.5">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {SURVIVOR_DETECTION_DETAILS.demoExplanation}
            </p>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-300/90">
              {SURVIVOR_DETECTION_DETAILS.baselineNote}
            </p>
          </div>
        </div>
      </div>

      {/* Implementation Workflow & Technical Accuracy */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-6">
          <h3 className="text-xs font-semibold tracking-wide text-cyan-700 dark:text-cyan-400">
            Implementation Workflow
          </h3>
          <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-200">
            {SURVIVOR_DETECTION_DETAILS.implementationWorkflow.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="font-mono text-xs tabular-nums pt-0.5 text-cyan-700 dark:text-cyan-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/[0.06] p-6">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <h3 className="text-xs font-semibold tracking-wide">
              Technical Accuracy &amp; Scope Notes
            </h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {SURVIVOR_DETECTION_DETAILS.technicalAccuracyPoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
