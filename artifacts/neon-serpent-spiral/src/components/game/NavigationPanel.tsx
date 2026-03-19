import React from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { motion } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';

export const NavigationPanel = () => {
  const { currentZone, gotoZone, visitedZones } = useGameStore();
  const zone = ZONES[currentZone];

  if (!zone || !zone.exits.length) return null;

  const handleNav = (exitId: string) => {
    playBloop();
    gotoZone(exitId);
  };

  return (
    <div className="fixed bottom-4 right-4 z-20 flex flex-col gap-2 items-end">
      {zone.exits.map((exitId, idx) => {
        const exitZone = ZONES[exitId];
        if (!exitZone) return null;
        const visited = visitedZones.includes(exitId);

        return (
          <motion.button
            key={exitId}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => handleNav(exitId)}
            className="px-4 py-2 bg-black border-2 font-display text-xs uppercase tracking-wider transition-all hover:scale-105 flex items-center gap-2"
            style={{ 
              borderColor: '#39FF14',
              color: '#39FF14',
              boxShadow: '0 0 8px #39FF1444'
            }}
            whileHover={{ 
              boxShadow: '0 0 15px #39FF14', 
              backgroundColor: '#39FF1411' 
            }}
          >
            {visited ? '◉' : '○'} {exitZone.name}
          </motion.button>
        );
      })}
    </div>
  );
};
