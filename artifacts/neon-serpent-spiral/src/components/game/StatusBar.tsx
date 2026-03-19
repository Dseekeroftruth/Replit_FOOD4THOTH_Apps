import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';

// Shared state for panels — avoids prop drilling between independent fixed components
import { useMapPanelStore, useSettingsPanelStore, useInventoryPanelStore } from './panelStores';

export const StatusBar = () => {
  const { currentZone, karma, chaosLevel, weirdness, inventory, visitedZones } = useGameStore();
  const zone = ZONES[currentZone];
  const [saved, setSaved] = useState(false);

  const { toggle: toggleMap } = useMapPanelStore();
  const { toggle: toggleSettings } = useSettingsPanelStore();
  const { toggle: toggleInventory } = useInventoryPanelStore();

  const fragCount = inventory.filter(id => id.startsWith('memory-fragment')).length;

  useEffect(() => {
    setSaved(true);
    const t = setTimeout(() => setSaved(false), 1200);
    return () => clearTimeout(t);
  }, [karma, chaosLevel, weirdness, inventory.length, currentZone]);

  return (
    <div
      className="fixed top-0 left-0 w-full z-30 flex items-center bg-black/95 border-b border-white/10"
      style={{
        backdropFilter: 'blur(6px)',
        height: 'calc(44px + env(safe-area-inset-top))',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div className="w-full flex items-center gap-1 px-2" style={{ height: '44px' }}>

        {/* MAP button — left */}
        <button
          onClick={toggleMap}
          className="flex-shrink-0 bg-black border font-display text-[10px] sm:text-xs uppercase tracking-widest transition-all active:scale-95 h-8"
          style={{ borderColor: '#39FF14', color: '#39FF14', boxShadow: '0 0 6px #39FF1433', padding: '0 10px' }}
        >
          MAP
        </button>

        {/* Stats — center, flex-1 */}
        <div className="flex-1 flex items-center justify-center gap-1 sm:gap-3 overflow-hidden">
          <Stat value={karma} color="#FFFF00" icon="♥" />
          <Stat value={chaosLevel} color="#FF00FF" icon="⚡" />
          <Stat value={weirdness} color="#39FF14" icon="◈" />
          <Stat value={`${visitedZones.length}/10`} color="#00FFFF" icon="◉" />
          {fragCount > 0 && (
            <Stat value={`${fragCount}/5`} color="#FF6600" icon="◈" />
          )}
        </div>

        {/* Right buttons: Settings + Inventory */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {/* Save dot */}
          <div
            className="w-1.5 h-1.5 rounded-full transition-all duration-500"
            style={{ backgroundColor: saved ? '#39FF14' : 'transparent', boxShadow: saved ? '0 0 4px #39FF14' : 'none' }}
          />

          {/* Settings gear */}
          <button
            onClick={toggleSettings}
            className="bg-black border font-display text-sm transition-all active:scale-95 h-8 w-8 flex items-center justify-center"
            style={{ borderColor: '#ffffff33', color: '#ffffff55' }}
            aria-label="Settings"
          >
            ⚙
          </button>

          {/* Inventory / BAG */}
          <button
            onClick={toggleInventory}
            className="bg-black border font-display text-[10px] sm:text-xs uppercase tracking-widest transition-all active:scale-95 h-8 flex items-center"
            style={{ borderColor: '#FF00FF', color: '#FF00FF', boxShadow: '0 0 6px #FF00FF33', padding: '0 8px', gap: '4px' }}
          >
            <span>BAG</span>
            {inventory.length > 0 && (
              <span className="text-[9px] text-[#FF00FF66]">({inventory.length})</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ value, color, icon }: { value: string | number; color: string; icon: string }) => (
  <div className="flex items-center gap-0.5 sm:gap-1 font-display text-[10px] sm:text-xs">
    <span style={{ color: color + '66' }}>{icon}</span>
    <span style={{ color, textShadow: `0 0 6px ${color}55` }}>{value}</span>
  </div>
);
