import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_SKILLS = [
  { name: 'Python', icon: 'Code2', level: 88, category: 'Languages', accent: '#B494FC' },
  { name: 'Java', icon: 'Coffee', level: 80, category: 'Languages', accent: '#93C5FD' },
  { name: 'C++', icon: 'Cpu', level: 72, category: 'Languages', accent: '#F9A8D4' },
  { name: 'JavaScript', icon: 'Braces', level: 91, category: 'Languages', accent: '#FCD34D' },
  { name: 'HTML', icon: 'Globe', level: 95, category: 'Web', accent: '#FB923C' },
  { name: 'CSS', icon: 'Palette', level: 90, category: 'Web', accent: '#60A5FA' },
  { name: 'React', icon: 'Atom', level: 85, category: 'Frameworks', accent: '#67E8F9' },
  { name: 'Node.js', icon: 'Server', level: 78, category: 'Frameworks', accent: '#86EFAC' },
  { name: 'Git', icon: 'GitBranch', level: 87, category: 'Tools', accent: '#FCA5A5' },
  { name: 'Firebase', icon: 'Flame', level: 75, category: 'Tools', accent: '#FDE68A' },
  { name: 'MongoDB', icon: 'Database', level: 73, category: 'Tools', accent: '#6EE7B7' },
];

const CATEGORIES = ['All', 'Languages', 'Web', 'Frameworks', 'Tools'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

function ProgressBar({ level, accent, inView }) {
  return (
    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-3">
      <motion.div
        className="h-full rounded-full"
        initial={{ width: 0 }}
        animate={{ width: inView ? `${level}%` : '0%' }}
        transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
        style={{ background: `linear-gradient(90deg, ${accent}99, ${accent})` }}
      />
    </div>
  );
}

function SkillCard({ skill, inView }) {
  const [hovered, setHovered] = useState(false);
  const IconComponent = Icons[skill?.icon] || Icons['HelpCircle'];

  return (
    <motion.div
      variants={cardVariants}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group cursor-default rounded-3xl p-6 flex flex-col items-center gap-3
        bg-white/10 dark:bg-white/5
        backdrop-blur-xl
        border border-white/20 dark:border-white/10
        shadow-[0_8px_32px_0_rgba(180,148,252,0.10),inset_0_1px_0_rgba(255,255,255,0.18)]
        transition-all duration-300
      "
      whileHover={
        {
          y: -6,
          boxShadow: `0 0 0 2px ${skill?.accent}66, 0 16px 48px 0 ${skill?.accent}33, inset 0 1px 0 rgba(255,255,255,0.22)`,
        }
      }
    >
      <motion.div
        className="w-14 h-14 rounded-2xl flex items-center justify-center
          bg-white/15 dark:bg-white/10
          shadow-[0_4px_16px_0_rgba(180,148,252,0.18),inset_0_1px_0_rgba(255,255,255,0.25)]
          backdrop-blur-md
        "
        animate={hovered ? { scale: 1.12, rotate: 4 } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <IconComponent
          size={26}
          strokeWidth={1.6}
          color={skill?.accent || '#B494FC'}
          className="drop-shadow-sm"
        />
      </motion.div>

      <div className="text-center w-full">
        <p className="text-sm font-semibold tracking-wide text-slate-800 dark:text-white/90 leading-tight">
          {skill?.name}
        </p>
        <p className="text-xs text-slate-500 dark:text-white/40 mt-0.5 font-medium">
          {skill?.category}
        </p>
      </div>

      <div className="w-full">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-slate-500 dark:text-white/40 font-medium">Proficiency</span>
          <motion.span
            className="text-xs font-bold"
            style={{ color: skill?.accent }}
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            {skill?.level}%
          </motion.span>
        </div>
        <ProgressBar level={skill?.level ?? 0} accent={skill?.accent ?? '#B494FC'} inView={inView} />
      </div>

      {hovered && (
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${skill?.accent}18 0%, transparent 70%)`,
          }}
        />
      )}
    </motion.div>
  );
}

export default function SkillsSection({ skills }) {
  const resolvedSkills = skills?.length ? skills : DEFAULT_SKILLS;
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const filtered = activeCategory === 'All'
    ? resolvedSkills
    : resolvedSkills.filter((s) => s?.category === activeCategory);

  const ChevronRight = Icons['ChevronRight'] || Icons['HelpCircle'];
  const Sparkles = Icons['Sparkles'] || Icons['HelpCircle'];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(180,148,252,0.13) 0%, rgba(147,197,253,0.09) 40%, transparent 80%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(249,168,212,0.10) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-violet-300/10 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-20 right-10 w-96 h-72 rounded-full bg-sky-300/10 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-white/20 dark:bg-white/10
            border border-white/30 dark:border-white/15
            backdrop-blur-sm shadow-sm mb-5"
          >
            <Sparkles size={14} className="text-violet-400" />
            <span className="text-xs font-semibold tracking-widest uppercase text-violet-500 dark:text-violet-300">
              Tech Stack
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-800 dark:text-white leading-tight">
            Skills &amp;{' '}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #B494FC 0%, #93C5FD 50%, #F9A8D4 100%)' }}
            >
              Expertise
            </span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-500 dark:text-white/50 max-w-xl mx-auto font-normal leading-relaxed">
            A curated set of tools and technologies I use to build modern, scalable software.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2 rounded-full text-sm font-semibold tracking-wide
                  transition-all duration-300 border backdrop-blur-sm
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400
                  ${
                    isActive
                      ? 'bg-white/30 dark:bg-white/15 border-violet-300/60 text-slate-800 dark:text-white shadow-[0_0_16px_0_rgba(180,148,252,0.22)]'
                      : 'bg-white/10 dark:bg-white/5 border-white/20 dark:border-white/10 text-slate-500 dark:text-white/50 hover:bg-white/20 hover:text-slate-700 dark:hover:text-white/80'
                  }
                `}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'linear-gradient(135deg, rgba(180,148,252,0.22) 0%, rgba(147,197,253,0.18) 100%)' }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat}
                  {isActive && <ChevronRight size={12} strokeWidth={2.5} />}
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid gap-5"
          style={{
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 180px), 1fr))',
          }}
        >
          {filtered.map((skill) => (
            <SkillCard key={skill?.name} skill={skill} inView={inView} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-slate-400 dark:text-white/30 text-sm"
          >
            No skills in this category yet.
          </motion.div>
        )}
      </div>
    </section>
  );
}
