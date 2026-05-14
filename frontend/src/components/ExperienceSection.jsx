import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_EXPERIENCES = [
  {
    id: 1,
    role: 'Frontend Developer Intern',
    organization: 'TechNova Solutions',
    period: 'Jun 2024 – Aug 2024',
    type: 'Internship',
    description:
      'Built responsive React dashboards with real-time data visualization. Collaborated on a component library that reduced UI development time by 35%. Integrated REST APIs and implemented state management with Zustand.',
    skills: ['React', 'Tailwind CSS', 'Zustand', 'REST APIs'],
    icon: 'Briefcase',
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    organization: 'Freelance & Open Source',
    period: 'Jan 2024 – Present',
    type: 'Freelance',
    description:
      'Delivered three production web apps using React, Node.js, and Firebase for local businesses. Contributed to open-source projects on GitHub with a combined 200+ stars. Maintained CI/CD pipelines via GitHub Actions.',
    skills: ['Node.js', 'Firebase', 'MongoDB', 'GitHub Actions'],
    icon: 'Code2',
  },
  {
    id: 3,
    role: 'Software Engineering Trainee',
    organization: 'ByteForge Academy',
    period: 'Jul 2023 – Dec 2023',
    type: 'Training',
    description:
      'Completed an intensive 6-month program covering data structures, algorithms, and system design. Built a Python-based backend service and a Java microservice as capstone projects. Ranked top 5% of cohort.',
    skills: ['Python', 'Java', 'C++', 'Data Structures'],
    icon: 'GraduationCap',
  },
  {
    id: 4,
    role: 'IT Support & Lab Assistant',
    organization: 'State University IT Department',
    period: 'Sep 2022 – Jun 2023',
    type: 'Part-time',
    description:
      'Provided hardware/software support for 300+ lab workstations. Scripted automated maintenance tasks in Python, reducing manual workload by 40%. Mentored peers in Git workflows and version control best practices.',
    skills: ['Python', 'Git', 'Networking', 'Linux'],
    icon: 'Monitor',
  },
];

const TYPE_COLORS = {
  Internship: { bg: 'bg-violet-100 dark:bg-violet-900/30', text: 'text-violet-700 dark:text-violet-300', dot: '#B494FC' },
  Freelance: { bg: 'bg-sky-100 dark:bg-sky-900/30', text: 'text-sky-700 dark:text-sky-300', dot: '#7DC4FA' },
  Training: { bg: 'bg-pink-100 dark:bg-pink-900/30', text: 'text-pink-700 dark:text-pink-300', dot: '#F9A8D4' },
  'Part-time': { bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-300', dot: '#5EEAD4' },
};

function TimelineItem({ item, index, isLeft }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });
  const [expanded, setExpanded] = useState(false);

  const IconComp = Icons[item?.icon] || Icons['Briefcase'];
  const typeStyle = TYPE_COLORS[item?.type] || TYPE_COLORS['Internship'];

  const cardVariants = {
    hidden: { opacity: 0, x: isLeft ? -48 : 48, y: 16 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.6, delay: index * 0.12, ease: 'easeOut' },
    },
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.4, delay: index * 0.12 + 0.2, ease: 'easeOut' },
    },
  };

  return (
    <div ref={ref} className="relative flex items-start w-full mb-12 last:mb-0">
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 flex-col items-center" style={{top: 0, zIndex: 10}}>
        <motion.div
          variants={dotVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative flex items-center justify-center w-12 h-12 rounded-full"
          style={{
            background: `radial-gradient(circle at 40% 35%, rgba(255,255,255,0.55), rgba(180,148,252,0.18))`,
            boxShadow: `0 0 0 3px ${typeStyle.dot}55, 0 0 22px 6px ${typeStyle.dot}44, inset 0 1px 2px rgba(255,255,255,0.5)`,
            border: `2px solid ${typeStyle.dot}99`,
            backdropFilter: 'blur(8px)',
          }}
        >
          <IconComp size={20} strokeWidth={1.8} style={{ color: typeStyle.dot }} />
        </motion.div>
      </div>

      <div className={`w-full md:w-[calc(50%-3rem)] ${
        isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
      }`}>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
          className="relative group cursor-pointer rounded-3xl p-7 overflow-hidden"
          onClick={() => setExpanded((v) => !v)}
          style={{
            background: 'rgba(255,255,255,0.52)',
            backdropFilter: 'blur(18px) saturate(160%)',
            WebkitBackdropFilter: 'blur(18px) saturate(160%)',
            border: '1.5px solid rgba(255,255,255,0.62)',
            boxShadow: '0 4px 32px rgba(180,148,252,0.10), 0 1.5px 8px rgba(125,138,204,0.10), inset 0 1px 2px rgba(255,255,255,0.75)',
          }}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
            style={{
              background: `linear-gradient(135deg, ${typeStyle.dot}18 0%, rgba(125,138,204,0.08) 100%)`,
              boxShadow: `inset 0 0 0 1.5px ${typeStyle.dot}55`,
            }}
          />

          <div className="relative z-10">
            <div className="flex items-start justify-between gap-3 mb-1">
              <div className="flex items-center gap-2 md:hidden">
                <div
                  className="flex items-center justify-center w-9 h-9 rounded-full flex-shrink-0"
                  style={{
                    background: `${typeStyle.dot}22`,
                    border: `1.5px solid ${typeStyle.dot}77`,
                    boxShadow: `0 0 14px 3px ${typeStyle.dot}33`,
                  }}
                >
                  <IconComp size={16} strokeWidth={1.8} style={{ color: typeStyle.dot }} />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-bold text-slate-800 leading-snug font-inter tracking-tight">
                  {item?.role}
                </h3>
                <p className="text-sm font-semibold mt-0.5" style={{ color: typeStyle.dot }}>
                  {item?.organization}
                </p>
              </div>
              <motion.div
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex-shrink-0 mt-0.5"
              >
                {(() => {
                  const ChevronIcon = Icons['ChevronDown'] || Icons['HelpCircle'];
                  return <ChevronIcon size={16} strokeWidth={2} className="text-slate-400" />;
                })()}
              </motion.div>
            </div>

            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <div className="flex items-center gap-1 text-slate-500">
                {(() => {
                  const CalIcon = Icons['Calendar'] || Icons['HelpCircle'];
                  return <CalIcon size={13} strokeWidth={2} />;
                })()}
                <span className="text-xs font-medium">{item?.period}</span>
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${typeStyle.bg} ${typeStyle.text}`}
              >
                {item?.type}
              </span>
            </div>

            <motion.div
              initial={false}
              animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <p className="text-sm text-slate-600 leading-relaxed mt-4 font-inter">
                {item?.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {item?.skills?.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3 py-1 rounded-full"
                    style={{
                      background: 'rgba(180,148,252,0.12)',
                      border: '1px solid rgba(180,148,252,0.35)',
                      color: '#7D5FBF',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {!expanded && (
              <p className="text-xs text-slate-400 mt-3 font-inter">
                Click to expand
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ExperienceSection({ experiences }) {
  const data = (experiences && experiences.length > 0) ? experiences : DEFAULT_EXPERIENCES;

  const sectionRef = useRef(null);
  const headerInView = useInView(sectionRef, { once: true, margin: '-60px 0px' });

  const headerVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  };

  const lineVariants = {
    hidden: { scaleY: 0, originY: 0 },
    visible: { scaleY: 1, transition: { duration: 1.2, ease: 'easeOut', delay: 0.3 } },
  };

  return (
    <section
      id="experience"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{
        background:
          'linear-gradient(160deg, #f8f4ff 0%, #eef2ff 35%, #fdf2fb 65%, #f0f9ff 100%)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 22%, rgba(180,148,252,0.13) 0%, transparent 52%), radial-gradient(circle at 82% 78%, rgba(125,138,204,0.10) 0%, transparent 48%), radial-gradient(circle at 55% 50%, rgba(249,168,212,0.07) 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          ref={sectionRef}
          variants={headerVariants}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          className="text-center mb-16 md:mb-20"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5 text-xs font-semibold tracking-widest uppercase"
            style={{
              background: 'rgba(180,148,252,0.13)',
              border: '1px solid rgba(180,148,252,0.35)',
              color: '#7D5FBF',
              backdropFilter: 'blur(10px)',
            }}
          >
            {(() => {
              const BriefIcon = Icons['Briefcase'] || Icons['HelpCircle'];
              return <BriefIcon size={13} strokeWidth={2.2} />;
            })()}
            <span>Experience</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight font-inter leading-tight"
          >
            My{' '}
            <span
              style={{
                background: 'linear-gradient(95deg, #B494FC 0%, #7D8ACC 60%, #F9A8D4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Journey
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-500 font-inter max-w-xl mx-auto leading-relaxed">
            A timeline of roles, projects, and milestones that shaped my technical foundation.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            variants={lineVariants}
            initial="hidden"
            animate={headerInView ? 'visible' : 'hidden'}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-px"
            style={{
              background:
                'linear-gradient(to bottom, transparent 0%, rgba(180,148,252,0.5) 8%, rgba(180,148,252,0.7) 30%, rgba(125,138,204,0.6) 70%, rgba(180,148,252,0.4) 92%, transparent 100%)',
              boxShadow: '0 0 16px 3px rgba(180,148,252,0.22)',
              transformOrigin: 'top',
            }}
          />

          {data?.map((item, index) => (
            <TimelineItem
              key={item?.id ?? index}
              item={item}
              index={index}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="flex justify-center mt-10"
        >
          <div
            className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-slate-500"
            style={{
              background: 'rgba(255,255,255,0.55)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(180,148,252,0.25)',
              boxShadow: '0 2px 16px rgba(180,148,252,0.08)',
            }}
          >
            {(() => {
              const StarIcon = Icons['Star'] || Icons['HelpCircle'];
              return <StarIcon size={14} strokeWidth={2} style={{ color: '#B494FC' }} />;
            })()}
            <span>{data?.length} milestones and counting</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ExperienceSection;
