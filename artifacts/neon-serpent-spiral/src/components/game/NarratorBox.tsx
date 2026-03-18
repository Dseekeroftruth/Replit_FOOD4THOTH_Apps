import React, { useEffect } from 'react';
import { useGameStore } from '../../game/gameState';
import { motion, AnimatePresence } from 'framer-motion';

export const NarratorBox = () => {
  const { narratorMessage, hideNarrator } = useGameStore();

  useEffect(() => {
    if (narratorMessage) {
      const t = setTimeout(() => {
        hideNarrator();
      }, 5000);
      return () => clearTimeout(t);
    }
  }, [narratorMessage, hideNarrator]);

  return (
    <AnimatePresence>
      {narratorMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 max-w-lg w-full px-6"
          onClick={hideNarrator}
        >
          <div className="bg-black/90 border-2 border-[var(--color-neon-cyan)] box-shadow-neon-cyan p-4 text-center cursor-pointer">
            <p className="text-[var(--color-neon-cyan)] text-lg leading-relaxed text-shadow-neon-cyan">
              {narratorMessage}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
