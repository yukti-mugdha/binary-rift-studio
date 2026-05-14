import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const DEFAULT_SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', icon: 'Github', href: 'https://github.com' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com' },
  { id: 'twitter', label: 'Twitter', icon: 'Twitter', href: 'https://twitter.com' },
  { id: 'mail', label: 'Email', icon: 'Mail', href: 'mailto:hello@example.com' },
];

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const INITIAL_ERRORS = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validate(fields) {
  const errs = { name: '', email: '', subject: '', message: '' };
  if (!fields.name.trim()) errs.name = 'Name is required.';
  else if (fields.name.trim().length < 2) errs.name = 'Name must be at least 2 characters.';
  if (!fields.email.trim()) errs.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errs.email = 'Enter a valid email address.';
  if (!fields.subject.trim()) errs.subject = 'Subject is required.';
  else if (fields.subject.trim().length < 3) errs.subject = 'Subject must be at least 3 characters.';
  if (!fields.message.trim()) errs.message = 'Message is required.';
  else if (fields.message.trim().length < 10) errs.message = 'Message must be at least 10 characters.';
  return errs;
}

function hasErrors(errs) {
  return Object.values(errs).some((v) => v !== '');
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const socialVariants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.45, ease: 'easeOut' },
  }),
};

export default function ContactSection({ onSubmit, socialLinks }) {
  const links = Array.isArray(socialLinks) && socialLinks.length > 0 ? socialLinks : DEFAULT_SOCIAL_LINKS;

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState({ name: false, email: false, subject: false, message: false });
  const [submitStatus, setSubmitStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  function handleChange(e) {
    const { name, value } = e.currentTarget;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      const errs = validate(updated);
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  }

  function handleBlur(e) {
    const { name } = e.currentTarget;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errs = validate(form);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (hasErrors(errs)) return;

    setLoading(true);
    setSubmitStatus(null);

    await new Promise((res) => setTimeout(res, 1600));

    try {
      if (typeof onSubmit === 'function') {
        await onSubmit({ ...form });
      }
      setSubmitStatus('success');
      setForm(INITIAL_FORM);
      setTouched({ name: false, email: false, subject: false, message: false });
      setErrors(INITIAL_ERRORS);
    } catch {
      setSubmitStatus('error');
    } finally {
      setLoading(false);
    }
  }

  const SendIcon = Icons['Send'] || Icons['HelpCircle'];
  const CheckCircleIcon = Icons['CheckCircle2'] || Icons['HelpCircle'];
  const AlertCircleIcon = Icons['AlertCircle'] || Icons['HelpCircle'];
  const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#f0e6ff] via-[#e8eeff] to-[#fce4f3] dark:from-[#0f0a1a] dark:via-[#0d1126] dark:to-[#1a0d1e]" />
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#d4b8ff]/30 blur-3xl -z-10" />
      <div className="absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full bg-[#b8d4ff]/25 blur-3xl -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#f9c5ea]/20 blur-3xl -z-10" />

      <motion.div
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div variants={itemVariants} className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#E7D1FF]/60 dark:bg-[#3b1f6e]/50 text-[#7c3aed] dark:text-[#c4a0ff] backdrop-blur-sm border border-[#c4a0ff]/30 mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-800 dark:text-white leading-tight">
            Let&apos;s{' '}
            <span className="bg-gradient-to-r from-[#B494FC] via-[#7D8ACC] to-[#c084fc] bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? Send a message and I&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="rounded-3xl border border-white/40 dark:border-white/10 bg-white/30 dark:bg-white/5 backdrop-blur-2xl shadow-2xl shadow-violet-200/30 dark:shadow-violet-900/30 p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Johnson"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full rounded-2xl px-5 py-4 text-sm bg-white/50 dark:bg-white/8 backdrop-blur-sm border transition-all duration-200 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100 shadow-inner ${
                      errors.name && touched.name
                        ? 'border-rose-400 dark:border-rose-500 focus:ring-2 focus:ring-rose-300/40'
                        : 'border-[#d4b8ff]/60 dark:border-white/15 focus:border-[#B494FC] focus:ring-2 focus:ring-[#B494FC]/25'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.name && touched.name && (
                      <motion.p
                        id="error-name"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1.5 text-xs text-rose-500 dark:text-rose-400 font-medium"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="alex@example.com"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full rounded-2xl px-5 py-4 text-sm bg-white/50 dark:bg-white/8 backdrop-blur-sm border transition-all duration-200 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100 shadow-inner ${
                      errors.email && touched.email
                        ? 'border-rose-400 dark:border-rose-500 focus:ring-2 focus:ring-rose-300/40'
                        : 'border-[#d4b8ff]/60 dark:border-white/15 focus:border-[#B494FC] focus:ring-2 focus:ring-[#B494FC]/25'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.email && touched.email && (
                      <motion.p
                        id="error-email"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1.5 text-xs text-rose-500 dark:text-rose-400 font-medium"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project Collaboration"
                    value={form.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className={`w-full rounded-2xl px-5 py-4 text-sm bg-white/50 dark:bg-white/8 backdrop-blur-sm border transition-all duration-200 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100 shadow-inner ${
                      errors.subject && touched.subject
                        ? 'border-rose-400 dark:border-rose-500 focus:ring-2 focus:ring-rose-300/40'
                        : 'border-[#d4b8ff]/60 dark:border-white/15 focus:border-[#B494FC] focus:ring-2 focus:ring-[#B494FC]/25'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.subject && touched.subject && (
                      <motion.p
                        id="error-subject"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1.5 text-xs text-rose-500 dark:text-rose-400 font-medium"
                      >
                        {errors.subject}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex-1 flex flex-col">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or idea..."
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`w-full flex-1 rounded-2xl px-5 py-4 text-sm bg-white/50 dark:bg-white/8 backdrop-blur-sm border transition-all duration-200 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100 shadow-inner resize-none ${
                      errors.message && touched.message
                        ? 'border-rose-400 dark:border-rose-500 focus:ring-2 focus:ring-rose-300/40'
                        : 'border-[#d4b8ff]/60 dark:border-white/15 focus:border-[#B494FC] focus:ring-2 focus:ring-[#B494FC]/25'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.message && touched.message && (
                      <motion.p
                        id="error-message"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1.5 text-xs text-rose-500 dark:text-rose-400 font-medium"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center gap-6">
              <AnimatePresence mode="wait">
                {submitStatus === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex items-center gap-3 rounded-2xl px-5 py-4 bg-emerald-100/70 dark:bg-emerald-900/30 border border-emerald-300/60 dark:border-emerald-700/50 backdrop-blur-sm"
                    role="alert"
                  >
                    <CheckCircleIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                      Message sent successfully! I&apos;ll get back to you soon.
                    </p>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex items-center gap-3 rounded-2xl px-5 py-4 bg-rose-100/70 dark:bg-rose-900/30 border border-rose-300/60 dark:border-rose-700/50 backdrop-blur-sm"
                    role="alert"
                  >
                    <AlertCircleIcon className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                      Something went wrong. Please try again.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={loading ? {} : { scale: 1.03, boxShadow: '0 0 32px 6px rgba(180,148,252,0.45)' }}
                whileTap={loading ? {} : { scale: 0.97 }}
                transition={{ duration: 0.2 }}
                aria-label="Send message"
                className="relative inline-flex items-center justify-center gap-3 rounded-full px-10 py-4 text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-[#B494FC] via-[#9b72f5] to-[#7D8ACC] border border-white/20 shadow-lg shadow-violet-300/30 dark:shadow-violet-800/40 transition-opacity duration-200 disabled:opacity-60 disabled:cursor-not-allowed overflow-hidden"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-white/10 to-transparent pointer-events-none" />
                {loading ? (
                  <>
                    <LoaderIcon className="w-4 h-4 animate-spin" />
                    Sending&hellip;
                  </>
                ) : (
                  <>
                    <SendIcon className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-12 flex flex-col items-center gap-5">
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500">
            Find me on
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {links.map((link, i) => {
              const RawIcon = Icons[link?.icon] || Icons['HelpCircle'];
              return (
                <motion.a
                  key={link?.id ?? i}
                  href={link?.href ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link?.label ?? 'Social link'}
                  custom={i}
                  variants={socialVariants}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  whileHover={{ y: -6, scale: 1.12 }}
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="group flex items-center gap-2.5 rounded-2xl px-5 py-3 bg-white/40 dark:bg-white/6 backdrop-blur-md border border-[#d4b8ff]/50 dark:border-white/10 shadow-md shadow-violet-100/30 dark:shadow-violet-900/20 text-slate-600 dark:text-slate-300 hover:bg-[#E7D1FF]/60 dark:hover:bg-[#3b1f6e]/40 hover:text-[#7c3aed] dark:hover:text-[#c4a0ff] transition-colors duration-200"
                >
                  <RawIcon className="w-4 h-4" />
                  <span className="text-xs font-semibold">{link?.label}</span>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
