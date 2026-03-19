import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { INVENTORY_ITEMS } from '../../game/inventory';
import { motion, AnimatePresence } from 'framer-motion';
import { ItemSprite } from '../sprites/ItemSprites';
import { useInventoryPanelStore } from './panelStores';

const CATEGORIES: { id: string; label: string; prefix: string[]; color: string }[] = [
  { id: 'key', label: 'KEY ITEMS', prefix: ['bus-pass', 'manifesto', 'slot-token', 'frequency-crystal', 'glitch-tape', 'temp-identity', 'impossible-seed', 'oracle-key', 'crunch-snack', 'ritual-token', 'mystery-box'], color: '#00FFFF' },
  { id: 'frag', label: 'MEMORY FRAGMENTS', prefix: ['memory-fragment'], color: '#FF6600' },
  { id: 'tarot', label: 'TAROT CARDS', prefix: ['tarot-'], color: '#FF00FF' },
];

const getCategory = (id: string) => {
  for (const cat of CATEGORIES) {
    if (cat.prefix.some(p => id === p || id.startsWith(p))) return cat;
  }
  return { id: 'other', label: 'OTHER', color: '#ffffff', prefix: [] };
};

export const InventoryPanel = () => {
  const { isOpen, close } = useInventoryPanelStore();
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const inventory = useGameStore((s) => s.inventory);

  const grouped: Record<string, string[]> = {};
  inventory.forEach(id => {
    const cat = getCategory(id);
    if (!grouped[cat.id]) grouped[cat.id] = [];
    grouped[cat.id].push(id);
  });

  const filtered = filter === 'all' ? inventory : inventory.filter(id => getCategory(id).id === filter);
  const fragCount = inventory.filter(id => id.startsWith('memory-fragment')).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/50"
            onClick={() => { close(); setActiveItem(null); }} />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 250 }}
            className="fixed top-0 right-0 h-full w-80 z-40 flex flex-col"
            style={{
              background: 'linear-gradient(135deg, #08001a 0%, #04000d 100%)',
              borderLeft: '2px solid #FF00FF',
              boxShadow: '-4px 0 30px #FF00FF44',
            }}
          >
            {/* Header */}
            <div className="p-4 border-b flex-shrink-0" style={{ borderColor: '#FF00FF33' }}>
              {/* Title row */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="font-display text-xl tracking-widest" style={{ color: '#FF00FF', textShadow: '0 0 12px #FF00FF' }}>
                    ◈ INVENTORY
                  </h2>
                  <p className="text-xs font-sans mt-0.5" style={{ color: '#FF00FF44' }}>
                    NEON SERPENT SPIRAL // ITEM ARCHIVE
                  </p>
                </div>
                <button
                  onClick={() => { close(); setActiveItem(null); }}
                  className="font-display text-xs px-2 py-1 border transition-colors"
                  style={{ borderColor: '#FF00FF44', color: '#FF00FF88' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#FF00FF')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#FF00FF88')}
                >
                  ✕
                </button>
              </div>

              {/* Fragment progress bar */}
              {fragCount > 0 && (
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-display tracking-widest" style={{ color: '#FF6600' }}>MEMORY FRAGMENTS</span>
                    <span className="text-[10px] font-display" style={{ color: '#FF6600' }}>{fragCount}/5</span>
                  </div>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(n => (
                      <div
                        key={n}
                        className="flex-1 h-2 relative overflow-hidden transition-all"
                        style={{
                          background: n <= fragCount ? '#FF6600' : '#FF660022',
                          border: `1px solid ${n <= fragCount ? '#FF6600' : '#FF660022'}`,
                          boxShadow: n <= fragCount ? '0 0 6px #FF660066' : 'none',
                        }}
                      >
                        {n <= fragCount && (
                          <div
                            className="absolute inset-0 opacity-40"
                            style={{ background: 'repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(255,255,255,0.3) 3px, rgba(255,255,255,0.3) 4px)' }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  {fragCount === 5 && (
                    <p className="text-[9px] font-display mt-1 text-center" style={{ color: '#FF6600', textShadow: '0 0 8px #FF6600' }}>
                      ◈ TRANSCENDENT ENDING UNLOCKED ◈
                    </p>
                  )}
                </div>
              )}

              {/* Filter tabs */}
              <div className="flex flex-wrap gap-1">
                {['all', 'key', 'frag', 'tarot'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className="px-2 py-0.5 font-display text-[9px] border transition-all"
                    style={{
                      borderColor: filter === f ? '#FF00FF' : '#ffffff15',
                      color: filter === f ? '#FF00FF' : '#ffffff30',
                      background: filter === f ? '#FF00FF14' : 'transparent',
                      boxShadow: filter === f ? '0 0 6px #FF00FF33' : 'none',
                    }}
                  >
                    {f === 'all' ? 'ALL' : f === 'key' ? 'KEY ITEMS' : f === 'frag' ? 'MEMORIES' : 'TAROT'}
                    {f !== 'all' && ` (${grouped[f]?.length || 0})`}
                  </button>
                ))}
              </div>
            </div>

            {/* Item list */}
            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="text-4xl mb-4 opacity-10 font-display text-white">◈</div>
                  <p className="text-white/20 font-sans text-sm italic text-center leading-relaxed">
                    {inventory.length === 0
                      ? "Empty. The universe has given you nothing yet.\nStart clicking on things."
                      : "Nothing in this category."}
                  </p>
                </div>
              ) : (
                filtered.map(itemId => {
                  const item = INVENTORY_ITEMS[itemId];
                  if (!item) return null;
                  const cat = getCategory(itemId);
                  const itemColor = item.color || cat.color;
                  const isActive = activeItem === itemId;

                  return (
                    <motion.div
                      key={itemId}
                      layout
                      onClick={() => setActiveItem(isActive ? null : itemId)}
                      className="cursor-pointer transition-all relative overflow-hidden"
                      style={{
                        border: `1px solid ${isActive ? itemColor : itemColor + '25'}`,
                        background: isActive ? itemColor + '12' : itemColor + '06',
                        boxShadow: isActive ? `0 0 12px ${itemColor}33` : 'none',
                      }}
                    >
                      {/* Subtle animated gradient */}
                      {isActive && (
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{ background: `linear-gradient(135deg, ${itemColor}08 0%, transparent 60%)` }}
                        />
                      )}

                      {/* Item row */}
                      <div className="flex items-center gap-3 p-2 relative z-10">
                        {/* SVG sprite icon */}
                        <div
                          className="flex-shrink-0 flex items-center justify-center"
                          style={{
                            width: 44, height: 44,
                            background: `radial-gradient(circle, ${itemColor}18 0%, transparent 70%)`,
                            filter: `drop-shadow(0 0 4px ${itemColor}66)`,
                          }}
                        >
                          <ItemSprite itemId={itemId} size={38} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="font-display text-xs leading-tight truncate" style={{ color: itemColor, textShadow: `0 0 6px ${itemColor}55` }}>
                            {item.name}
                          </div>
                          <div className="text-[9px] font-sans mt-0.5 truncate" style={{ color: '#ffffff25' }}>
                            {getCategory(itemId).label}
                          </div>
                        </div>

                        <div className="text-white/20 text-xs font-display flex-shrink-0">{isActive ? '▲' : '▼'}</div>
                      </div>

                      {/* Expanded description */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-3 pb-3 pt-1 relative z-10">
                              <div className="h-px mb-2" style={{ background: `linear-gradient(90deg, ${itemColor}44, transparent)` }} />
                              <p className="text-xs text-white/65 leading-relaxed font-sans">
                                {item.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div
              className="p-3 border-t flex-shrink-0"
              style={{ borderColor: '#FF00FF22' }}
            >
              <div className="flex items-center justify-between">
                <p className="text-[10px] text-white/20 font-sans italic">
                  {inventory.length} item{inventory.length !== 1 ? 's' : ''} collected
                  {inventory.length >= 10 && ' — substantial hoard'}
                  {inventory.length === 0 && ' — nothing yet'}
                </p>
                <div className="flex gap-0.5">
                  {[...Array(Math.min(inventory.length, 8))].map((_, i) => (
                    <div key={i} className="w-1 h-3" style={{ background: '#FF00FF', opacity: 0.15 + i * 0.05 }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
