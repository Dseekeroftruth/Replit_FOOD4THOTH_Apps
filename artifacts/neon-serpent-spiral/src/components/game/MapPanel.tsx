import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
import { motion, AnimatePresence } from 'framer-motion';
import { playBloop } from '../../audio/audioEngine';

// Zone layout positions on the map (percentage x, y)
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
  'cosmic-bus-stop':  '#00FFFF',
  'neon-desert':      '#FF00FF',
  'dream-mall':       '#FF00FF',
  'space-tv':         '#39FF14',
  'ritual-arcade':    '#39FF14',
  'solarpunk-garden': '#39FF14',
  'motel-corridor':   '#FF6600',
  'memory-swamp':     '#0080FF',
  'digital-temple':   '#FFFF00',
  'cosmic-diner':     '#FF6600',
};

export const MapPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const { currentZone, visitedZones, gotoZone, inventory } = useGameStore();

  const hasBusPass = inventory.includes('bus-pass');

  const handleTravel = (zoneId: string) => {
    if (!visitedZones.includes(zoneId)) return;
    if (!hasBusPass && zoneId !== currentZone) {
      // Can only travel to adjacent zones without bus pass
      const zone = ZONES[currentZone];
      if (!zone?.exits.includes(zoneId)) return;
    }
    playBloop();
    gotoZone(zoneId);
    setIsOpen(false);
  };

  // Draw connection lines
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
    <>
      {/* Map toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-40 bg-black border-2 border-[#39FF14] px-3 py-2 text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-all font-display text-xs"
        style={{ boxShadow: '0 0 10px #39FF1444' }}
      >
        MAP
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-black border-4 border-[#39FF14] w-full max-w-3xl p-4 flex flex-col gap-3"
              style={{ boxShadow: '0 0 40px #39FF1466' }}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[#39FF14] text-xl" style={{ textShadow: '0 0 10px #39FF14' }}>
                  SPIRAL MAP
                </h2>
                <div className="flex gap-4 text-xs font-display">
                  <span className="text-[#39FF14]">◉ VISITED ({visitedZones.length}/10)</span>
                  {!hasBusPass && <span className="text-[#FF6600]/70">NO BUS PASS — LIMITED TRAVEL</span>}
                </div>
              </div>

              {/* Map canvas */}
              <div className="relative w-full aspect-[16/10] border border-[#39FF14]/30 bg-[#001a00]/50 overflow-hidden">
                {/* Grid lines */}
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: 'repeating-linear-gradient(0deg, #39FF14 0px, transparent 1px, transparent 40px, #39FF14 40px), repeating-linear-gradient(90deg, #39FF14 0px, transparent 1px, transparent 40px, #39FF14 40px)' }} />

                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                  {connections.map(([a, b]) => {
                    const pa = ZONE_POSITIONS[a];
                    const pb = ZONE_POSITIONS[b];
                    if (!pa || !pb) return null;
                    const aVisited = visitedZones.includes(a);
                    const bVisited = visitedZones.includes(b);
                    const bothVisited = aVisited && bVisited;
                    return (
                      <line key={`${a}-${b}`}
                        x1={`${pa.x}%`} y1={`${pa.y}%`}
                        x2={`${pb.x}%`} y2={`${pb.y}%`}
                        stroke={bothVisited ? '#39FF14' : '#ffffff22'}
                        strokeWidth={bothVisited ? '2' : '1'}
                        strokeDasharray={bothVisited ? 'none' : '4 4'}
                        opacity={bothVisited ? 0.6 : 0.3}
                      />
                    );
                  })}
                </svg>

                {/* Zone nodes */}
                {Object.entries(ZONE_POSITIONS).map(([zoneId, pos]) => {
                  const zone = ZONES[zoneId];
                  const isVisited = visitedZones.includes(zoneId);
                  const isCurrent = currentZone === zoneId;
                  const isHovered = hoveredZone === zoneId;
                  const color = ZONE_COLORS[zoneId] || '#ffffff';
                  const canTravel = isVisited && (hasBusPass || ZONES[currentZone]?.exits.includes(zoneId) || zoneId === currentZone);

                  return (
                    <div key={zoneId}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${pos.x}%`, top: `${pos.y}%`, zIndex: 2 }}>
                      <button
                        onClick={() => handleTravel(zoneId)}
                        onMouseEnter={() => setHoveredZone(zoneId)}
                        onMouseLeave={() => setHoveredZone(null)}
                        disabled={!canTravel}
                        className="relative flex flex-col items-center group"
                        style={{ cursor: canTravel ? 'pointer' : 'not-allowed' }}
                      >
                        {/* Node */}
                        <div className="w-4 h-4 rounded-full border-2 transition-all duration-200"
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

                        {/* Label */}
                        <div className="text-center mt-1 pointer-events-none"
                          style={{ maxWidth: '70px' }}>
                          <div className="text-[8px] font-display leading-tight whitespace-nowrap"
                            style={{ color: isVisited ? color : '#ffffff33' }}>
                            {zone?.name?.split(' ').slice(0, 3).join(' ')}
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Zone info on hover */}
              <div className="h-16 flex items-center">
                {hoveredZoneData ? (
                  <div className="flex flex-col gap-1">
                    <div className="font-display text-sm" style={{ color: ZONE_COLORS[hoveredZone!] }}>
                      {hoveredZoneData.name} {!visited && '(UNEXPLORED)'}
                    </div>
                    {visited && (
                      <p className="text-xs text-white/50 font-sans">{hoveredZoneData.description.slice(0, 100)}...</p>
                    )}
                    {!visited && (
                      <p className="text-xs text-white/30 font-sans italic">You haven't been here yet. The unknown is calling.</p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-white/20 font-sans italic">Hover over a zone to see details. Click to fast-travel to visited zones.</p>
                )}
              </div>

              <button onClick={() => setIsOpen(false)}
                className="self-end px-6 py-2 border border-[#39FF14]/50 text-[#39FF14]/70 hover:text-[#39FF14] hover:border-[#39FF14] font-display text-xs transition-all">
                CLOSE MAP
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
