import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';

const ZONE_COLORS: Record<string, string> = {
  'cosmic-bus-stop': '#00FFFF', 'neon-desert': '#FF00FF', 'dream-mall': '#FF00FF',
  'space-tv': '#39FF14', 'ritual-arcade': '#39FF14', 'solarpunk-garden': '#39FF14',
  'motel-corridor': '#FF6600', 'memory-swamp': '#0080FF',
  'digital-temple': '#FFFF00', 'cosmic-diner': '#FF6600',
};

export const NavigationPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentZone, gotoZone, visitedZones, activeDialogue, narratorMessage } = useGameStore();
  const zone = ZONES[currentZone];

  if (!zone || !zone.exits.length) return null;

  // Don't show travel while dialogue or narrator is active
  const canOpen = !activeDialogue && !narratorMessage;

  const handleNav = (exitId: string) => {
    playBloop();
    gotoZone(exitId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Compact TRAVEL button — bottom-left, small, never covers NPCs */}
      <button
        onClick={() => canOpen && setIsOpen(true)}
        className="fixed bottom-4 left-4 z-20 bg-black/90 border font-display text-[10px] sm:text-xs uppercase tracking-widest transition-all active:scale-95"
        style={{
          borderColor: canOpen ? '#39FF14' : '#ffffff22',
          color: canOpen ? '#39FF14' : '#ffffff33',
          boxShadow: canOpen ? '0 0 8px #39FF1433' : 'none',
          padding: 'clamp(6px, 2vw, 10px) clamp(10px, 3vw, 16px)',
          paddingBottom: 'calc(clamp(6px, 2vw, 10px) + env(safe-area-inset-bottom))',
        }}
      >
        TRAVEL →
      </button>

      {/* Slide-up travel drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t-2 border-[#39FF14]"
              style={{
                boxShadow: '0 -8px 40px #39FF1433',
                paddingBottom: 'env(safe-area-inset-bottom)',
                maxHeight: '70vh',
              }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#39FF14]/20">
                <div>
                  <span className="font-display text-[#39FF14] text-sm tracking-widest">◈ TRAVEL</span>
                  <span className="font-display text-white/30 text-[10px] ml-3">from {zone.name}</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-white/30 hover:text-white font-display text-sm px-2">✕</button>
              </div>

              {/* Exit list */}
              <div className="overflow-y-auto">
                {zone.exits.map((exitId, idx) => {
                  const exitZone = ZONES[exitId];
                  if (!exitZone) return null;
                  const visited = visitedZones.includes(exitId);
                  const color = ZONE_COLORS[exitId] || '#ffffff';

                  return (
                    <motion.button
                      key={exitId}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleNav(exitId)}
                      className="w-full flex items-center gap-3 px-4 py-4 border-b border-white/5 text-left transition-all active:bg-white/5"
                      style={{ minHeight: 56 }}
                    >
                      {/* Visited dot */}
                      <div className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor: visited ? color : 'transparent',
                          border: `1.5px solid ${visited ? color : '#ffffff33'}`,
                          boxShadow: visited ? `0 0 6px ${color}` : 'none',
                        }} />

                      {/* Zone info */}
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-sm truncate" style={{ color }}>
                          {exitZone.name}
                        </div>
                        <div className="text-[10px] text-white/30 font-sans truncate mt-0.5">
                          {visited ? exitZone.description.slice(0, 60) + '…' : '[ UNEXPLORED ]'}
                        </div>
                      </div>

                      <span className="font-display text-lg flex-shrink-0" style={{ color }}>→</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
