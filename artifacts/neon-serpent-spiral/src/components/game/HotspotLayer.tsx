import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { CHARACTERS } from '../../game/characters';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';

const BASE = import.meta.env.BASE_URL;

// Map hotspot IDs / label keywords to image + icon + display names
const getHotspotVisual = (id: string, label: string): {
  icon: string;
  imageUrl?: string;
  shortLabel: string;
  color: string;
} => {
  const l = label.toLowerCase();
  const i = id.toLowerCase();

  if (i.includes('sign') || l.includes('sign'))
    return { icon: '📋', imageUrl: `${BASE}images/item-sign.png`, shortLabel: 'SIGN', color: '#00FFFF' };
  if (i.includes('trash') || l.includes('trash'))
    return { icon: '🗑️', shortLabel: 'TRASH', color: '#888888' };
  if (i.includes('bench') || l.includes('bench'))
    return { icon: '🪑', shortLabel: 'BENCH', color: '#FFFF00' };
  if (i.includes('ground') || l.includes('pavement'))
    return { icon: '⬡', shortLabel: 'GROUND', color: '#00FFFF' };
  if (i.includes('crow') || l.includes('crow'))
    return { icon: '🐦', shortLabel: 'CROW', color: '#FF00FF' };
  if (i.includes('cactus') || l.includes('cactus'))
    return { icon: '🌵', imageUrl: `${BASE}images/item-cactus.png`, shortLabel: 'CACTUS', color: '#39FF14' };
  if (i.includes('vend') || l.includes('vend'))
    return { icon: '🎰', shortLabel: 'MACHINE', color: '#FF00FF' };
  if (i.includes('monolith') || l.includes('monolith'))
    return { icon: '◼', imageUrl: `${BASE}images/item-monolith.png`, shortLabel: 'MONOLITH', color: '#FF00FF' };
  if (i.includes('horizon') || l.includes('horizon'))
    return { icon: '🌅', shortLabel: 'HORIZON', color: '#FF6600' };
  if (i.includes('map') || l.includes('map'))
    return { icon: '🗺️', shortLabel: 'MAP', color: '#FFFF00' };
  if (i.includes('store') || l.includes('store') || l.includes('shop'))
    return { icon: '🏪', shortLabel: 'STORE', color: '#FF00FF' };
  if (i.includes('fountain') || l.includes('fountain'))
    return { icon: '⛲', shortLabel: 'FOUNTAIN', color: '#00FFFF' };
  if (i.includes('escalator') || l.includes('escalat'))
    return { icon: '🔀', shortLabel: 'ESCALATOR', color: '#39FF14' };
  if (i.includes('tv') || l.includes('televisi') || l.includes(' tv'))
    return { icon: '📺', shortLabel: 'TV', color: '#39FF14' };
  if (i.includes('camera') || l.includes('camera'))
    return { icon: '📷', shortLabel: 'CAMERA', color: '#FF6600' };
  if (i.includes('tape') || l.includes('tape'))
    return { icon: '📼', shortLabel: 'TAPE', color: '#FF6600' };
  if (i.includes('antenna') || l.includes('antenna'))
    return { icon: '📡', shortLabel: 'ANTENNA', color: '#39FF14' };
  if (i.includes('drum') || l.includes('beat') || l.includes('rhythm'))
    return { icon: '🥁', shortLabel: 'DRUMS', color: '#39FF14' };
  if (i.includes('freq') || l.includes('freq') || l.includes('dial'))
    return { icon: '📻', shortLabel: 'DIAL', color: '#FF00FF' };
  if (i.includes('marimba') || l.includes('marimba'))
    return { icon: '🎵', shortLabel: 'MARIMBA', color: '#00FFFF' };
  if (i.includes('tarot') || l.includes('tarot'))
    return { icon: '🔮', imageUrl: `${BASE}images/item-tarot-deck.png`, shortLabel: 'TAROT', color: '#FF00FF' };
  if (i.includes('cabinet') || l.includes('cabinet'))
    return { icon: '🗄️', shortLabel: 'CABINET', color: '#FFFF00' };
  if (i.includes('plant') || l.includes('plant') || l.includes('garden'))
    return { icon: '🌿', imageUrl: `${BASE}images/item-flower.png`, shortLabel: 'PLANT', color: '#39FF14' };
  if (i.includes('seed') || l.includes('seed'))
    return { icon: '🌱', imageUrl: `${BASE}images/item-seed.png`, shortLabel: 'SEED', color: '#39FF14' };
  if (i.includes('well') || l.includes('well'))
    return { icon: '🪣', shortLabel: 'WELL', color: '#00FFFF' };
  if (i.includes('gate') || l.includes('gate'))
    return { icon: '🚪', shortLabel: 'GATE', color: '#FFFF00' };
  if (i.includes('door') || l.includes('room'))
    return { icon: '🚪', shortLabel: 'ROOM', color: '#FF6600' };
  if (i.includes('ice') || l.includes('ice'))
    return { icon: '🧊', shortLabel: 'ICE', color: '#00FFFF' };
  if (i.includes('key') || l.includes('key') || l.includes('lock'))
    return { icon: '🗝️', shortLabel: 'KEY', color: '#FFFF00' };
  if (i.includes('mirror') || l.includes('mirror'))
    return { icon: '🪞', shortLabel: 'MIRROR', color: '#00FFFF' };
  if (i.includes('server') || l.includes('server'))
    return { icon: '🖥️', shortLabel: 'SERVER', color: '#FFFF00' };
  if (i.includes('altar') || l.includes('altar'))
    return { icon: '⛩️', shortLabel: 'ALTAR', color: '#FFFF00' };
  if (i.includes('oracle') || l.includes('oracle'))
    return { icon: '🔯', shortLabel: 'ORACLE', color: '#FFFF00' };
  if (i.includes('terminal') || l.includes('terminal'))
    return { icon: '💻', shortLabel: 'TERMINAL', color: '#39FF14' };
  if (i.includes('coffee') || l.includes('coffee'))
    return { icon: '☕', shortLabel: 'COFFEE', color: '#FF6600' };
  if (i.includes('menu') || l.includes('menu'))
    return { icon: '📄', shortLabel: 'MENU', color: '#FF6600' };
  if (i.includes('cook') || l.includes('cook'))
    return { icon: '👨‍🍳', shortLabel: 'COOK', color: '#FF6600' };
  if (i.includes('booth') || l.includes('booth'))
    return { icon: '🪑', shortLabel: 'BOOTH', color: '#FF6600' };
  if (i.includes('jukebox') || l.includes('jukebox'))
    return { icon: '🎸', shortLabel: 'JUKEBOX', color: '#FF00FF' };
  if (i.includes('shrine') || l.includes('shrine'))
    return { icon: '⛩️', shortLabel: 'SHRINE', color: '#FFFF00' };
  if (i.includes('swamp') || l.includes('swamp'))
    return { icon: '🌊', shortLabel: 'POOL', color: '#0080FF' };
  if (i.includes('catfish') || l.includes('fish'))
    return { icon: '🐟', shortLabel: 'FISH', color: '#0080FF' };
  if (i.includes('fragment') || l.includes('memory'))
    return { icon: '◈', imageUrl: `${BASE}images/item-memory.png`, shortLabel: 'MEMORY', color: '#FF6600' };
  if (i.includes('sigil') || l.includes('sigil'))
    return { icon: '✦', imageUrl: `${BASE}images/item-sigil.png`, shortLabel: 'SIGIL', color: '#FFFF00' };
  if (i.includes('bus-pass') || l.includes('bus pass'))
    return { icon: '🎫', shortLabel: 'PASS', color: '#00FFFF' };
  if (i.includes('sand') || l.includes('sand'))
    return { icon: '⬡', shortLabel: 'SAND', color: '#FF6600' };
  if (i.includes('bone') || l.includes('bone'))
    return { icon: '🦴', shortLabel: 'BONES', color: '#FFFF00' };
  if (i.includes('mushroom') || l.includes('mushroom'))
    return { icon: '🍄', shortLabel: 'SHROOM', color: '#FF00FF' };
  if (i.includes('compost') || l.includes('compost'))
    return { icon: '🌿', imageUrl: `${BASE}images/item-flower.png`, shortLabel: 'COMPOST', color: '#39FF14' };
  if (i.includes('mannequin') || l.includes('mannequin'))
    return { icon: '🗿', shortLabel: 'MANNEQUIN', color: '#FF00FF' };
  if (i.includes('portal') || l.includes('portal'))
    return { icon: '🔮', shortLabel: 'PORTAL', color: '#00FFFF' };
  if (i.includes('impossible') || l.includes('impossible'))
    return { icon: '🌿', imageUrl: `${BASE}images/item-flower.png`, shortLabel: 'PLANT', color: '#39FF14' };

  return {
    icon: '◈',
    shortLabel: label.split(' ').slice(0, 2).join(' ').toUpperCase().slice(0, 8),
    color: '#FFFFFF',
  };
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
    <div className="absolute inset-0 z-10">

      {/* ── HOTSPOTS ── always visible, glowing interactive objects */}
      {zone.hotspots.map((hotspot) => {
        if (hotspot.condition && !hotspot.condition(state)) return null;
        const { icon, imageUrl, shortLabel, color } = getHotspotVisual(hotspot.id, hotspot.label);
        const isTapped = tappedId === hotspot.id;

        const cx = hotspot.x + hotspot.w / 2;
        const cy = hotspot.y + hotspot.h / 2;

        return (
          <React.Fragment key={hotspot.id}>
            <div
              className="absolute cursor-pointer"
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, width: `${hotspot.w}%`, height: `${hotspot.h}%` }}
              onClick={() => handleHotspot(hotspot)}
            />
            <motion.div
              className="absolute pointer-events-none flex flex-col items-center gap-1"
              style={{ left: `${cx}%`, top: `${cy}%`, transform: 'translate(-50%, -50%)' }}
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: Math.random() * 2 }}
            >
              {/* Glow ring */}
              <motion.div
                animate={{ scale: isTapped ? 1.5 : [1, 1.08, 1], opacity: isTapped ? 0 : [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                className="absolute rounded-full"
                style={{
                  width: 52, height: 52,
                  background: `radial-gradient(circle, ${color}44 0%, transparent 70%)`,
                  boxShadow: `0 0 18px ${color}66`,
                  transform: 'translate(-50%, -50%)',
                  left: '50%', top: '50%',
                }}
              />

              {/* Item image or emoji icon */}
              <motion.div
                animate={{ scale: isTapped ? 1.4 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="relative z-10"
                style={{ filter: `drop-shadow(0 0 6px ${color})` }}
              >
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={shortLabel}
                    className="object-contain"
                    style={{ width: 'clamp(32px, 7vw, 48px)', height: 'clamp(32px, 7vw, 48px)' }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                ) : (
                  <div className="text-2xl sm:text-3xl">{icon}</div>
                )}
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

      {/* ── NPCs ── character portrait sprites */}
      {zone.npcs.map((npcId, idx) => {
        const char = CHARACTERS[npcId];
        if (!char) return null;
        const spacing = 100 / (zone.npcs.length + 1);
        const xPos = spacing * (idx + 1);
        const color = char.color;
        const hasPortrait = !!char.portraitUrl;

        return (
          <motion.div
            key={npcId}
            className="absolute cursor-pointer flex flex-col items-center"
            style={{ left: `${xPos}%`, bottom: '10%', transform: 'translateX(-50%)' }}
            whileHover={{ y: -6 }}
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
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="font-display text-[7px] sm:text-[8px] tracking-widest"
                style={{ color, textShadow: `0 0 6px ${color}` }}
              >
                ▼ TALK
              </motion.div>

              {/* Portrait card */}
              <div
                className="relative overflow-hidden flex flex-col items-center"
                style={{
                  width: 'clamp(70px, 16vw, 110px)',
                  border: `2px solid ${color}`,
                  background: 'rgba(0,0,0,0.6)',
                  boxShadow: `0 0 24px ${color}99, inset 0 0 12px ${color}22`,
                }}
              >
                {/* Name bar at top */}
                <div
                  className="w-full text-center py-0.5 font-display"
                  style={{
                    fontSize: 'clamp(6px, 1.4vw, 8px)',
                    color,
                    background: `${color}22`,
                    borderBottom: `1px solid ${color}44`,
                    textShadow: `0 0 6px ${color}`,
                    letterSpacing: '0.05em',
                  }}
                >
                  {char.name.split(' ')[0].toUpperCase()}
                </div>

                {/* Portrait image */}
                <div
                  className="relative w-full"
                  style={{ height: 'clamp(70px, 16vw, 110px)' }}
                >
                  {/* Scanlines overlay */}
                  <div
                    className="absolute inset-0 z-10 pointer-events-none opacity-20"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.6) 2px, rgba(0,0,0,0.6) 4px)',
                    }}
                  />

                  {hasPortrait ? (
                    <img
                      src={char.portraitUrl}
                      alt={char.name}
                      className="w-full h-full object-cover object-top"
                      draggable={false}
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center text-3xl sm:text-4xl"
                      style={{ background: `linear-gradient(to bottom, ${color}22, ${color}08)` }}
                    >
                      ◈
                    </div>
                  )}

                  {/* Corner glow accent */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-4 z-10 pointer-events-none"
                    style={{
                      background: `linear-gradient(to top, ${color}44, transparent)`,
                    }}
                  />
                </div>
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
          className="absolute top-14 left-1/2 -translate-x-1/2 z-20 px-4 py-2 font-display text-[9px] sm:text-xs text-center whitespace-nowrap"
          style={{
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
