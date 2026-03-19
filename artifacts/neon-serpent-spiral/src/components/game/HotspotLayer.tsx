import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CHARACTERS } from '../../game/characters';
import { motion, AnimatePresence } from 'framer-motion';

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
              left: tooltip.x + 14, 
              top: tooltip.y - 36,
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

      {/* Render NPCs — shown as full portrait images */}
      {zone.npcs.map((npcId, idx) => {
        const char = CHARACTERS[npcId];
        if (!char) return null;

        const spacing = 100 / (zone.npcs.length + 1);
        const xPos = spacing * (idx + 1);

        return (
          <div
            key={npcId}
            className="absolute cursor-pointer pointer-events-auto"
            style={{ 
              left: `${xPos}%`, 
              bottom: '10%', 
              transform: 'translateX(-50%)',
            }}
            onMouseMove={(e) => handleMouseMove(e, `TALK TO ${char.name}`)}
            onMouseLeave={() => setTooltip(null)}
            onClick={() => { state.startDialogue(npcId, char.startNode(state)); setTooltip(null); }}
          >
            <motion.div
              whileHover={{ scale: 1.06, y: -6 }}
              transition={{ type: "spring", stiffness: 350, damping: 22 }}
              className="flex flex-col items-center gap-1"
            >
              {/* Portrait image */}
              <div
                className="relative overflow-hidden"
                style={{ 
                  width: zone.npcs.length > 2 ? '80px' : '100px',
                  height: zone.npcs.length > 2 ? '107px' : '133px',
                  border: `2px solid ${char.color}`,
                  boxShadow: `0 0 18px ${char.color}88, 0 0 4px ${char.color}`,
                }}
              >
                {/* Scanline overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none opacity-25"
                  style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.6) 2px, rgba(0,0,0,0.6) 4px)' }}
                />

                {/* Actual portrait */}
                {char.portraitUrl ? (
                  <img
                    src={char.portraitUrl}
                    alt={char.name}
                    className="w-full h-full object-cover"
                    style={{ imageRendering: 'pixelated' }}
                  />
                ) : (
                  /* Fallback if image not yet loaded */
                  <div
                    className="w-full h-full flex items-center justify-center text-3xl font-display"
                    style={{ background: `${char.color}22`, color: char.color }}
                  >
                    ◈
                  </div>
                )}

                {/* Hover flash */}
                <div
                  className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `${char.color}22` }}
                />
              </div>

              {/* Name tag */}
              <div
                className="px-2 py-0.5 font-display text-center"
                style={{ 
                  color: char.color,
                  fontSize: '8px',
                  letterSpacing: '0.05em',
                  textShadow: `0 0 6px ${char.color}`,
                  background: 'rgba(0,0,0,0.7)',
                  border: `1px solid ${char.color}44`,
                  maxWidth: zone.npcs.length > 2 ? '80px' : '100px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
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
