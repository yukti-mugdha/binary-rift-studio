import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultNavLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const defaultSocialLinks = [
  { label: 'GitHub', icon: 'Github', href: 'https://github.com' },
  { label: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com' },
  { label: 'Twitter', icon: 'Twitter', href: 'https://twitter.com' },
  { label: 'Mail', icon: 'Mail', href: 'mailto:hello@portfolio.dev' },
];

const containerVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.08,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

function Footer({ navLinks, socialLinks }) {
  const links = navLinks?.length ? navLinks : defaultNavLinks;
  const socials = socialLinks?.length ? socialLinks : defaultSocialLinks;

  const [showTop, setShowTop] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const ArrowUpIcon = Icons['ArrowUp'] || Icons['HelpCircle'];
  const HeartIcon = Icons['Heart'] || Icons['HelpCircle'];

  return (
    <footer className="relative w-full mt-24">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-100/60 via-blue-50/40 to-pink-100/50 dark:from-violet-950/60 dark:via-slate-900/80 dark:to-indigo-950/60" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent" />
      </div>

      <div
        className="absolute top-0 left-0 right-0 h-px"
        aria-hidden="true"
        style={{}}
      />

      <div className="relative z-10 backdrop-blur-xl bg-white/30 dark:bg-slate-900/40 border-t border-white/40 dark:border-white/10 shadow-[0_-8px_32px_0_rgba(180,148,252,0.10)]">
        <motion.div
          className="max-w-[1356px] mx-auto px-6 md:px-10 lg:px-16 py-10 md:py-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-6">
            <motion.div variants={childVariants} className="flex flex-col gap-3">
              <a
                href="#home"
                className="inline-block text-xl font-bold tracking-tight font-inter bg-gradient-to-r from-violet-500 via-purple-400 to-pink-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-200 w-fit"
                aria-label="portfolio-showcase-prime home"
              >
                portfolio<span className="text-violet-400">.</span>prime
              </a>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-inter tracking-wide max-w-[220px] leading-relaxed">
                Crafted with precision &amp; passion by a software developer student.
              </p>
            </motion.div>

            <motion.nav
              variants={childVariants}
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {links.map((link, i) => (
                <motion.a
                  key={link?.href ?? i}
                  href={link?.href ?? '#'}
                  className="relative text-sm font-medium font-inter text-slate-600 dark:text-slate-300 transition-colors duration-200 hover:text-violet-500 dark:hover:text-violet-300 py-1"
                  onHoverStart={() => setHoveredNav(i)}
                  onHoverEnd={() => setHoveredNav(null)}
                  aria-label={link?.label}
                >
                  {link?.label}
                  <AnimatePresence>
                    {hoveredNav === i && (
                      <motion.span
                        key="underline"
                        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-violet-400 to-pink-400 rounded-full"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        exit={{ scaleX: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        style={{ originX: 0 }}
                      />
                    )}
                  </AnimatePresence>
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              variants={childVariants}
              className="flex items-center gap-3"
              aria-label="Social media links"
            >
              {socials.map((social, i) => {
                const SocialIcon = Icons[social?.icon] || Icons['HelpCircle'];
                return (
                  <motion.a
                    key={social?.label ?? i}
                    href={social?.href ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social?.label}
                    className="group relative flex items-center justify-center w-10 h-10 rounded-xl backdrop-blur-md bg-white/50 dark:bg-white/10 border border-white/60 dark:border-white/20 text-slate-500 dark:text-slate-300 shadow-sm transition-all duration-200"
                    whileHover={{ scale: 1.12, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 18 }}
                  >
                    <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-400/20 to-pink-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200" aria-hidden="true" />
                    <SocialIcon size={17} strokeWidth={1.8} className="relative z-10 transition-colors duration-200 group-hover:text-violet-500 dark:group-hover:text-violet-300" />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            variants={childVariants}
            className="mt-8 pt-6 border-t border-white/40 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3"
          >
            <p className="text-xs text-slate-400 dark:text-slate-500 font-inter tracking-wide flex items-center gap-1.5">
              &copy; {currentYear} portfolio-showcase-prime. Made with
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
                aria-hidden="true"
              >
                <HeartIcon size={11} className="text-pink-400 fill-pink-400" />
              </motion.span>
              All rights reserved.
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-inter tracking-wide">
              Built with React &amp; Tailwind CSS
            </p>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            key="back-to-top"
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-violet-400 to-pink-400 shadow-lg shadow-violet-300/40 dark:shadow-violet-700/40 border border-white/40 text-white focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            whileHover={{ scale: 1.12, boxShadow: '0 8px 32px 0 rgba(180,148,252,0.45)' }}
            whileTap={{ scale: 0.92 }}
            aria-label="Back to top"
          >
            <ArrowUpIcon size={18} strokeWidth={2.2} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}

export default Footer;
