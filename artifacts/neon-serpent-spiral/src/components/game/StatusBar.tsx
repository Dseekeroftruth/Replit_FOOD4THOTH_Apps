import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

export const StatusBar = () => {
  const { currentZone, karma, chaosLevel, weirdness, inventory, visitedZones } = useGameStore();
  const zone = ZONES[currentZone];
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(true);
    const t = setTimeout(() => setSaved(false), 1500);
    return () => clearTimeout(t);
  }, [karma, chaosLevel, weirdness, inventory.length, currentZone]);

  return (
    <div
      className="fixed top-0 left-0 w-full z-30 flex items-center h-10 sm:h-11 bg-black/90 border-b border-[#00FFFF]/30"
      style={{
        backdropFilter: 'blur(4px)',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div className="w-full flex items-center px-2 sm:px-3">
        {/* Zone name — only visible on sm+ */}
        <div
          className="hidden sm:block pl-14 text-[#00FFFF] font-display text-[9px] uppercase tracking-widest truncate max-w-[160px]"
          style={{ textShadow: '0 0 8px #00FFFF66' }}
        >
          {zone?.name || 'UNKNOWN'}
        </div>

        {/* Stats — responsive: abbreviated on mobile */}
        <div className="flex-1 flex justify-center gap-2 sm:gap-4 text-xs font-display">
          <MiniStat icon="♥" label="KARMA" value={karma} color="#FFFF00" />
          <MiniStat icon="⚡" label="CHAOS" value={chaosLevel} color="#FF00FF" />
          <MiniStat icon="◈" label="WEIRD" value={weirdness} color="#39FF14" />
          <MiniStat icon="◉" label={null} value={`${visitedZones.length}/10`} color="#00FFFF" />
        </div>

        {/* Save indicator */}
        <div
          className="text-[9px] font-display pr-1 transition-all duration-500 whitespace-nowrap"
          style={{ color: saved ? '#39FF14' : 'transparent', textShadow: saved ? '0 0 6px #39FF14' : 'none' }}
        >
          ●
        </div>
      </div>
    </div>
  );
};

const MiniStat = ({
  icon, label, value, color
}: { icon: string; label: string | null; value: number | string; color: string }) => (
  <div className="flex items-center gap-1">
    <span className="hidden xs:block text-white/20 text-[9px]">{label ? `${label}:` : icon}</span>
    <span className="font-bold text-[10px] sm:text-xs" style={{ color, textShadow: `0 0 6px ${color}66` }}>
      {value}
    </span>
  </div>
);
