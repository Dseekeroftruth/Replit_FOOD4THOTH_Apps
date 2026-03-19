import React, { useEffect, useState, useRef } from 'react';
import { useGameStore } from '../../game/gameState';
import { motion, AnimatePresence } from 'framer-motion';
import { playTick } from '../../audio/audioEngine';

export const NarratorBox = () => {
  const { narratorMessage, hideNarrator } = useGameStore();
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!narratorMessage) {
      setDisplayed('');
      setDone(false);
      return;
    }

    // Typewriter effect
    setDisplayed('');
    setDone(false);
    let i = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    intervalRef.current = setInterval(() => {
      i++;
      setDisplayed(narratorMessage.slice(0, i));
      // Play a tick sound every 3 characters (not on spaces)
      if (narratorMessage[i - 1] && narratorMessage[i - 1] !== ' ' && i % 3 === 0) {
        playTick();
      }
      if (i >= narratorMessage.length) {
        clearInterval(intervalRef.current!);
        setDone(true);
        // Auto-dismiss after reading time
        const readMs = Math.max(4000, narratorMessage.length * 40);
        timeoutRef.current = setTimeout(() => hideNarrator(), readMs);
      }
    }, 18);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [narratorMessage]);

  const handleClick = () => {
    if (!done) {
      // Skip to full text
      if (intervalRef.current) clearInterval(intervalRef.current);
      setDisplayed(narratorMessage || '');
      setDone(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      const readMs = Math.max(3000, (narratorMessage?.length || 0) * 30);
      timeoutRef.current = setTimeout(() => hideNarrator(), readMs);
    } else {
      hideNarrator();
    }
  };

  return (
    <AnimatePresence>
      {narratorMessage && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4"
          onClick={handleClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        >
          <div className="relative bg-black/95 border-2 border-[#00FFFF] p-5 cursor-pointer group"
            style={{ boxShadow: '0 0 20px #00FFFF44, inset 0 0 10px #00FFFF11' }}>

            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00FFFF]" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00FFFF]" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00FFFF]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00FFFF]" />

            {/* Narrator label */}
            <div className="text-xs font-display text-[#00FFFF]/50 mb-2 tracking-widest">NARRATOR</div>

            {/* Text */}
            <p className="text-[#00FFFF] text-base sm:text-lg leading-relaxed font-sans"
              style={{ textShadow: '0 0 8px #00FFFF66' }}>
              {displayed}
              {!done && <span className="animate-pulse text-[#00FFFF]/70">▌</span>}
            </p>

            {/* Dismiss hint */}
            {done && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-[#00FFFF]/40 mt-3 text-right tracking-widest"
              >
                CLICK TO DISMISS ▶
              </motion.p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
