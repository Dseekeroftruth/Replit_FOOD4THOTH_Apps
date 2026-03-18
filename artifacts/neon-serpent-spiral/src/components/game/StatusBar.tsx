import React from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

export const StatusBar = () => {
  const { currentZone, karma, chaosLevel, weirdness } = useGameStore();
  const zone = ZONES[currentZone];

  return (
    <div className="fixed top-0 left-0 w-full h-12 bg-black/80 border-b-2 border-[var(--color-neon-cyan)] z-30 flex items-center px-4 justify-between font-sans">
      <div className="text-[var(--color-neon-cyan)] font-bold tracking-widest text-shadow-neon-cyan uppercase">
        LOC: {zone?.name || 'UNKNOWN'}
      </div>
      
      <div className="flex gap-6 text-sm hidden sm:flex">
        <div className="flex items-center gap-2">
          <span className="text-white/50">KARMA:</span>
          <span className="text-[var(--color-neon-yellow)] font-bold">{karma}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/50">CHAOS:</span>
          <span className="text-[var(--color-neon-magenta)] font-bold">{chaosLevel}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/50">WEIRD:</span>
          <span className="text-[var(--color-neon-green)] font-bold">{weirdness}</span>
        </div>
      </div>
    </div>
  );
};
