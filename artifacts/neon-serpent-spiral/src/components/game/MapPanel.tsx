import React from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';
import { useMapPanelStore } from './panelStores';

const ZONE_POSITIONS: Record<string, { x: number; y: number }> = {
  'cosmic-bus-stop':  { x: 20, y: 15 },
  'neon-desert':      { x: 50, y: 12 },
  'dream-mall':       { x: 80, y: 18 },
  'space-tv':         { x: 75, y: 45 },
  'ritual-arcade':    { x: 50, y: 50 },
  'solarpunk-garden': { x: 25, y: 45 },
  'motel-corridor':   { x: 15, y: 70 },
  'memory-swamp':     { x: 45, y: 78 },
  'digital-temple':   { x: 70, y: 72 },
  'cosmic-diner':     { x: 50, y: 90 },
};

const ZONE_COLORS: Record<string, string> = {
  'cosmic-bus-stop':  '#00FFFF', 'neon-desert': '#FF00FF', 'dream-mall': '#FF00FF',
  'space-tv': '#39FF14', 'ritual-arcade': '#39FF14', 'solarpunk-garden': '#39FF14',
  'motel-corridor': '#FF6600', 'memory-swamp': '#0080FF',
  'digital-temple': '#FFFF00', 'cosmic-diner': '#FF6600',
};

export const MapPanel = () => {
  const { isOpen, close } = useMapPanelStore();
  const [hoveredZone, setHoveredZone] = React.useState<string | null>(null);
  const { currentZone, visitedZones, gotoZone, inventory } = useGameStore();

  const hasBusPass = inventory.includes('bus-pass');

  const handleTravel = (zoneId: string) => {
    if (!visitedZones.includes(zoneId)) return;
    if (!hasBusPass && zoneId !== currentZone) {
      const zone = ZONES[currentZone];
      if (!zone?.exits.includes(zoneId)) return;
    }
    playBloop();
    gotoZone(zoneId);
    close();
  };

  const connections: [string, string][] = [];
  Object.entries(ZONES).forEach(([id, zone]) => {
    zone.exits.forEach(exitId => {
      const key = [id, exitId].sort().join('-');
      if (!connections.find(([a, b]) => [a, b].sort().join('-') === key)) {
        connections.push([id, exitId]);
      }
    });
  });

  const hoveredZoneData = hoveredZone ? ZONES[hoveredZone] : null;
  const visited = visitedZones.includes(hoveredZone || '');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            className="bg-black border-4 border-[#39FF14] w-full max-w-3xl p-3 sm:p-4 flex flex-col gap-3"
            style={{ boxShadow: '0 0 40px #39FF1466', maxHeight: '90vh', overflow: 'hidden' }}
          >
            <div className="flex items-center justify-between flex-shrink-0">
              <h2 className="font-display text-[#39FF14] text-lg sm:text-xl" style={{ textShadow: '0 0 10px #39FF14' }}>
                SPIRAL MAP
              </h2>
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-[#39FF14] font-display text-[10px] sm:text-xs">◉ {visitedZones.length}/10</span>
                {!hasBusPass && <span className="text-[#FF6600]/70 font-display text-[9px] hidden sm:block">NO BUS PASS</span>}
                <button onClick={close} className="text-white/40 hover:text-white font-display text-sm px-2">✕</button>
              </div>
            </div>

            {/* Map canvas */}
            <div className="relative w-full border border-[#39FF14]/30 bg-[#001a00]/50 overflow-hidden flex-shrink-0"
              style={{ aspectRatio: '16/10' }}>
              <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'repeating-linear-gradient(0deg, #39FF14 0px, transparent 1px, transparent 40px, #39FF14 40px), repeating-linear-gradient(90deg, #39FF14 0px, transparent 1px, transparent 40px, #39FF14 40px)' }} />

              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                {connections.map(([a, b]) => {
                  const pa = ZONE_POSITIONS[a];
                  const pb = ZONE_POSITIONS[b];
                  if (!pa || !pb) return null;
                  const bothVisited = visitedZones.includes(a) && visitedZones.includes(b);
                  return (
                    <line key={`${a}-${b}`}
                      x1={`${pa.x}%`} y1={`${pa.y}%`}
                      x2={`${pb.x}%`} y2={`${pb.y}%`}
                      stroke={bothVisited ? '#39FF14' : '#ffffff22'}
                      strokeWidth={bothVisited ? '2' : '1'}
                      strokeDasharray={bothVisited ? undefined : '4 4'}
                      opacity={bothVisited ? 0.6 : 0.3}
                    />
                  );
                })}
              </svg>

              {Object.entries(ZONE_POSITIONS).map(([zoneId, pos]) => {
                const zone = ZONES[zoneId];
                const isVisited = visitedZones.includes(zoneId);
                const isCurrent = currentZone === zoneId;
                const isHovered = hoveredZone === zoneId;
                const color = ZONE_COLORS[zoneId] || '#ffffff';
                const canTravel = isVisited && (hasBusPass || ZONES[currentZone]?.exits.includes(zoneId) || zoneId === currentZone);

                return (
                  <div key={zoneId} className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%`, zIndex: 2 }}>
                    <button
                      onClick={() => handleTravel(zoneId)}
                      onMouseEnter={() => setHoveredZone(zoneId)}
                      onMouseLeave={() => setHoveredZone(null)}
                      onTouchStart={() => setHoveredZone(zoneId)}
                      disabled={!canTravel}
                      className="relative flex flex-col items-center group"
                      style={{ cursor: canTravel ? 'pointer' : 'not-allowed' }}
                    >
                      <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 transition-all duration-200"
                        style={{
                          backgroundColor: isCurrent ? color : isVisited ? color + '44' : '#ffffff11',
                          borderColor: isCurrent ? color : isVisited ? color + '88' : '#ffffff22',
                          boxShadow: isCurrent ? `0 0 12px ${color}` : isHovered ? `0 0 8px ${color}` : 'none',
                          transform: isCurrent ? 'scale(1.4)' : isHovered ? 'scale(1.2)' : 'scale(1)',
                        }}>
                        {isCurrent && (
                          <div className="absolute inset-0 rounded-full animate-ping opacity-75"
                            style={{ backgroundColor: color }} />
                        )}
                      </div>
                      <div className="text-center mt-0.5 pointer-events-none" style={{ maxWidth: '60px' }}>
                        <div className="text-[7px] sm:text-[8px] font-display leading-tight whitespace-nowrap"
                          style={{ color: isVisited ? color : '#ffffff33' }}>
                          {zone?.name?.split(' ').slice(0, 3).join(' ')}
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Zone hover info */}
            <div className="h-12 flex items-center flex-shrink-0">
              {hoveredZoneData ? (
                <div className="flex flex-col gap-0.5">
                  <div className="font-display text-xs sm:text-sm" style={{ color: ZONE_COLORS[hoveredZone!] }}>
                    {hoveredZoneData.name} {!visited && '(UNEXPLORED)'}
                  </div>
                  <p className="text-[10px] text-white/50 font-sans">
                    {visited ? hoveredZoneData.description.slice(0, 80) + '…' : 'You haven\'t been here yet.'}
                  </p>
                </div>
              ) : (
                <p className="text-[10px] text-white/20 font-sans italic">
                  {window.matchMedia?.('(pointer: coarse)').matches ? 'Tap a zone node to fast-travel.' : 'Hover a zone to see details. Click to fast-travel.'}
                </p>
              )}
            </div>

            <button onClick={close}
              className="self-end flex-shrink-0 px-5 py-2 border border-[#39FF14]/50 text-[#39FF14]/70 hover:text-[#39FF14] hover:border-[#39FF14] font-display text-xs transition-all">
              CLOSE MAP
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
