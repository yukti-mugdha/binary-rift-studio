import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const SunIcon = Icons['Sun'] || Icons['HelpCircle'];
const MoonIcon = Icons['Moon'] || Icons['HelpCircle'];

function DarkLightToggle({ onToggle, theme }) {
  const [isHovered, setIsHovered] = useState(false);
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={() => onToggle?.()}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      initial={false}
      animate={{
        backgroundColor: isDark
          ? 'rgba(125, 138, 204, 0.15)'
          : 'rgba(231, 209, 255, 0.25)',
        borderColor: isDark
          ? 'rgba(180, 148, 252, 0.35)'
          : 'rgba(180, 148, 252, 0.45)',
        boxShadow: isHovered
          ? isDark
            ? '0 0 18px 4px rgba(180,148,252,0.28), inset 0 1px 0 rgba(255,255,255,0.08)'
            : '0 0 18px 4px rgba(180,148,252,0.22), inset 0 1px 0 rgba(255,255,255,0.55)'
          : isDark
          ? '0 2px 12px rgba(125,138,204,0.18), inset 0 1px 0 rgba(255,255,255,0.06)'
          : '0 2px 12px rgba(180,148,252,0.14), inset 0 1px 0 rgba(255,255,255,0.45)',
      }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      whileTap={{ scale: 0.92 }}
      className="relative flex items-center justify-center w-11 h-11 rounded-full border backdrop-blur-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent overflow-hidden"
    >
      <motion.div
        animate={{
          scale: isHovered ? 1.08 : 1,
        }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="relative w-5 h-5"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 30, scale: 0.7 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <MoonIcon
                size={18}
                className="text-violet-300 drop-shadow"
                strokeWidth={1.8}
              />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: 30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -30, scale: 0.7 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <SunIcon
                size={18}
                className="text-violet-500 drop-shadow"
                strokeWidth={1.8}
              />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isHovered && (
          <motion.span
            key="glow"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.5 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{}}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default DarkLightToggle;
