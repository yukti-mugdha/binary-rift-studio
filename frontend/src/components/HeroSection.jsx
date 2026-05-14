import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import heroBg from '../assets/modern_portfolio_hero_background.jpg';

const TYPING_PHRASES = [
  'Full-Stack Developer',
  'Software Engineering Student',
  'Open Source Enthusiast',
  'UI/UX Craftsman',
  'Problem Solver',
];

const DEFAULT_NAME = 'Alex Rivera';
const DEFAULT_TAGLINE = 'Building elegant software with precision and purpose.';
const DEFAULT_CTA = [
  { label: 'View Projects', href: '#projects', variant: 'primary' },
  { label: 'Download CV', href: '#resume', variant: 'secondary' },
];

function useTypingEffect(phrases, typingSpeed = 80, deletingSpeed = 45, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases?.[phraseIndex] ?? '';
    let timeout;

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return displayed;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const orbVariants = [
  {
    animate: {
      x: [0, 60, -30, 0],
      y: [0, -40, 50, 0],
      scale: [1, 1.12, 0.95, 1],
    },
    transition: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
  },
  {
    animate: {
      x: [0, -50, 40, 0],
      y: [0, 60, -30, 0],
      scale: [1, 0.92, 1.1, 1],
    },
    transition: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
  },
  {
    animate: {
      x: [0, 30, -60, 0],
      y: [0, -50, 20, 0],
      scale: [1, 1.08, 0.96, 1],
    },
    transition: { duration: 26, repeat: Infinity, ease: 'easeInOut' },
  },
];

export default function HeroSection({ name, tagline, ctaButtons }) {
  const resolvedName = name ?? DEFAULT_NAME;
  const resolvedTagline = tagline ?? DEFAULT_TAGLINE;
  const resolvedCta = ctaButtons ?? DEFAULT_CTA;
  const typedText = useTypingEffect(TYPING_PHRASES);
  const [imgError, setImgError] = useState(false);

  const ArrowDown = Icons['ArrowDown'] || Icons['HelpCircle'];
  const Download = Icons['Download'] || Icons['HelpCircle'];
  const FolderOpen = Icons['FolderOpen'] || Icons['HelpCircle'];

  const handleImgError = useCallback(() => setImgError(true), []);

  const scrollDown = useCallback(() => {
    const el = document.getElementById('about');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {!imgError && (
        <img
          src={heroBg}
          alt=""
          onError={handleImgError}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none select-none"
          aria-hidden="true"
        />
      )}

      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{}}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#f0e7ff] via-[#e8f0ff] to-[#fce4f6] opacity-90" />
      </div>

      {orbVariants.map((orb, i) => (
        <motion.div
          key={i}
          className={[
            'absolute rounded-full blur-3xl opacity-50 pointer-events-none',
            i === 0 && 'w-[520px] h-[520px] bg-gradient-to-br from-[#c4b0ff] to-[#a5c8ff] top-[-10%] left-[-8%]',
            i === 1 && 'w-[400px] h-[400px] bg-gradient-to-br from-[#ffcbf2] to-[#b5d8ff] bottom-[-8%] right-[-6%]',
            i === 2 && 'w-[300px] h-[300px] bg-gradient-to-br from-[#d4f0e8] to-[#e2d4ff] top-[30%] right-[10%]',
          ]
            .filter(Boolean)
            .join(' ')}
          animate={orb.animate}
          transition={orb.transition}
        />
      ))}

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 py-24 md:py-32 flex flex-col items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full flex flex-col items-center"
        >
          <motion.div
            variants={itemVariants}
            className="w-full"
          >
            <div
              className="relative w-full rounded-[2rem] overflow-hidden p-10 md:p-16"
              style={{}}
            >
              <div className="absolute inset-0 rounded-[2rem] bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_8px_64px_0_rgba(180,148,252,0.18),inset_0_1px_0_rgba(255,255,255,0.8)] pointer-events-none" />

              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent rounded-full pointer-events-none" />

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 flex flex-col items-center gap-7 text-center"
              >
                <motion.div variants={itemVariants} className="flex flex-col items-center gap-3">
                  <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#7D8ACC] px-4 py-1.5 rounded-full bg-[#E7D1FF]/60 border border-[#B494FC]/30 backdrop-blur-sm">
                    Portfolio · Software Developer
                  </span>
                </motion.div>

                <motion.h1
                  variants={itemVariants}
                  className="font-inter font-bold text-5xl md:text-7xl leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#4a1f8c] via-[#7D8ACC] to-[#B494FC] select-none"
                >
                  {resolvedName}
                </motion.h1>

                <motion.div
                  variants={itemVariants}
                  className="flex items-center justify-center gap-2 min-h-[2.5rem]"
                  aria-live="polite"
                  aria-label={`Current role: ${typedText}`}
                >
                  <span className="font-inter font-semibold text-xl md:text-2xl text-[#6b4fa8]/80 tracking-wide">
                    {typedText}
                  </span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-block w-0.5 h-7 rounded-full bg-[#B494FC] align-middle"
                    aria-hidden="true"
                  />
                </motion.div>

                <motion.p
                  variants={itemVariants}
                  className="font-inter text-base md:text-lg text-[#4a3f6b]/70 max-w-xl leading-relaxed"
                >
                  {resolvedTagline}
                </motion.p>

                <motion.div
                  variants={itemVariants}
                  className="flex flex-wrap items-center justify-center gap-4 mt-2"
                >
                  {resolvedCta?.map((btn, idx) => {
                    const isPrimary = btn?.variant === 'primary';
                    const BtnIcon = isPrimary
                      ? (Icons['FolderOpen'] || Icons['HelpCircle'])
                      : (Icons['Download'] || Icons['HelpCircle']);

                    return (
                      <motion.a
                        key={idx}
                        href={btn?.href ?? '#'}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className={[
                          'relative inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-inter font-semibold text-sm md:text-base tracking-wide transition-all duration-300 select-none outline-none focus-visible:ring-2 focus-visible:ring-[#B494FC] focus-visible:ring-offset-2',
                          isPrimary
                            ? 'bg-gradient-to-r from-[#B494FC] to-[#7D8ACC] text-white shadow-[0_4px_32px_0_rgba(180,148,252,0.45)] hover:shadow-[0_6px_40px_0_rgba(180,148,252,0.65)] border border-white/20'
                            : 'bg-white/50 backdrop-blur-md text-[#4a1f8c] border border-[#B494FC]/40 shadow-[0_2px_16px_0_rgba(180,148,252,0.15)] hover:bg-white/70 hover:border-[#B494FC]/70 hover:shadow-[0_4px_24px_0_rgba(180,148,252,0.3)]',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-label={btn?.label}
                      >
                        {isPrimary && (
                          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#c9adff] to-[#99aaff] opacity-0 hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
                        )}
                        <BtnIcon size={18} strokeWidth={2} aria-hidden="true" />
                        {btn?.label}
                      </motion.a>
                    );
                  })}
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-3 mt-4"
                >
                  {['Python', 'JavaScript', 'React', 'Node.js', 'Firebase'].map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-[#7D8ACC] px-3 py-1 rounded-full bg-[#E7D1FF]/50 border border-[#B494FC]/20 backdrop-blur-sm tracking-wide hidden sm:inline-block"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          <motion.button
            variants={itemVariants}
            onClick={scrollDown}
            whileHover={{ y: 4, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 flex flex-col items-center gap-2 text-[#7D8ACC]/70 hover:text-[#B494FC] transition-colors duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-[#B494FC] rounded-full p-2"
            aria-label="Scroll to about section"
          >
            <span className="text-xs font-inter font-medium tracking-widest uppercase opacity-70 group-hover:opacity-100 transition-opacity">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-9 h-9 rounded-full border border-[#B494FC]/40 bg-white/40 backdrop-blur-sm flex items-center justify-center shadow-sm group-hover:border-[#B494FC]/80 group-hover:bg-white/60 transition-all duration-300"
            >
              <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
