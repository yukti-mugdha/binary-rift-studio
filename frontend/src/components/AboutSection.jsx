import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultBio = `I'm a passionate IT and software development student with a drive to build elegant, performant digital experiences. I thrive at the intersection of design and engineering—crafting solutions that are both technically sound and visually compelling. Currently pursuing my degree while building real-world projects that push my skills forward.`;

const defaultEducation = [
  {
    id: 'edu-1',
    degree: 'B.Sc. Information Technology',
    institution: 'University of Technology',
    period: '2022 – Present',
    gpa: '3.8 / 4.0',
    icon: 'GraduationCap',
  },
  {
    id: 'edu-2',
    degree: 'High School Diploma – STEM Track',
    institution: 'National Science Academy',
    period: '2018 – 2022',
    gpa: 'Graduated with Honors',
    icon: 'BookOpen',
  },
];

const defaultTimeline = [
  {
    id: 'tl-1',
    year: '2022',
    title: 'Started University',
    description: 'Enrolled in the B.Sc. IT program, diving deep into algorithms, data structures, and web foundations.',
    icon: 'Rocket',
    accent: 'from-violet-400 to-purple-500',
  },
  {
    id: 'tl-2',
    year: '2023',
    title: 'First Real-World Projects',
    description: 'Built full-stack applications using React and Node.js, deployed on Firebase and MongoDB Atlas.',
    icon: 'Code2',
    accent: 'from-sky-400 to-blue-500',
  },
  {
    id: 'tl-3',
    year: '2024',
    title: 'Open Source & Certifications',
    description: 'Contributed to open-source repos and earned industry certifications in cloud and web technologies.',
    icon: 'Award',
    accent: 'from-pink-400 to-rose-500',
  },
  {
    id: 'tl-4',
    year: '2025',
    title: 'Seeking Internship & Impact',
    description: 'Actively pursuing internship opportunities to apply skills, collaborate with talented teams, and create meaningful software.',
    icon: 'Target',
    accent: 'from-emerald-400 to-teal-500',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

const fadeLeftVariants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const fadeRightVariants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

function EducationCard({ item, index }) {
  const EduIcon = Icons[item?.icon] || Icons['GraduationCap'];
  return (
    <motion.div
      variants={fadeUpVariants}
      whileHover={{ scale: 1.02, translateY: -2 }}
      className="group relative rounded-2xl p-5 bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 backdrop-blur-md shadow-sm hover:shadow-lg hover:border-violet-300/40 transition-all duration-300"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-50/20 to-sky-50/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400/30 to-purple-400/20 border border-violet-300/30 flex items-center justify-center">
          <EduIcon size={18} className="text-violet-500 dark:text-violet-300" strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">{item?.degree}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{item?.institution}</p>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-violet-500 dark:text-violet-300 font-medium bg-violet-50/60 dark:bg-violet-900/20 px-2 py-0.5 rounded-full border border-violet-200/40">{item?.period}</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">{item?.gpa}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function InterestChip({ label, iconName }) {
  const ChipIcon = Icons[iconName] || Icons['Star'];
  return (
    <motion.span
      variants={fadeUpVariants}
      whileHover={{ scale: 1.05 }}
      className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-100/80 to-sky-100/60 dark:from-violet-900/30 dark:to-sky-900/20 text-violet-700 dark:text-violet-300 border border-violet-200/50 dark:border-violet-700/30 cursor-default select-none"
    >
      <ChipIcon size={12} strokeWidth={2} />
      {label}
    </motion.span>
  );
}

function TimelineItem({ item, index, isLast }) {
  const TlIcon = Icons[item?.icon] || Icons['Circle'];
  return (
    <motion.div
      variants={fadeUpVariants}
      className="relative flex gap-5"
    >
      <div className="flex flex-col items-center">
        <motion.div
          whileHover={{ scale: 1.15 }}
          className={`relative z-20 shrink-0 w-10 h-10 rounded-full bg-gradient-to-br ${item?.accent || 'from-violet-400 to-purple-500'} shadow-md shadow-violet-200/40 dark:shadow-violet-900/30 flex items-center justify-center border-2 border-white/60 dark:border-slate-900/60 backdrop-blur-sm`}
        >
          <TlIcon size={16} className="text-white" strokeWidth={2} />
        </motion.div>
        {!isLast && (
          <div className="w-px flex-1 mt-1 bg-gradient-to-b from-violet-300/50 via-sky-200/30 to-transparent dark:from-violet-700/40 dark:via-sky-800/20 min-h-8" />
        )}
      </div>
      <div className="flex-1 pb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold text-violet-500 dark:text-violet-400 tracking-wide uppercase">{item?.year}</span>
        </div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug mb-1">{item?.title}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item?.description}</p>
      </div>
    </motion.div>
  );
}

const interests = [
  { label: 'Full-Stack Dev', iconName: 'Layers' },
  { label: 'AI & ML', iconName: 'Brain' },
  { label: 'Open Source', iconName: 'Github' },
  { label: 'UI/UX Design', iconName: 'Palette' },
  { label: 'Cloud Infra', iconName: 'Cloud' },
  { label: 'Algorithms', iconName: 'Cpu' },
];

function AboutSection({ bio, education, timeline }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const resolvedBio = bio || defaultBio;
  const resolvedEducation = education?.length ? education : defaultEducation;
  const resolvedTimeline = timeline?.length ? timeline : defaultTimeline;

  const UserIcon = Icons['User'] || Icons['HelpCircle'];
  const MapPinIcon = Icons['MapPin'] || Icons['HelpCircle'];
  const CalendarIcon = Icons['Calendar'] || Icons['HelpCircle'];
  const SparklesIcon = Icons['Sparkles'] || Icons['HelpCircle'];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-violet-50/40 to-sky-50/60 dark:from-slate-950 dark:via-violet-950/30 dark:to-slate-900" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-violet-200/30 dark:bg-violet-900/20 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-sky-200/40 dark:bg-sky-900/20 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-pink-100/20 dark:bg-pink-900/10 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          <motion.div variants={fadeUpVariants} className="mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100/70 dark:bg-violet-900/30 border border-violet-200/60 dark:border-violet-700/40 text-xs font-semibold text-violet-600 dark:text-violet-300 tracking-widest uppercase mb-5">
              <UserIcon size={12} strokeWidth={2.5} />
              About Me
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white">
              Crafting the Future,{' '}
              <span className="bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400 bg-clip-text text-transparent">
                One Line at a Time
              </span>
            </h2>
          </motion.div>

          <div className="relative rounded-3xl p-8 md:p-12 bg-white/30 dark:bg-white/[0.04] backdrop-blur-2xl border border-white/50 dark:border-white/10 shadow-xl shadow-violet-100/30 dark:shadow-violet-950/40">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/40 via-violet-50/10 to-sky-50/20 dark:from-white/[0.03] dark:via-violet-900/10 dark:to-sky-900/10 pointer-events-none" />
            <div className="absolute inset-px rounded-3xl border border-white/60 dark:border-white/5 pointer-events-none" />

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
              <motion.div variants={fadeLeftVariants} className="flex flex-col gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <SparklesIcon size={15} className="text-violet-400" strokeWidth={2} />
                    <span className="text-xs font-semibold tracking-widest uppercase text-violet-500 dark:text-violet-400">Bio</span>
                  </div>
                  <p className="text-base md:text-[0.95rem] leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
                    {resolvedBio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mr-2">
                    <MapPinIcon size={12} strokeWidth={2} />
                    <span>Available Worldwide (Remote)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <CalendarIcon size={12} strokeWidth={2} />
                    <span>Open to Opportunities in 2025</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 mb-4">Education</p>
                  <motion.div
                    variants={containerVariants}
                    className="flex flex-col gap-3"
                  >
                    {resolvedEducation?.map((item, index) => (
                      <EducationCard key={item?.id || index} item={item} index={index} />
                    ))}
                  </motion.div>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-500 mb-4">Interests & Focus Areas</p>
                  <motion.div variants={containerVariants} className="flex flex-wrap gap-2">
                    {interests?.map((interest, i) => (
                      <InterestChip key={i} label={interest?.label} iconName={interest?.iconName} />
                    ))}
                  </motion.div>
                </div>
              </motion.div>

              <motion.div variants={fadeRightVariants} className="flex flex-col gap-2">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1 h-4 rounded-full bg-gradient-to-b from-violet-400 to-sky-400" />
                  <span className="text-xs font-semibold tracking-widest uppercase text-violet-500 dark:text-violet-400">Journey & Goals</span>
                </div>

                <motion.div
                  variants={containerVariants}
                  className="relative pl-2"
                >
                  {resolvedTimeline?.map((item, index) => (
                    <TimelineItem
                      key={item?.id || index}
                      item={item}
                      index={index}
                      isLast={index === resolvedTimeline.length - 1}
                    />
                  ))}
                </motion.div>

                <motion.div
                  variants={fadeUpVariants}
                  className="mt-2 rounded-2xl p-5 bg-gradient-to-br from-violet-50/60 to-sky-50/40 dark:from-violet-900/20 dark:to-sky-900/10 border border-violet-100/60 dark:border-violet-800/30"
                >
                  <p className="text-xs font-semibold text-violet-600 dark:text-violet-300 mb-1 tracking-wide">Looking Ahead</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    My goal is to join a team that values clean code, bold ideas, and meaningful impact. I aim to specialize in full-stack development with a focus on performance and delightful UX.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
