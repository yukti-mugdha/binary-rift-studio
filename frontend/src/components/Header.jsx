import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_NAV_LINKS = [
  { label: 'Home', route: '#home' },
  { label: 'About', route: '#about' },
  { label: 'Skills', route: '#skills' },
  { label: 'Projects', route: '#projects' },
  { label: 'Experience', route: '#experience' },
  { label: 'Certifications', route: '#certifications' },
  { label: 'Testimonials', route: '#testimonials' },
  { label: 'Contact', route: '#contact' },
];

export default function Header({ onThemeToggle, currentTheme, navLinks }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  const links = navLinks?.length ? navLinks : DEFAULT_NAV_LINKS;

  const SunIcon = Icons['Sun'] || Icons['HelpCircle'];
  const MoonIcon = Icons['Moon'] || Icons['HelpCircle'];
  const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
  const XIcon = Icons['X'] || Icons['HelpCircle'];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = links.map((l) => l?.route?.replace('#', ''));
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [links]);

  const handleNavClick = (route) => {
    setActiveSection(route);
    setMobileOpen(false);
    const id = route?.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isDark = currentTheme === 'dark';

  const navVariants = {
    hidden: { opacity: 0, y: -24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const linkContainerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.07, delayChildren: 0.3 },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, scale: 0.97, y: -12 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.97, y: -8, transition: { duration: 0.2, ease: 'easeIn' } },
  };

  const mobileLinkVariants = {
    hidden: { opacity: 0, x: -16 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.06, duration: 0.28, ease: 'easeOut' },
    }),
  };

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={[
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
        'px-4 py-3',
      ].join(' ')}
    >
      <div
        className={[
          'mx-auto max-w-screen-xl rounded-2xl px-5 py-3 flex items-center justify-between gap-4',
          'border border-white/30',
          'backdrop-blur-xl',
          isDark
            ? 'bg-slate-900/60 shadow-lg shadow-black/20'
            : 'bg-white/60 shadow-lg shadow-violet-200/40',
          scrolled
            ? isDark
              ? 'shadow-xl shadow-black/30 border-white/20'\n              : 'shadow-xl shadow-violet-300/50 border-violet-200/50'
            : '',
          'transition-all duration-500',
        ].join(' ')}
      >
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 select-none"
          aria-label="Go to home"
        >
          <span
            className={[
              'inline-flex items-center justify-center w-9 h-9 rounded-xl text-sm font-bold tracking-widest',
              isDark
                ? 'bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-inner shadow-violet-400/30'
                : 'bg-gradient-to-br from-violet-400 to-indigo-400 text-white shadow-inner shadow-violet-300/40',
            ].join(' ')}
          >
            DS
          </span>
          <span
            className={[
              'font-bold text-base tracking-tight hidden sm:block',
              isDark ? 'text-white' : 'text-slate-800',
            ].join(' ')}
          >
            Dev<span className="text-violet-400">Student</span>
          </span>
        </motion.a>

        <motion.nav
          variants={linkContainerVariants}
          initial="hidden"
          animate="visible"
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {links.map((link) => {
            const isActive = activeSection === link?.route;
            return (
              <motion.a
                key={link?.route}
                href={link?.route}
                variants={linkVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => { e.preventDefault(); handleNavClick(link?.route); }}
                className={[
                  'relative px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 select-none',
                  isActive
                    ? isDark
                      ? 'text-violet-300 bg-violet-500/20 shadow-inner shadow-violet-500/10'
                      : 'text-violet-700 bg-violet-100/80 shadow-inner shadow-violet-200/40'
                    : isDark
                    ? 'text-slate-300 hover:text-white hover:bg-white/10'
                    : 'text-slate-600 hover:text-violet-700 hover:bg-violet-50/70',
                ].join(' ')}
                aria-current={isActive ? 'page' : undefined}
              >
                {link?.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className={[
                      'absolute inset-0 rounded-full -z-10',
                      isDark ? 'bg-violet-500/20' : 'bg-violet-100/90',
                    ].join(' ')}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            );
          })}
        </motion.nav>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 18 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onThemeToggle?.()}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={[
              'w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-200',
              isDark
                ? 'bg-slate-700/70 text-amber-300 hover:bg-slate-600/80 border border-white/10'
                : 'bg-violet-50/80 text-violet-600 hover:bg-violet-100/90 border border-violet-200/50',
            ].join(' ')}
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <SunIcon size={17} strokeWidth={2} />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 30, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -30, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <MoonIcon size={17} strokeWidth={2} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={[
              'lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-200',
              isDark
                ? 'bg-slate-700/70 text-white border border-white/10 hover:bg-slate-600/80'
                : 'bg-violet-50/80 text-slate-700 border border-violet-200/50 hover:bg-violet-100/90',
            ].join(' ')}
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  <XIcon size={17} strokeWidth={2.2} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  <MenuIcon size={17} strokeWidth={2.2} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={[
              'lg:hidden mx-auto max-w-screen-xl mt-2 rounded-2xl overflow-hidden',
              'border border-white/30',
              'backdrop-blur-xl',
              isDark
                ? 'bg-slate-900/80 shadow-xl shadow-black/30'
                : 'bg-white/75 shadow-xl shadow-violet-200/50',
            ].join(' ')}
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col px-4 py-4 gap-1">
              {links.map((link, i) => {
                const isActive = activeSection === link?.route;
                return (
                  <motion.a
                    key={link?.route}
                    href={link?.route}
                    custom={i}
                    variants={mobileLinkVariants}
                    initial="hidden"
                    animate="visible"
                    onClick={(e) => { e.preventDefault(); handleNavClick(link?.route); }}
                    className={[
                      'px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 select-none',
                      isActive
                        ? isDark
                          ? 'bg-violet-500/25 text-violet-300'
                          : 'bg-violet-100/90 text-violet-700'
                        : isDark
                        ? 'text-slate-300 hover:bg-white/8 hover:text-white'
                        : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700',
                    ].join(' ')}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link?.label}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
