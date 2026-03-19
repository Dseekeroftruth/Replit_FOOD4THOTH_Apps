import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../game/gameState';
import { ZONES } from '../../game/zones';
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

  const locLabel = zone
    ? `LOC: ${zone.name.toUpperCase()}${zone.description ? ' — ' + zone.description.split('.')[0].toUpperCase() : ''}`
    : 'LOC: UNKNOWN';

  return (
    <div
      className="flex-shrink-0 bg-black border-b-2 border-[#39FF14]/40 select-none"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      {/* ── ROW 1: LOC bar ── */}
      <div
        className="flex items-center gap-2 px-3 border-b border-white/10"
        style={{ height: 28, minHeight: 28 }}
      >
        {/* Location text — scrolls if too long on narrow screens */}
        <p
          className="flex-1 font-display text-[#39FF14] uppercase tracking-widest overflow-hidden whitespace-nowrap text-ellipsis"
          style={{ fontSize: 'clamp(8px, 2.2vw, 11px)', textShadow: '0 0 8px #39FF14' }}
        >
          {locLabel}
        </p>

        {/* Inventory cube button */}
        <button
          onClick={toggleInventory}
          className="flex-shrink-0 flex items-center justify-center border transition-all active:scale-95"
          style={{
            width: 26, height: 26,
            borderColor: '#FF00FF',
            color: '#FF00FF',
            background: 'rgba(255,0,255,0.08)',
            boxShadow: '0 0 8px #FF00FF44',
            fontSize: 14,
          }}
          aria-label="Inventory"
        >
          ◈
          {inventory.length > 0 && (
            <span
              className="absolute top-0 right-0 font-display"
              style={{ fontSize: 7, color: '#FF00FF', lineHeight: 1, transform: 'translate(3px,-3px)' }}
            >
              {inventory.length}
            </span>
          )}
        </button>
      </div>

      {/* ── ROW 2: Stats + buttons ── */}
      <div
        className="flex items-center gap-1 px-2"
        style={{ height: 32, minHeight: 32 }}
      >
        {/* MAP */}
        <button
          onClick={toggleMap}
          className="flex-shrink-0 bg-black border font-display uppercase tracking-widest transition-all active:scale-95"
          style={{
            borderColor: '#39FF14',
            color: '#39FF14',
            boxShadow: '0 0 6px #39FF1433',
            fontSize: 'clamp(8px, 2vw, 10px)',
            padding: '0 8px',
            height: 22,
          }}
        >
          MAP
        </button>

        {/* Stats — center, overflow hidden so they don't push buttons off */}
        <div className="flex-1 flex items-center justify-center gap-1 sm:gap-2 overflow-hidden px-1">
          <Stat value={karma} color="#FFFF00" icon="♥" label="KARMA" />
          <Stat value={chaosLevel} color="#FF00FF" icon="⚡" label="CHAOS" />
          <Stat value={weirdness} color="#39FF14" icon="◈" label="WEIRD" />
          <Stat value={`${visitedZones.length}/10`} color="#00FFFF" icon="◉" label="ZONES" />
          {fragCount > 0 && (
            <Stat value={`${fragCount}/5`} color="#FF6600" icon="◈" label="MEM" />
          )}
        </div>

        {/* Save pulse + Settings */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <div
            className="w-1.5 h-1.5 rounded-full transition-all duration-500"
            style={{
              backgroundColor: saved ? '#39FF14' : 'transparent',
              boxShadow: saved ? '0 0 4px #39FF14' : 'none',
            }}
          />
          <button
            onClick={toggleSettings}
            className="bg-black border font-display transition-all active:scale-95 flex items-center justify-center"
            style={{
              borderColor: '#ffffff22',
              color: '#ffffff44',
              width: 22, height: 22,
              fontSize: 12,
            }}
            aria-label="Settings"
          >
            ⚙
          </button>
        </div>
      </div>
    </div>
  );
};

const Stat = ({
  value,
  color,
  icon,
  label,
}: {
  value: string | number;
  color: string;
  icon: string;
  label: string;
}) => (
  <div className="flex items-center gap-0.5 font-display" style={{ fontSize: 'clamp(8px, 2vw, 10px)' }}>
    <span style={{ color: color + '55' }}>{icon}</span>
    <span style={{ color, textShadow: `0 0 5px ${color}44` }}>{value}</span>
  </div>
);
