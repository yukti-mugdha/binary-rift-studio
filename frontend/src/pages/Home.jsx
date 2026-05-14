import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';

const AboutSection = lazy(() => import('../components/AboutSection'));
const SkillsSection = lazy(() => import('../components/SkillsSection'));
const ProjectsSection = lazy(() => import('../components/ProjectsSection'));
const ExperienceSection = lazy(() => import('../components/ExperienceSection'));
const CertificationsSection = lazy(() => import('../components/CertificationsSection'));
const ResumeSection = lazy(() => import('../components/ResumeSection'));
const TestimonialsSection = lazy(() => import('../components/TestimonialsSection'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const Footer = lazy(() => import('../components/Footer'));

const SectionFallback = () => (
  <div className="w-full py-32 flex items-center justify-center">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
      className="w-8 h-8 rounded-full border-2 border-violet-300 border-t-violet-600"
    />
  </div>
);

const NAV_LINKS = [
  { label: 'Home', route: '#home' },
  { label: 'About', route: '#about' },
  { label: 'Skills', route: '#skills' },
  { label: 'Projects', route: '#projects' },
  { label: 'Experience', route: '#experience' },
  { label: 'Certifications', route: '#certifications' },
  { label: 'Testimonials', route: '#testimonials' },
  { label: 'Contact', route: '#contact' },
];

const FOOTER_NAV = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const FOOTER_SOCIALS = [
  { label: 'GitHub', icon: 'Github', href: 'https://github.com' },
  { label: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com' },
  { label: 'Twitter', icon: 'Twitter', href: 'https://twitter.com' },
  { label: 'Mail', icon: 'Mail', href: 'mailto:hello@portfolio.dev' },
];

const CONTACT_SOCIALS = [
  { id: 'github', label: 'GitHub', icon: 'Github', href: 'https://github.com' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com' },
  { id: 'twitter', label: 'Twitter', icon: 'Twitter', href: 'https://twitter.com' },
  { id: 'mail', label: 'Email', icon: 'Mail', href: 'mailto:hello@example.com' },
];

const pageTransition = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Home() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleContactSubmit = async (formData) => {
    await new Promise((res) => setTimeout(res, 800));
    return formData;
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="hidden"
      animate="visible"
      className="relative min-h-screen w-full overflow-x-hidden font-inter"
    >
      <div
        className="fixed inset-0 -z-50 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#f5f0ff] via-[#eef2ff] to-[#fdf4ff] dark:from-[#0a0714] dark:via-[#0e0f1f] dark:to-[#120a18]" />
        <motion.div
          className="absolute -top-60 -left-60 w-[900px] h-[900px] rounded-full bg-gradient-to-br from-violet-200/40 to-purple-100/30 dark:from-violet-900/20 dark:to-purple-900/10 blur-3xl"
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 50, 0],
            scale: [1, 1.05, 0.97, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-60 -right-60 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-sky-200/30 to-indigo-100/20 dark:from-sky-900/15 dark:to-indigo-900/10 blur-3xl"
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 40, -30, 0],
            scale: [1, 0.96, 1.06, 1],
          }}
          transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-pink-100/25 to-fuchsia-100/20 dark:from-pink-900/12 dark:to-fuchsia-900/08 blur-3xl"
          animate={{
            scale: [1, 1.1, 0.95, 1],
            rotate: [0, 15, -10, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <Header
        onThemeToggle={toggleTheme}
        currentTheme={theme}
        navLinks={NAV_LINKS}
      />

      <main className="relative w-full" role="main">
        <HeroSection />

        <AnimatePresence>
          <Suspense fallback={<SectionFallback />}>
            <AboutSection />
          </Suspense>
        </AnimatePresence>

        <Suspense fallback={<SectionFallback />}>
          <SkillsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ProjectsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ExperienceSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <CertificationsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ResumeSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <TestimonialsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ContactSection
            onSubmit={handleContactSubmit}
            socialLinks={CONTACT_SOCIALS}
          />
        </Suspense>
      </main>

      <Suspense fallback={<SectionFallback />}>
        <Footer
          navLinks={FOOTER_NAV}
          socialLinks={FOOTER_SOCIALS}
        />
      </Suspense>
    </motion.div>
  );
}
