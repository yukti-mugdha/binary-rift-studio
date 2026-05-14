import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DownloadIcon = Icons['Download'] || Icons['HelpCircle'];
const CheckCircleIcon = Icons['CheckCircle2'] || Icons['HelpCircle'];
const FileTextIcon = Icons['FileText'] || Icons['HelpCircle'];
const SparklesIcon = Icons['Sparkles'] || Icons['HelpCircle'];

export default function ResumeSection({ resumeUrl }) {
  const [downloadState, setDownloadState] = useState('idle');

  const handleDownload = async () => {
    if (downloadState !== 'idle') return;
    setDownloadState('loading');
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setDownloadState('success');
    if (resumeUrl) {
      const anchor = document.createElement('a');
      anchor.href = resumeUrl;
      anchor.download = 'resume.pdf';
      anchor.click();
    }
    await new Promise((resolve) => setTimeout(resolve, 2200));
    setDownloadState('idle');
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut', staggerChildren: 0.15 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  };

  const buttonLabel = {
    idle: 'Download Resume',
    loading: 'Preparing…',
    success: 'Downloaded!',
  };

  const ButtonIcon =
    downloadState === 'success'
      ? CheckCircleIcon
      : downloadState === 'loading'
      ? SparklesIcon
      : DownloadIcon;

  return (
    <section
      id="resume"
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-indigo-50 to-pink-50 dark:from-[#0f0a1e] dark:via-[#12102a] dark:to-[#0d1225]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-radial from-violet-200/40 via-indigo-100/20 to-transparent blur-3xl dark:from-violet-900/30 dark:via-indigo-900/10" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-gradient-radial from-pink-200/30 to-transparent blur-2xl dark:from-pink-900/20" />
      </div>

      <motion.div
        className="relative mx-auto max-w-3xl px-6 md:px-10 flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div
          variants={childVariants}
          className="w-full rounded-[2rem] p-px"
          style={{}}
        >
          <div
            className="w-full rounded-[2rem] bg-white/40 dark:bg-white/5 backdrop-blur-2xl border border-white/60 dark:border-white/10 shadow-2xl shadow-violet-200/30 dark:shadow-violet-900/20 p-10 md:p-14 flex flex-col items-center gap-8"
          >
            <motion.div variants={childVariants} className="flex flex-col items-center gap-3 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100/80 dark:bg-violet-900/40 text-violet-600 dark:text-violet-300 text-xs font-semibold uppercase tracking-widest border border-violet-200/60 dark:border-violet-700/40">
                <SparklesIcon size={13} />
                Career Document
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white tracking-tight font-inter leading-tight">
                My Résumé
              </h2>
              <p className="text-base text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed font-inter">
                A concise overview of my skills, experience, and education — ready to download as a PDF.
              </p>
            </motion.div>

            <motion.div
              variants={childVariants}
              className="relative w-full max-w-xs rounded-2xl overflow-hidden border border-white/50 dark:border-white/10 shadow-lg shadow-violet-100/40 dark:shadow-violet-900/20"
              aria-label="CV preview thumbnail"
            >
              <div className="w-full bg-gradient-to-br from-violet-50 to-indigo-100 dark:from-[#1a1535] dark:to-[#1e1b40] px-6 pt-6 pb-0 flex flex-col gap-3">
                <div className="flex items-center gap-3 pb-3 border-b border-violet-100 dark:border-violet-800/30">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center shadow-md">
                    <FileTextIcon size={18} className="text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-100 font-inter">Alex Rivera</span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">Software Developer · Student</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 pb-4">
                  {['Python · Java · React · Node.js', 'Firebase · MongoDB · Git', 'B.Sc. Computer Science — 2025'].map((line, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 dark:bg-violet-500 shrink-0" />
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-inter">{line}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full h-10 bg-gradient-to-b from-transparent to-white/80 dark:to-[#0f0a1e]/80 backdrop-blur-sm" />
            </motion.div>

            <motion.div variants={childVariants}>
              <motion.button
                onClick={handleDownload}
                disabled={downloadState !== 'idle'}
                className="relative inline-flex items-center gap-3 px-9 py-4 rounded-full font-bold text-base text-white font-inter tracking-wide cursor-pointer disabled:cursor-not-allowed select-none overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-400/50"
                aria-label="Download Resume PDF"
                whileHover={downloadState === 'idle' ? { scale: 1.04 } : {}}
                whileTap={downloadState === 'idle' ? { scale: 0.97 } : {}}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500" />
                <AnimatePresence mode="wait">
                  {downloadState === 'loading' && (
                    <motion.span
                      key="glow-loading"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-400/60 via-pink-400/40 to-indigo-400/60"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                  {downloadState === 'success' && (
                    <motion.span
                      key="glow-success"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400/60 to-teal-400/40"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    />
                  )}
                </AnimatePresence>
                <motion.span
                  className="relative z-10 inline-flex items-center gap-3"
                  layout
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={downloadState}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="inline-flex items-center gap-3"
                    >
                      <ButtonIcon
                        size={18}
                        className={downloadState === 'loading' ? 'animate-spin' : ''}
                      />
                      {buttonLabel[downloadState]}
                    </motion.span>
                  </AnimatePresence>
                </motion.span>
              </motion.button>
            </motion.div>

            <motion.p
              variants={childVariants}
              className="text-xs text-slate-400 dark:text-slate-500 font-inter text-center"
            >
              PDF format · Updated June 2025 · &lt; 500 KB
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
