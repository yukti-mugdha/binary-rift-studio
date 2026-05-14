import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import abstractBg from '../assets/abstract_tech_gradient_purple_blue_background.jpg';
import codingImg from '../assets/coding_laptop_programmer_aesthetic.jpg';
import workspaceImg from '../assets/software_developer_workspace_dark_setup.jpg';
import modernImg from '../assets/modern_portfolio_hero_background.jpg';

const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: 'DevFlow Dashboard',
    description: 'A real-time developer analytics dashboard with live metrics, sprint tracking, and team collaboration tools built on modern cloud infrastructure.',
    image: codingImg,
    tags: ['React', 'Node.js', 'Firebase', 'JavaScript'],
    demo: '#',
    github: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'AlgoViz Engine',
    description: 'Interactive algorithm visualizer supporting sorting, graph traversal, and pathfinding algorithms with step-by-step animated breakdowns.',
    image: abstractBg,
    tags: ['Python', 'JavaScript', 'HTML', 'CSS'],
    demo: '#',
    github: '#',
    featured: false,
  },
  {
    id: 3,
    title: 'NexStore API',
    description: 'Scalable e-commerce REST API with JWT auth, product catalog, order management, and MongoDB aggregation pipelines for advanced reporting.',
    image: workspaceImg,
    tags: ['Node.js', 'MongoDB', 'JavaScript', 'Git'],
    demo: '#',
    github: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'SysCore Utility Suite',
    description: 'Cross-platform command-line toolkit written in C++ for system diagnostics, file operations, and process management on Linux/macOS.',
    image: modernImg,
    tags: ['C++', 'Git'],
    demo: '#',
    github: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'JavaFX Campus Portal',
    description: 'Desktop student portal application with course enrollment, grade tracking, and timetable management built with JavaFX and local SQLite persistence.',
    image: abstractBg,
    tags: ['Java', 'Git'],
    demo: '#',
    github: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'AuraUI Component Kit',
    description: 'Open-source glassmorphic React component library with 30+ accessible, animated components themed around soft-futurism and Arc Browser aesthetics.',
    image: codingImg,
    tags: ['React', 'JavaScript', 'CSS', 'HTML'],
    demo: '#',
    github: '#',
    featured: true,
  },
];

const DEFAULT_FILTERS = ['All', 'React', 'Node.js', 'Python', 'Java', 'C++', 'JavaScript', 'Firebase', 'MongoDB', 'HTML', 'CSS', 'Git'];

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -16, scale: 0.96 },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

function TagChip({ label }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100/60 text-violet-700 border border-violet-200/60 dark:bg-violet-900/30 dark:text-violet-300 dark:border-violet-700/40 backdrop-blur-sm">
      {label}
    </span>
  );
}

function ProjectCard({ project, index }) {
  const ExternalLinkIcon = Icons['ExternalLink'] || Icons['HelpCircle'];
  const GithubIcon = Icons['Github'] || Icons['HelpCircle'];
  const StarIcon = Icons['Star'] || Icons['HelpCircle'];

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.06 }}
      whileHover={{ y: -6, scale: 1.018 }}
      layout
      className="group relative flex flex-col rounded-3xl overflow-hidden border border-white/30 bg-white/20 dark:bg-white/5 dark:border-white/10 backdrop-blur-2xl shadow-lg shadow-violet-200/20 dark:shadow-violet-900/20 hover:shadow-2xl hover:shadow-violet-300/30 dark:hover:shadow-violet-800/30 transition-shadow duration-300"
    >
      {project?.featured && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-violet-500 to-pink-400 text-white text-xs font-semibold shadow-md">
          <StarIcon size={11} />
          <span>Featured</span>
        </div>
      )}

      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={project?.image}
          alt={project?.title}
          onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x300/e2e8f0/64748b?text=Project'; }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-violet-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="flex flex-col flex-1 p-6 gap-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white tracking-tight leading-snug font-inter">
            {project?.title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
            {project?.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project?.tags?.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </div>

        <div className="flex gap-3 mt-auto pt-2">
          <motion.a
            href={project?.demo}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl text-sm font-semibold bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-300/30 hover:shadow-lg hover:shadow-violet-400/40 transition-all duration-200"
          >
            <ExternalLinkIcon size={14} />
            Demo
          </motion.a>
          <motion.a
            href={project?.github}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl text-sm font-semibold bg-white/40 dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-white/50 dark:border-white/20 backdrop-blur-sm hover:bg-white/60 dark:hover:bg-white/20 hover:shadow-md transition-all duration-200"
          >
            <GithubIcon size={14} />
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectsSection({ projects, filters }) {
  const resolvedProjects = projects?.length ? projects : DEFAULT_PROJECTS;
  const resolvedFilters = filters?.length ? filters : DEFAULT_FILTERS;

  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);

  const filteredProjects = activeFilter === 'All'
    ? resolvedProjects
    : resolvedProjects?.filter((p) => p?.tags?.includes(activeFilter));

  const FilterIcon = Icons['SlidersHorizontal'] || Icons['HelpCircle'];
  const CodeIcon = Icons['Code2'] || Icons['HelpCircle'];
  const LayersIcon = Icons['Layers'] || Icons['HelpCircle'];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 px-4 md:px-8 lg:px-12 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-violet-50/60 to-indigo-50/80 dark:from-slate-950 dark:via-violet-950/40 dark:to-slate-900"
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-violet-200/20 dark:bg-violet-700/10 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-pink-200/20 dark:bg-pink-800/10 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center text-center mb-14 space-y-4"
        >
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100/60 dark:bg-violet-900/30 border border-violet-200/60 dark:border-violet-700/40 backdrop-blur-sm">
            <LayersIcon size={14} className="text-violet-500" />
            <span className="text-xs font-semibold text-violet-600 dark:text-violet-300 uppercase tracking-widest">Portfolio</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight font-inter">
            <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-pink-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <p className="max-w-xl text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            A curated collection of software I&apos;ve designed and built — from data-driven apps to interactive developer tools.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
          role="group"
          aria-label="Filter projects by technology"
        >
          <div className="flex items-center gap-1.5 mr-1 text-slate-400 dark:text-slate-500">
            <FilterIcon size={15} />
            <span className="text-xs font-medium">Filter</span>
          </div>
          {resolvedFilters?.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                aria-pressed={isActive}
                className={[
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border backdrop-blur-sm',
                  isActive
                    ? 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white border-transparent shadow-md shadow-violet-300/40 dark:shadow-violet-700/40'
                    : 'bg-white/40 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-white/50 dark:border-white/10 hover:bg-white/60 dark:hover:bg-white/10 hover:border-violet-300/60 dark:hover:border-violet-600/40',
                ].join(' ')}
              >
                {filter}
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-6 flex items-center gap-2"
        >
          <CodeIcon size={15} className="text-violet-400" />
          <span className="text-sm text-slate-400 dark:text-slate-500">
            Showing{' '}
            <span className="font-semibold text-violet-500">{filteredProjects?.length ?? 0}</span>
            {' '}project{filteredProjects?.length !== 1 ? 's' : ''}
            {activeFilter !== 'All' && (
              <span> tagged with <span className="font-semibold text-indigo-500">{activeFilter}</span></span>
            )}
          </span>
        </motion.div>

        <AnimatePresence mode="wait">
          {filteredProjects?.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center py-24 gap-4 rounded-3xl border border-white/30 dark:border-white/10 bg-white/20 dark:bg-white/5 backdrop-blur-xl"
            >
              <div className="w-16 h-16 rounded-full bg-violet-100/60 dark:bg-violet-900/30 flex items-center justify-center">
                <CodeIcon size={28} className="text-violet-400" />
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-base font-medium">No projects found for this filter.</p>
              <button
                onClick={() => setActiveFilter('All')}
                className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md hover:shadow-lg transition-all duration-200"
              >
                Show All
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects?.map((project, index) => (
                <ProjectCard key={project?.id} project={project} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default ProjectsSection;
