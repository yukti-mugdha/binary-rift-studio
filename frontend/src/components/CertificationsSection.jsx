import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_CERTIFICATIONS = [
  {
    id: 1,
    name: 'Google Data Analytics',
    issuer: 'Google / Coursera',
    year: '2024',
    icon: 'BarChart2',
    accent: 'from-blue-400/30 to-cyan-300/20',
    border: 'hover:border-cyan-300/60',
    glow: 'hover:shadow-cyan-200/30',
  },
  {
    id: 2,
    name: 'Meta Front-End Developer',
    issuer: 'Meta / Coursera',
    year: '2024',
    icon: 'Code2',
    accent: 'from-violet-400/30 to-fuchsia-300/20',
    border: 'hover:border-fuchsia-300/60',
    glow: 'hover:shadow-fuchsia-200/30',
  },
  {
    id: 3,
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2023',
    icon: 'Cloud',
    accent: 'from-amber-300/30 to-orange-200/20',
    border: 'hover:border-amber-300/60',
    glow: 'hover:shadow-amber-200/30',
  },
  {
    id: 4,
    name: 'Python for Everybody',
    issuer: 'University of Michigan',
    year: '2023',
    icon: 'Terminal',
    accent: 'from-teal-400/30 to-emerald-300/20',
    border: 'hover:border-teal-300/60',
    glow: 'hover:shadow-teal-200/30',
  },
  {
    id: 5,
    name: 'JavaScript Algorithms',
    issuer: 'freeCodeCamp',
    year: '2023',
    icon: 'Braces',
    accent: 'from-yellow-300/30 to-lime-200/20',
    border: 'hover:border-yellow-300/60',
    glow: 'hover:shadow-yellow-200/30',
  },
  {
    id: 6,
    name: 'React — The Complete Guide',
    issuer: 'Udemy / Academind',
    year: '2024',
    icon: 'Layers',
    accent: 'from-sky-400/30 to-indigo-300/20',
    border: 'hover:border-sky-300/60',
    glow: 'hover:shadow-sky-200/30',
  },
  {
    id: 7,
    name: 'Firebase & Firestore Mastery',
    issuer: 'Udemy',
    year: '2023',
    icon: 'Flame',
    accent: 'from-rose-400/30 to-pink-300/20',
    border: 'hover:border-rose-300/60',
    glow: 'hover:shadow-rose-200/30',
  },
  {
    id: 8,
    name: 'Git & GitHub Bootcamp',
    issuer: 'Udemy / Colt Steele',
    year: '2023',
    icon: 'GitBranch',
    accent: 'from-purple-400/30 to-violet-300/20',
    border: 'hover:border-purple-300/60',
    glow: 'hover:shadow-purple-200/30',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function CertCard({ cert }) {
  const AwardIcon = Icons[cert?.icon] || Icons['Award'];
  const BadgeIcon = Icons['BadgeCheck'] || Icons['CheckCircle'];

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -6,
        scale: 1.03,
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      className={[
        'group relative flex flex-col items-start gap-4 p-6 rounded-3xl',
        'border border-white/20 bg-white/10 backdrop-blur-xl',
        'shadow-lg shadow-black/5 transition-all duration-300 cursor-default',
        cert?.border ?? 'hover:border-violet-300/60',
        cert?.glow ? `hover:shadow-xl ${cert.glow}` : 'hover:shadow-xl',
      ].join(' ')}
    >
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br opacity-60 ${cert?.accent ?? 'from-violet-400/20 to-fuchsia-300/10'}`}
      />

      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/5" />

      <div className="relative z-10 flex items-center justify-between w-full">
        <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 shadow-inner">
          <AwardIcon size={20} className="text-white drop-shadow-sm" strokeWidth={1.8} />
        </div>
        <BadgeIcon size={16} className="text-white/50 group-hover:text-white/80 transition-colors duration-300" strokeWidth={1.5} />
      </div>

      <div className="relative z-10 flex flex-col gap-1 w-full">
        <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 tracking-tight">
          {cert?.name ?? 'Certification'}
        </h3>
        <p className="text-xs text-white/60 font-medium truncate">
          {cert?.issuer ?? 'Issuer'}
        </p>
      </div>

      <div className="relative z-10 mt-auto">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-white/70 text-xs font-medium tracking-wide">
          <Icons.CalendarDays size={10} strokeWidth={2} />
          {cert?.year ?? '—'}
        </span>
      </div>
    </motion.div>
  );
}

function CertificationsSection({ certifications }) {
  const data = (certifications && certifications.length > 0) ? certifications : DEFAULT_CERTIFICATIONS;
  const [filter, setFilter] = useState('All');

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const years = ['All', ...Array.from(new Set(data.map((c) => c?.year).filter(Boolean))).sort((a, b) => b - a)];

  const filtered = filter === 'All' ? data : data.filter((c) => c?.year === filter);

  const TrophyIcon = Icons['Trophy'] || Icons['Award'];

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-violet-50/80 to-fuchsia-50/60" />
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20"
        style={{}}
      >
        <div className="w-full h-full rounded-full bg-gradient-radial from-violet-300 to-transparent" />
      </div>
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-16 left-1/4 w-72 h-72 rounded-full bg-violet-200/25 blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full bg-fuchsia-200/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-sky-200/15 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">

        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col items-center text-center gap-4 mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/40 border border-violet-200/60 backdrop-blur-sm shadow-sm mb-1">
            <TrophyIcon size={14} className="text-violet-500" strokeWidth={2} />
            <span className="text-xs font-semibold text-violet-600 tracking-widest uppercase">
              Achievements
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight leading-tight">
            Certifications &amp;
            <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent"> Awards</span>
          </h2>

          <p className="max-w-xl text-base text-slate-500 leading-relaxed font-medium">
            Verified credentials and recognitions earned through structured learning and continuous professional development.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {years.map((yr) => (
            <button
              key={yr}
              onClick={() => setFilter(yr)}
              aria-pressed={filter === yr}
              className={[
                'px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200',
                filter === yr
                  ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white border-transparent shadow-md shadow-violet-200/50'
                  : 'bg-white/40 border-white/50 text-slate-600 hover:bg-white/60 hover:border-violet-200/70 backdrop-blur-sm',
              ].join(' ')}
            >
              {yr}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid gap-5"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          }}
        >
          {filtered.map((cert) => (
            <CertCard key={cert?.id ?? cert?.name} cert={cert} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-3 py-20 text-slate-400"
          >
            <Icons.SearchX size={32} strokeWidth={1.5} />
            <p className="text-sm font-medium">No certifications found for {filter}.</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.55, delay: 0.5, ease: 'easeOut' }}
          className="mt-14 flex items-center justify-center gap-3"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-violet-300/60" />
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            {filtered.length} credential{filtered.length !== 1 ? 's' : ''}
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-fuchsia-300/60" />
        </motion.div>

      </div>
    </section>
  );
}

export default CertificationsSection;
