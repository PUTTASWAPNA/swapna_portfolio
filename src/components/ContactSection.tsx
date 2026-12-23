import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, PencilLine, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PROFILE, PortfolioCustomization } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';

interface ContactSectionProps {
  customization: PortfolioCustomization;
  onOpenCustomize: () => void;
}

export function ContactSection({
  customization,
  onOpenCustomize,
}: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<{
    tone: 'info' | 'success' | 'warning';
    text: string;
  } | null>(null);

  const configuredEmail = customization.email.trim();

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormNotice({
        tone: 'warning',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    if (!configuredEmail) {
      setFormNotice({
        tone: 'info',
        text: 'Draft validated. Add your destination email using "Set Email" so this form can launch your mail client directly.',
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:${configuredEmail}?subject=${subject}&body=${body}`;
    document.body.appendChild(mailtoLink);
    mailtoLink.click();
    document.body.removeChild(mailtoLink);

    setFormNotice({
      tone: 'success',
      text: `Opened an email draft addressed to ${configuredEmail}.`,
    });
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 border-t border-slate-900/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
          {/* Contact details column */}
          <MotionReveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                Contact
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Let’s connect on AI engineering and collaborations
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                Open to learning opportunities, hackathon collaborations, research discussions, and
                internships in Generative AI and software engineering.
              </p>
            </div>

            <div className="mt-8 divide-y divide-slate-900/10 dark:divide-white/10 border-y border-slate-900/10 dark:border-white/10">
              {/* LinkedIn */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 truncate max-w-full transition-colors"
                  >
                    <span className="truncate">{PROFILE.linkedinHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleCopy('linkedin', PROFILE.linkedinUrl)}
                  aria-label="Copy LinkedIn profile URL"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-300/80 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-cyan-500/60 dark:hover:border-cyan-400/60 hover:text-cyan-700 dark:hover:text-white transition-colors"
                >
                  {copiedKey === 'linkedin' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </motion.button>
              </div>

              {/* GitHub */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    GitHub
                  </p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                  >
                    <span>{PROFILE.githubHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleCopy('github', PROFILE.githubUrl)}
                  aria-label="Copy GitHub profile URL"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-300/80 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-cyan-500/60 dark:hover:border-cyan-400/60 hover:text-cyan-700 dark:hover:text-white transition-colors"
                >
                  {copiedKey === 'github' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </motion.button>
              </div>

              {/* Email Placeholder or Configured Email */}
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  {configuredEmail ? (
                    <a
                      href={`mailto:${configuredEmail}`}
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 truncate transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{configuredEmail}</span>
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium italic text-amber-700 dark:text-amber-300/90">
                      Placeholder — add email when ready
                    </p>
                  )}
                </div>
                {configuredEmail ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handleCopy('email', configuredEmail)}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-300/80 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-cyan-500/60 dark:hover:border-cyan-400/60 hover:text-cyan-700 dark:hover:text-white transition-colors"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={onOpenCustomize}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300/80 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 hover:border-cyan-500/60 dark:hover:border-cyan-400/60 transition-colors"
                  >
                    <PencilLine className="h-3 w-3" />
                    <span>Set Email</span>
                  </motion.button>
                )}
              </div>
            </div>
          </MotionReveal>

          {/* Interactive message draft composer */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
              noValidate
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                  Send a Message
                </h3>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {configuredEmail
                    ? `Prepares an email draft addressed to ${configuredEmail}.`
                    : 'Destination email is currently a placeholder. You can fill it in via "Set Email" anytime.'}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-slate-300/90 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300/90 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your project, opportunity, or question..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-slate-300/90 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-md shadow-indigo-600/25 transition-all hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>{configuredEmail ? 'Open Email Draft' : 'Validate Message Draft'}</span>
                </motion.button>

                {formNotice && (
                  <p
                    role="status"
                    className={`text-xs leading-relaxed ${
                      formNotice.tone === 'success'
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : formNotice.tone === 'warning'
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-cyan-700 dark:text-cyan-300'
                    }`}
                  >
                    {formNotice.text}
                  </p>
                )}
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
