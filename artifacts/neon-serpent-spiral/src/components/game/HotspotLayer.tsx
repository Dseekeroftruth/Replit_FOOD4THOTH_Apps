import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CHARACTERS } from '../../game/characters';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';
import { getHotspotIcon } from '../sprites/HotspotIcons';

const NPC_PNG_MAP: Record<string, string> = { 'oracle': 'oracle-9' };
const getNpcPng = (id: string) =>
  `${import.meta.env.BASE_URL}images/${NPC_PNG_MAP[id] ?? id}.png`;

const NPC_COLORS: Record<string, string> = {
  'zephyr':      '#00FFFF',
  'loco':        '#FF6600',
  'glitch':      '#39FF14',
  'vyrex':       '#FF00FF',
  'moxie':       '#0080FF',
  'crunch':      '#FF6600',
  'bloom':       '#39FF14',
  'zax':         '#0080FF',
  'oracle-9':    '#FFFF00',
  'madame-neon': '#FF6600',
};

export const HotspotLayer = () => {
  const state = useGameStore();
  const zone = ZONES[state.currentZone];
  const [tappedId, setTappedId] = useState<string | null>(null);

  if (!zone) return null;

  const handleHotspot = (hotspot: typeof zone.hotspots[0]) => {
    playBloop();
    setTappedId(hotspot.id);
    setTimeout(() => setTappedId(null), 600);
    hotspot.onInteract(state);
  };

  return (
    <div
      className="absolute inset-0 z-10"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >

      {/* ── HOTSPOTS ── custom SVG icon objects */}
      {zone.hotspots.map((hotspot) => {
        if (hotspot.condition && !hotspot.condition(state)) return null;

        const IconComponent = getHotspotIcon(hotspot.id, hotspot.label);
        const colorEntry = Object.entries(NPC_COLORS).find(([k]) => hotspot.id.includes(k));
        const color = colorEntry ? colorEntry[1] : '#00FFFF';
        const isTapped = tappedId === hotspot.id;

        // Clamp icon center so it never overflows any screen edge or overlaps NPCs
        // cx: 8–86% — keeps icon + label away from both screen edges
        // cy top: 18% — clears the StatusBar on all devices
        // cy bottom: 62% when NPCs present (NPC box starts ~70% from top), 80% otherwise
        const cyMax = zone.npcs.length > 0 ? 62 : 80;
        const cx = Math.min(Math.max(hotspot.x + hotspot.w / 2, 5), 86);
        const cy = Math.min(Math.max(hotspot.y + hotspot.h / 2, 18), cyMax);

        return (
          <React.Fragment key={hotspot.id}>
            {/* Invisible click area */}
            <div
              className="absolute cursor-pointer"
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, width: `${hotspot.w}%`, height: `${hotspot.h}%` }}
              onClick={() => handleHotspot(hotspot)}
            />

            {/* Visible icon centred in hotspot */}
            <motion.div
              className="absolute pointer-events-none flex flex-col items-center gap-1"
              style={{ left: `${cx}%`, top: `${cy}%`, transform: 'translate(-50%, -50%)' }}
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: Math.random() * 2 }}
            >
              {/* Pulsing glow ring */}
              <motion.div
                animate={{
                  scale: isTapped ? 1.6 : [1, 1.1, 1],
                  opacity: isTapped ? 0 : [0.2, 0.5, 0.2],
                }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="absolute rounded-full"
                style={{
                  width: 52, height: 52,
                  background: `radial-gradient(circle, ${color}44 0%, transparent 70%)`,
                  boxShadow: `0 0 20px ${color}66`,
                  left: '50%', top: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />

              {/* SVG Icon */}
              <motion.div
                animate={{ scale: isTapped ? 1.5 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="relative z-10"
                style={{ filter: `drop-shadow(0 0 6px ${color}) drop-shadow(0 0 3px ${color})` }}
              >
                <IconComponent size={28} color={color} />
              </motion.div>

              {/* Label */}
              <div
                className="relative z-10 px-1.5 py-0.5 font-display text-center"
                style={{
                  fontSize: 'clamp(7px, 1.5vw, 10px)',
                  color,
                  background: 'rgba(0,0,0,0.8)',
                  border: `1px solid ${color}55`,
                  textShadow: `0 0 6px ${color}`,
                  letterSpacing: '0.05em',
                  maxWidth: '120px',
                  lineHeight: 1.3,
                  wordBreak: 'break-word',
                }}
              >
                {hotspot.label.toUpperCase()}
              </div>
            </motion.div>
          </React.Fragment>
        );
      })}

      {/* ── NPCs ── full SVG world sprites */}
      {zone.npcs.map((npcId, idx) => {
        const char = CHARACTERS[npcId];
        if (!char) return null;
        const color = NPC_COLORS[npcId] || '#FFFFFF';
        const spacing = 100 / (zone.npcs.length + 1);
        const xPos = spacing * (idx + 1);

        return (
          <motion.div
            key={npcId}
            className="absolute cursor-pointer flex flex-col items-center gap-1"
            style={{ left: `${xPos}%`, bottom: '10%', transform: 'translateX(-50%)' }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => { playBloop(); state.startDialogue(npcId, char.startNode(state)); }}
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: idx * 0.5 }}
              className="flex flex-col items-center gap-1"
            >
              {/* TALK prompt */}
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
                className="font-display tracking-widest"
                style={{
                  fontSize: 'clamp(6px, 1.5vw, 8px)',
                  color,
                  textShadow: `0 0 8px ${color}`,
                }}
              >
                ▼ TALK
              </motion.div>

              {/* NPC sprite box */}
              <div
                className="relative overflow-hidden flex items-end justify-center"
                style={{
                  width: 'clamp(90px, 18vw, 140px)',
                  height: 'clamp(114px, 23vw, 175px)',
                  border: `2px solid ${color}`,
                  background: `linear-gradient(to bottom, ${color}22 0%, ${color}08 100%)`,
                  boxShadow: `0 0 24px ${color}77, 0 0 50px ${color}22, inset 0 0 12px ${color}18`,
                }}
              >
                {/* Scanline overlay */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.2) 2px, rgba(0,0,0,0.2) 4px)',
                  }}
                />
                {/* Bottom fade */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-4 z-10"
                  style={{ background: `linear-gradient(to top, ${color}22, transparent)` }}
                />

                {/* PNG character image — fills the box */}
                <img
                  src={getNpcPng(npcId)}
                  alt={npcId}
                  className="w-full h-full relative z-0"
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover', objectPosition: 'top' }}
                />
              </div>

              {/* Name tag */}
              <div
                className="font-display text-center"
                style={{
                  fontSize: 'clamp(6px, 1.5vw, 9px)',
                  color,
                  textShadow: `0 0 6px ${color}`,
                  background: 'rgba(0,0,0,0.7)',
                  border: `1px solid ${color}44`,
                  padding: '1px 6px',
                }}
              >
                {char.name.split(' ')[0].toUpperCase()}
              </div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* ── HINT OVERLAY ── first visit only */}
      <FirstVisitHint />
    </div>
  );
};

const FirstVisitHint = () => {
  const visitedZones = useGameStore(s => s.visitedZones);
  const [show, setShow] = useState(visitedZones.length <= 1);

  React.useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute left-1/2 -translate-x-1/2 z-20 px-4 py-2 font-display text-[9px] sm:text-xs text-center whitespace-nowrap"
          style={{
            top: '28%',
            background: 'rgba(0,0,0,0.88)',
            border: '1px solid #00FFFF44',
            color: '#00FFFF',
            textShadow: '0 0 6px #00FFFF',
          }}
        >
          ◈ TAP GLOWING OBJECTS TO INTERACT ◈
        </motion.div>
      )}
    </AnimatePresence>
  );
};
