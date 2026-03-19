import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CHARACTERS } from '../../game/characters';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';

// Map hotspot IDs / label keywords to icons + display names
const getHotspotVisual = (id: string, label: string): { icon: string; shortLabel: string; color: string } => {
  const l = label.toLowerCase();
  const i = id.toLowerCase();

  if (i.includes('sign') || l.includes('sign'))              return { icon: '📋', shortLabel: 'SIGN',      color: '#00FFFF' };
  if (i.includes('trash') || l.includes('trash'))            return { icon: '🗑️', shortLabel: 'TRASH',     color: '#888888' };
  if (i.includes('bench') || l.includes('bench'))            return { icon: '🪑', shortLabel: 'BENCH',     color: '#FFFF00' };
  if (i.includes('ground') || l.includes('pavement'))        return { icon: '⬡', shortLabel: 'GROUND',    color: '#00FFFF' };
  if (i.includes('crow') || l.includes('crow'))              return { icon: '🐦', shortLabel: 'CROW',      color: '#FF00FF' };
  if (i.includes('cactus') || l.includes('cactus'))          return { icon: '🌵', shortLabel: 'CACTUS',    color: '#39FF14' };
  if (i.includes('vend') || l.includes('vend'))              return { icon: '🎰', shortLabel: 'MACHINE',   color: '#FF00FF' };
  if (i.includes('monolith') || l.includes('monolith'))      return { icon: '◼', shortLabel: 'MONOLITH',  color: '#FF00FF' };
  if (i.includes('horizon') || l.includes('horizon'))        return { icon: '🌅', shortLabel: 'HORIZON',   color: '#FF6600' };
  if (i.includes('map') || l.includes('map'))                return { icon: '🗺️', shortLabel: 'MAP',       color: '#FFFF00' };
  if (i.includes('store') || l.includes('store') || l.includes('shop')) return { icon: '🏪', shortLabel: 'STORE', color: '#FF00FF' };
  if (i.includes('fountain') || l.includes('fountain'))      return { icon: '⛲', shortLabel: 'FOUNTAIN',  color: '#00FFFF' };
  if (i.includes('escalator') || l.includes('escalat'))      return { icon: '🔀', shortLabel: 'ESCALATOR', color: '#39FF14' };
  if (i.includes('tv') || l.includes('televisi') || l.includes(' tv')) return { icon: '📺', shortLabel: 'TV', color: '#39FF14' };
  if (i.includes('camera') || l.includes('camera'))          return { icon: '📷', shortLabel: 'CAMERA',    color: '#FF6600' };
  if (i.includes('tape') || l.includes('tape'))              return { icon: '📼', shortLabel: 'TAPE',      color: '#FF6600' };
  if (i.includes('antenna') || l.includes('antenna'))        return { icon: '📡', shortLabel: 'ANTENNA',   color: '#39FF14' };
  if (i.includes('drum') || l.includes('beat') || l.includes('rhythm')) return { icon: '🥁', shortLabel: 'DRUMS', color: '#39FF14' };
  if (i.includes('freq') || l.includes('freq') || l.includes('dial'))   return { icon: '📻', shortLabel: 'DIAL',  color: '#FF00FF' };
  if (i.includes('marimba') || l.includes('marimba'))        return { icon: '🎵', shortLabel: 'MARIMBA',   color: '#00FFFF' };
  if (i.includes('tarot') || l.includes('tarot'))            return { icon: '🔮', shortLabel: 'TAROT',     color: '#FF00FF' };
  if (i.includes('cabinet') || l.includes('cabinet'))        return { icon: '🗄️', shortLabel: 'CABINET',   color: '#FFFF00' };
  if (i.includes('plant') || l.includes('plant') || l.includes('garden')) return { icon: '🌿', shortLabel: 'PLANT', color: '#39FF14' };
  if (i.includes('seed') || l.includes('seed'))              return { icon: '🌱', shortLabel: 'SEED',      color: '#39FF14' };
  if (i.includes('well') || l.includes('well'))              return { icon: '🪣', shortLabel: 'WELL',      color: '#00FFFF' };
  if (i.includes('gate') || l.includes('gate'))              return { icon: '🚪', shortLabel: 'GATE',      color: '#FFFF00' };
  if (i.includes('door') || l.includes('room'))              return { icon: '🚪', shortLabel: 'ROOM',      color: '#FF6600' };
  if (i.includes('ice') || l.includes('ice'))                return { icon: '🧊', shortLabel: 'ICE',       color: '#00FFFF' };
  if (i.includes('key') || l.includes('key') || l.includes('lock')) return { icon: '🗝️', shortLabel: 'KEY', color: '#FFFF00' };
  if (i.includes('mirror') || l.includes('mirror'))          return { icon: '🪞', shortLabel: 'MIRROR',    color: '#00FFFF' };
  if (i.includes('server') || l.includes('server'))          return { icon: '🖥️', shortLabel: 'SERVER',    color: '#FFFF00' };
  if (i.includes('altar') || l.includes('altar'))            return { icon: '⛩️', shortLabel: 'ALTAR',     color: '#FFFF00' };
  if (i.includes('oracle') || l.includes('oracle'))          return { icon: '🔯', shortLabel: 'ORACLE',    color: '#FFFF00' };
  if (i.includes('terminal') || l.includes('terminal'))      return { icon: '💻', shortLabel: 'TERMINAL',  color: '#39FF14' };
  if (i.includes('coffee') || l.includes('coffee'))          return { icon: '☕', shortLabel: 'COFFEE',    color: '#FF6600' };
  if (i.includes('menu') || l.includes('menu'))              return { icon: '📄', shortLabel: 'MENU',      color: '#FF6600' };
  if (i.includes('cook') || l.includes('cook'))              return { icon: '👨‍🍳', shortLabel: 'COOK',      color: '#FF6600' };
  if (i.includes('booth') || l.includes('booth'))            return { icon: '🪑', shortLabel: 'BOOTH',     color: '#FF6600' };
  if (i.includes('jukebox') || l.includes('jukebox'))        return { icon: '🎸', shortLabel: 'JUKEBOX',   color: '#FF00FF' };
  if (i.includes('shrine') || l.includes('shrine'))          return { icon: '⛩️', shortLabel: 'SHRINE',    color: '#FFFF00' };
  if (i.includes('swamp') || l.includes('swamp'))            return { icon: '🌊', shortLabel: 'POOL',      color: '#0080FF' };
  if (i.includes('catfish') || l.includes('fish'))           return { icon: '🐟', shortLabel: 'FISH',      color: '#0080FF' };
  if (i.includes('fragment') || l.includes('memory'))        return { icon: '◈', shortLabel: 'MEMORY',    color: '#FF6600' };
  if (i.includes('sigil') || l.includes('sigil'))            return { icon: '✦', shortLabel: 'SIGIL',     color: '#FFFF00' };
  if (i.includes('bus-pass') || l.includes('bus pass'))      return { icon: '🎫', shortLabel: 'PASS',      color: '#00FFFF' };
  return { icon: '◈', shortLabel: label.split(' ').slice(0, 2).join(' ').toUpperCase().slice(0, 8), color: '#FFFFFF' };
};

const NPC_ICONS: Record<string, { icon: string; color: string }> = {
  'zephyr':      { icon: '🐦', color: '#00FFFF' },
  'loco':        { icon: '🐺', color: '#FF6600' },
  'glitch':      { icon: '📺', color: '#39FF14' },
  'vyrex':       { icon: '🏪', color: '#FF00FF' },
  'moxie':       { icon: '📋', color: '#0080FF' },
  'crunch':      { icon: '🎰', color: '#FF6600' },
  'bloom':       { icon: '🌺', color: '#39FF14' },
  'zax':         { icon: '🔮', color: '#0080FF' },
  'oracle-9':    { icon: '◉',  color: '#FFFF00' },
  'madame-neon': { icon: '☕', color: '#FF6600' },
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
    <div className="absolute inset-0 z-10" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>

      {/* ── HOTSPOTS ── always visible, glowing interactive objects */}
      {zone.hotspots.map((hotspot) => {
        if (hotspot.condition && !hotspot.condition(state)) return null;
        const { icon, shortLabel, color } = getHotspotVisual(hotspot.id, hotspot.label);
        const isTapped = tappedId === hotspot.id;

        // Centre point of the hotspot for the icon
        const cx = hotspot.x + hotspot.w / 2;
        const cy = hotspot.y + hotspot.h / 2;

        return (
          <React.Fragment key={hotspot.id}>
            {/* Invisible click area covering the full hotspot region */}
            <div
              className="absolute cursor-pointer"
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, width: `${hotspot.w}%`, height: `${hotspot.h}%` }}
              onClick={() => handleHotspot(hotspot)}
            />

            {/* Visible icon — centred in the hotspot */}
            <motion.div
              className="absolute pointer-events-none flex flex-col items-center gap-1"
              style={{
                left: `${cx}%`,
                top: `${cy}%`,
                transform: 'translate(-50%, -50%)',
              }}
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: Math.random() * 2 }}
            >
              {/* Glow ring */}
              <motion.div
                animate={{ scale: isTapped ? 1.5 : [1, 1.08, 1], opacity: isTapped ? 0 : [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                className="absolute rounded-full"
                style={{
                  width: 48, height: 48,
                  background: `radial-gradient(circle, ${color}44 0%, transparent 70%)`,
                  boxShadow: `0 0 18px ${color}66`,
                  transform: 'translate(-50%, -50%)',
                  left: '50%', top: '50%',
                }}
              />

              {/* Icon */}
              <motion.div
                animate={{ scale: isTapped ? 1.4 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="text-2xl sm:text-3xl relative z-10"
                style={{ filter: `drop-shadow(0 0 6px ${color})` }}
              >
                {icon}
              </motion.div>

              {/* Label tag */}
              <div
                className="relative z-10 px-2 py-0.5 font-display text-[8px] sm:text-[9px] whitespace-nowrap"
                style={{
                  color,
                  background: 'rgba(0,0,0,0.75)',
                  border: `1px solid ${color}66`,
                  textShadow: `0 0 6px ${color}`,
                  letterSpacing: '0.05em',
                }}
              >
                {shortLabel}
              </div>
            </motion.div>
          </React.Fragment>
        );
      })}

      {/* ── NPCs ── visible character sprites */}
      {zone.npcs.map((npcId, idx) => {
        const char = CHARACTERS[npcId];
        if (!char) return null;
        const npcInfo = NPC_ICONS[npcId] || { icon: '◈', color: '#FFFFFF' };
        const spacing = 100 / (zone.npcs.length + 1);
        const xPos = spacing * (idx + 1);

        return (
          <motion.div
            key={npcId}
            className="absolute cursor-pointer flex flex-col items-center gap-1"
            style={{ left: `${xPos}%`, bottom: '12%', transform: 'translateX(-50%)' }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => { playBloop(); state.startDialogue(npcId, char.startNode(state)); }}
          >
            {/* Character body */}
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: idx * 0.5 }}
              className="flex flex-col items-center gap-1"
            >
              {/* "TALK" prompt */}
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="font-display text-[7px] sm:text-[8px] tracking-widest"
                style={{ color: npcInfo.color, textShadow: `0 0 6px ${npcInfo.color}` }}
              >
                ▼ TALK
              </motion.div>

              {/* NPC box */}
              <div
                className="flex flex-col items-center justify-center relative overflow-hidden"
                style={{
                  width: 'clamp(48px, 10vw, 72px)',
                  height: 'clamp(60px, 13vw, 90px)',
                  border: `2px solid ${npcInfo.color}`,
                  background: `linear-gradient(to bottom, ${npcInfo.color}33, ${npcInfo.color}11)`,
                  boxShadow: `0 0 20px ${npcInfo.color}88, inset 0 0 10px ${npcInfo.color}22`,
                }}
              >
                {/* Scanlines */}
                <div className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)' }}
                />
                <div className="text-3xl sm:text-4xl z-10">{npcInfo.icon}</div>
              </div>

              {/* Name tag */}
              <div
                className="text-center px-2 py-0.5 font-display"
                style={{
                  color: npcInfo.color,
                  fontSize: 'clamp(6px, 1.5vw, 9px)',
                  textShadow: `0 0 6px ${npcInfo.color}`,
                  background: 'rgba(0,0,0,0.6)',
                  border: `1px solid ${npcInfo.color}44`,
                }}
              >
                {char.name.split(' ')[0].toUpperCase()}
              </div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* ── HINT OVERLAY ── shows on first visit only */}
      <FirstVisitHint />
    </div>
  );
};

// One-time "tap objects to interact" hint that fades after 4 seconds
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
            top: 'calc(44px + env(safe-area-inset-top) + 12px)',
            background: 'rgba(0,0,0,0.85)',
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
