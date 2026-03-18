import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CHARACTERS } from '../../game/characters';
import { motion, AnimatePresence } from 'framer-motion';

const NPC_ICONS: Record<string, string> = {
  'zephyr': '🐦',
  'loco': '🐺',
  'glitch': '📺',
  'vyrex': '🏪',
  'moxie': '📋',
  'crunch': '🎰',
  'bloom': '🌺',
  'zax': '🔮',
  'oracle-9': '◉',
  'madame-neon': '☕',
};

export const HotspotLayer = () => {
  const state = useGameStore();
  const zone = ZONES[state.currentZone];
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);

  if (!zone) return null;

  const handleMouseMove = (e: React.MouseEvent, label: string) => {
    const rect = (e.currentTarget as HTMLElement).parentElement?.getBoundingClientRect();
    if (!rect) return;
    setTooltip({ text: label, x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Floating tooltip */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute pointer-events-none z-50 px-3 py-1 bg-black border border-[#00FFFF] text-[#00FFFF] font-display text-xs whitespace-nowrap"
            style={{ 
              left: tooltip.x + 10, 
              top: tooltip.y - 30,
              boxShadow: '0 0 8px #00FFFF44'
            }}
          >
            ▶ {tooltip.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Render Hotspots */}
      {zone.hotspots.map((hotspot) => {
        if (hotspot.condition && !hotspot.condition(state)) return null;

        return (
          <div
            key={hotspot.id}
            className="absolute cursor-pointer pointer-events-auto group"
            style={{
              left: `${hotspot.x}%`,
              top: `${hotspot.y}%`,
              width: `${hotspot.w}%`,
              height: `${hotspot.h}%`,
            }}
            onMouseMove={(e) => handleMouseMove(e, hotspot.label)}
            onMouseLeave={() => setTooltip(null)}
            onClick={() => { hotspot.onInteract(state); setTooltip(null); }}
          >
            <div className="w-full h-full border border-transparent group-hover:border-white/20 group-hover:bg-white/5 transition-all" />
          </div>
        );
      })}

      {/* Render NPCs */}
      {zone.npcs.map((npcId, idx) => {
        const char = CHARACTERS[npcId];
        if (!char) return null;

        const spacing = 100 / (zone.npcs.length + 1);
        const xPos = spacing * (idx + 1);
        const icon = NPC_ICONS[npcId] || '◈';

        return (
          <div
            key={npcId}
            className="absolute cursor-pointer pointer-events-auto"
            style={{ 
              left: `${xPos}%`, 
              bottom: '15%', 
              transform: 'translateX(-50%)',
              width: '80px'
            }}
            onMouseMove={(e) => handleMouseMove(e, `TALK TO ${char.name}`)}
            onMouseLeave={() => setTooltip(null)}
            onClick={() => { state.startDialogue(npcId, char.startNode(state)); setTooltip(null); }}
          >
            <motion.div
              whileHover={{ scale: 1.1, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="flex flex-col items-center gap-1"
            >
              {/* NPC body */}
              <div
                className="w-16 h-20 border-2 flex flex-col items-center justify-center relative overflow-hidden"
                style={{ 
                  borderColor: char.color,
                  background: `linear-gradient(to bottom, ${char.color}22, ${char.color}11)`,
                  boxShadow: `0 0 15px ${char.color}66`
                }}
              >
                {/* Scanlines */}
                <div className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)' }} />
                <div className="text-3xl z-10">{icon}</div>
              </div>

              {/* Name tag */}
              <div
                className="text-center px-2 py-0.5 font-display"
                style={{ 
                  color: char.color, 
                  fontSize: '7px',
                  letterSpacing: '0.05em',
                  textShadow: `0 0 6px ${char.color}`
                }}
              >
                {char.name}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};
