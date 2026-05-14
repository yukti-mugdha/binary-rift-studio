import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    text: "An incredibly talented developer who consistently delivers clean, efficient code. Their attention to detail and problem-solving skills are truly exceptional. Working with them on our web platform was a seamless experience.",
    name: "Sarah Mitchell",
    role: "Senior Software Engineer @ Google",
    photo: "https://placehold.co/150x150/e2e8f0/64748b?text=SM"
  },
  {
    id: 2,
    text: "One of the most dedicated students I've mentored. Their grasp of full-stack concepts — from React to Node.js and Firebase — is well beyond their experience level. A future tech leader in the making.",
    name: "Prof. James Okafor",
    role: "Computer Science Professor @ MIT",
    photo: "https://placehold.co/150x150/dbeafe/3b82f6?text=JO"
  },
  {
    id: 3,
    text: "We collaborated on a Python-based data pipeline project and the results were outstanding. Their ability to write clean, documented, production-ready code under pressure is something I rarely see in junior developers.",
    name: "Priya Nair",
    role: "Data Engineer @ Stripe",
    photo: "https://placehold.co/150x150/fce7f3/ec4899?text=PN"
  },
  {
    id: 4,
    text: "From C++ algorithms to JavaScript frontends, this developer has a rare breadth of knowledge. Their Git workflow is impeccable and they always write tests. Highly recommend for any serious engineering role.",
    name: "Carlos Mendez",
    role: "Lead Developer @ Shopify",
    photo: "https://placehold.co/150x150/d1fae5/10b981?text=CM"
  },
  {
    id: 5,
    text: "They built our MongoDB + Node.js backend from scratch in record time. The architecture was so well-thought-out that onboarding new engineers took half the usual time. Exceptional communicator and team player.",
    name: "Aisha Tanaka",
    role: "CTO @ Luminary Labs",
    photo: "https://placehold.co/150x150/ede9fe/7c3aed?text=AT"
  }
];

const ChevronLeft = Icons['ChevronLeft'] || Icons['HelpCircle'];
const ChevronRight = Icons['ChevronRight'] || Icons['HelpCircle'];
const Quote = Icons['Quote'] || Icons['HelpCircle'];

export default function TestimonialsSection({ testimonials }) {
  const data = (testimonials && testimonials.length > 0) ? testimonials : DEFAULT_TESTIMONIALS;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(null);
  const autoPlayRef = useRef(null);
  const total = data.length;

  const goTo = useCallback((index, dir) => {
    setDirection(dir);
    setCurrent((index + total) % total);
  }, [total]);

  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1, -1), [current, goTo]);

  const resetAutoPlay = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      setDirection(1);
      setCurrent(c => (c + 1) % total);
    }, 4500);
  }, [total]);

  useEffect(() => {
    resetAutoPlay();
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current); };
  }, [resetAutoPlay]);

  const handlePrev = () => { prev(); resetAutoPlay(); };
  const handleNext = () => { next(); resetAutoPlay(); };
  const handleDotClick = (i) => { goTo(i, i > current ? 1 : -1); resetAutoPlay(); };

  const handleDragStart = (e) => {
    setIsDragging(false);
    dragStartX.current = e.type === 'touchstart' ? e.touches?.[0]?.clientX : e.clientX;
  };

  const handleDragEnd = (e) => {
    if (dragStartX.current === null) return;
    const endX = e.type === 'touchend' ? e.changedTouches?.[0]?.clientX : e.clientX;
    const diff = dragStartX.current - (endX ?? 0);
    if (Math.abs(diff) > 50) {
      diff > 0 ? handleNext() : handlePrev();
    }
    dragStartX.current = null;
    setIsDragging(false);
  };

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, scale: 0.88, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, scale: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, scale: 0.88, x: dir > 0 ? -80 : 80 })
  };

  const item = data[current];

  return (
    <section
      id="testimonials"
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-50 via-blue-50 to-pink-50 dark:from-slate-950 dark:via-violet-950 dark:to-slate-900" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-violet-200/40 dark:bg-violet-800/20 blur-3xl -z-10" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-blue-200/40 dark:bg-blue-800/20 blur-3xl -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-pink-100/30 dark:bg-pink-900/10 blur-3xl -z-10" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <motion.div
          className="flex flex-col items-center text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100/80 dark:bg-violet-900/40 border border-violet-200/60 dark:border-violet-700/40 text-violet-600 dark:text-violet-300 text-xs font-semibold tracking-widest uppercase mb-5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-800 dark:text-slate-100 font-inter leading-tight">
            What People
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"> Say</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-xl font-inter">
            Kind words from mentors, collaborators, and teammates who've worked alongside me.
          </p>
        </motion.div>

        <motion.div
          className="relative flex flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        >
          <div
            className="relative w-full max-w-2xl md:max-w-3xl min-h-[340px] md:min-h-[300px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleDragStart}
            onMouseUp={handleDragEnd}
            onMouseLeave={(e) => { if (dragStartX.current !== null) handleDragEnd(e); }}
            onTouchStart={handleDragStart}
            onTouchEnd={handleDragEnd}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={item?.id ?? current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
                drag={false}
              >
                <div className="w-full rounded-3xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-2xl shadow-xl shadow-violet-200/30 dark:shadow-violet-900/20 p-8 md:p-12 flex flex-col items-center text-center gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-400 via-purple-400 to-pink-400 blur-sm opacity-60 scale-110" />
                    <img
                      src={item?.photo}
                      alt={item?.name ?? 'Testimonial author'}
                      className="relative w-16 h-16 md:w-20 md:h-20 rounded-full object-cover ring-2 ring-white/80 dark:ring-white/20 ring-offset-2 ring-offset-transparent"
                      onError={(e) => { e.currentTarget.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=?'; }}
                    />
                  </div>

                  <div className="relative">
                    <Quote className="absolute -top-2 -left-3 w-7 h-7 text-violet-300/60 dark:text-violet-500/40 rotate-180 flex-shrink-0" />
                    <p className="italic text-base md:text-lg text-slate-600 dark:text-slate-300 font-inter leading-relaxed px-4 md:px-6">
                      &ldquo;{item?.text}&rdquo;
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span className="text-base md:text-lg font-bold text-slate-800 dark:text-slate-100 font-inter tracking-tight">
                      {item?.name}
                    </span>
                    <span className="text-xs md:text-sm text-violet-500 dark:text-violet-400 font-medium font-inter">
                      {item?.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-5 mt-6 md:mt-8 z-10">
            <motion.button
              onClick={handlePrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              aria-label="Previous testimonial"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-white/60 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl shadow-md shadow-violet-100/40 dark:shadow-violet-900/20 text-slate-600 dark:text-slate-300 hover:bg-violet-100/60 dark:hover:bg-violet-900/30 hover:text-violet-600 dark:hover:text-violet-400 transition-colors duration-200"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>

            <div className="flex items-center gap-2">
              {data.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleDotClick(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={[
                    'transition-all duration-300 rounded-full',
                    i === current
                      ? 'w-6 h-2 bg-gradient-to-r from-violet-500 to-purple-500 shadow-sm shadow-violet-400/50'
                      : 'w-2 h-2 bg-slate-300 dark:bg-slate-600 hover:bg-violet-300 dark:hover:bg-violet-600'
                  ].join(' ')}
                />
              ))}
            </div>

            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              aria-label="Next testimonial"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-white/60 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl shadow-md shadow-violet-100/40 dark:shadow-violet-900/20 text-slate-600 dark:text-slate-300 hover:bg-violet-100/60 dark:hover:bg-violet-900/30 hover:text-violet-600 dark:hover:text-violet-400 transition-colors duration-200"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-inter">
            <span className="tabular-nums font-semibold text-slate-600 dark:text-slate-300">{current + 1}</span>
            <span>/</span>
            <span>{total}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
