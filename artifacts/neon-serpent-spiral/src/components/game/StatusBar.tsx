import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

export const StatusBar = () => {
  const { currentZone, karma, chaosLevel, weirdness, inventory, visitedZones, phase } = useGameStore();
  const zone = ZONES[currentZone];
  const [saved, setSaved] = useState(false);

  // Show "saved" indicator when state changes
  useEffect(() => {
    setSaved(true);
    const t = setTimeout(() => setSaved(false), 1500);
    return () => clearTimeout(t);
  }, [karma, chaosLevel, weirdness, inventory.length, currentZone]);

  return (
    <div className="fixed top-0 left-0 w-full z-30 flex items-center px-3 h-11 bg-black/85 border-b border-[#00FFFF]/40"
      style={{ backdropFilter: 'blur(4px)' }}>

      {/* Zone name — pushed right of Map button */}
      <div className="pl-16 text-[#00FFFF] font-display text-xs uppercase tracking-widest hidden sm:block truncate max-w-[180px]"
        style={{ textShadow: '0 0 8px #00FFFF66' }}>
        {zone?.name || 'UNKNOWN'}
      </div>

      {/* Center stats */}
      <div className="flex-1 flex justify-center gap-3 sm:gap-5 text-xs font-display">
        <Stat label="KARMA" value={karma} color="#FFFF00" />
        <Stat label="CHAOS" value={chaosLevel} color="#FF00FF" />
        <Stat label="WEIRD" value={weirdness} color="#39FF14" />
        <Stat label="ZONES" value={`${visitedZones.length}/10`} color="#00FFFF" />
      </div>

      {/* Right: save indicator */}
      <div className="flex items-center gap-2 pr-1">
        <div
          className="text-xs font-display transition-all duration-500"
          style={{ color: saved ? '#39FF14' : 'transparent', textShadow: saved ? '0 0 6px #39FF14' : 'none' }}
        >
          ● SAVED
        </div>
      </div>
    </div>
  );
};

const Stat = ({ label, value, color }: { label: string; value: number | string; color: string }) => (
  <div className="flex items-center gap-1">
    <span className="text-white/30 hidden md:block">{label}:</span>
    <span className="font-bold" style={{ color, textShadow: `0 0 6px ${color}66` }}>{value}</span>
  </div>
);
