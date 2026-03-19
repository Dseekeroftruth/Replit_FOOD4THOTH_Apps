import React from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { motion } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';

const ZONE_COLORS: Record<string, string> = {
  'cosmic-bus-stop': '#00FFFF', 'neon-desert': '#FF00FF', 'dream-mall': '#FF00FF',
  'space-tv': '#39FF14', 'ritual-arcade': '#39FF14', 'solarpunk-garden': '#39FF14',
  'motel-corridor': '#FF6600', 'memory-swamp': '#0080FF',
  'digital-temple': '#FFFF00', 'cosmic-diner': '#FF6600',
};

export const NavigationPanel = () => {
  const { currentZone, gotoZone, visitedZones, activeDialogue, narratorMessage } = useGameStore();
  const zone = ZONES[currentZone];

  if (!zone || !zone.exits.length) return null;

  const isBlocked = !!(activeDialogue || narratorMessage);

  const handleNav = (exitId: string) => {
    if (isBlocked) return;
    playBloop();
    gotoZone(exitId);
  };

  return (
    <div
      className="flex-shrink-0 bg-black border-t-2 border-[#39FF14]/40 select-none"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      {zone.exits.map((exitId, idx) => {
        const exitZone = ZONES[exitId];
        if (!exitZone) return null;
        const visited = visitedZones.includes(exitId);
        const color = ZONE_COLORS[exitId] || '#ffffff';
        const isLast = idx === zone.exits.length - 1;

        return (
          <motion.button
            key={exitId}
            onClick={() => handleNav(exitId)}
            disabled={isBlocked}
            className="w-full flex items-center gap-3 px-4 text-left transition-colors"
            style={{
              height: 'clamp(40px, 10vw, 52px)',
              borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.07)',
              opacity: isBlocked ? 0.4 : 1,
              cursor: isBlocked ? 'not-allowed' : 'pointer',
            }}
            whileTap={isBlocked ? {} : { scale: 0.98, x: 4 }}
          >
            {/* Visited dot — filled bullet if visited, empty if not */}
            <span
              className="font-display flex-shrink-0"
              style={{
                fontSize: 'clamp(9px, 2.5vw, 12px)',
                color: visited ? color : '#ffffff44',
                textShadow: visited ? `0 0 6px ${color}` : 'none',
              }}
            >
              {visited ? '●' : '○'}
            </span>

            {/* Zone name */}
            <span
              className="font-display uppercase tracking-widest truncate flex-1"
              style={{
                fontSize: 'clamp(9px, 2.5vw, 12px)',
                color: visited ? color : '#ffffff55',
                textShadow: visited ? `0 0 6px ${color}66` : 'none',
              }}
            >
              {exitZone.name}
            </span>

            {/* Arrow */}
            <span
              className="flex-shrink-0 font-display"
              style={{
                fontSize: 'clamp(10px, 2.5vw, 14px)',
                color: visited ? color : '#ffffff22',
              }}
            >
              →
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};
