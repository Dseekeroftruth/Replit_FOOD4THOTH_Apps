import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { INVENTORY_ITEMS } from '../../game/inventory';
import { motion, AnimatePresence } from 'framer-motion';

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
  const [isOpen, setIsOpen] = useState(false);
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
    <>
      {/* Bag button */}
      <button
        onClick={() => { setIsOpen(!isOpen); setActiveItem(null); }}
        className="fixed top-4 right-4 z-40 bg-black border-2 px-3 py-2 font-display text-xs transition-all"
        style={{ borderColor: '#FF00FF', color: '#FF00FF', boxShadow: '0 0 8px #FF00FF44' }}
      >
        BAG {inventory.length > 0 && `(${inventory.length})`}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/40"
              onClick={() => { setIsOpen(false); setActiveItem(null); }} />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 250 }}
              className="fixed top-0 right-0 h-full w-80 bg-black z-40 flex flex-col border-l-2 border-[#FF00FF]"
              style={{ boxShadow: '-4px 0 20px #FF00FF44' }}
            >
              {/* Header */}
              <div className="p-4 border-b border-[#FF00FF]/30 flex-shrink-0">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display text-[#FF00FF] text-lg" style={{ textShadow: '0 0 10px #FF00FF' }}>
                    INVENTORY
                  </h2>
                  <button onClick={() => setIsOpen(false)} className="text-white/30 hover:text-white font-display text-xs">✕</button>
                </div>

                {/* Fragment progress */}
                {fragCount > 0 && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-[#FF6600] font-display">FRAGMENTS:</span>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(n => (
                        <div key={n} className="w-4 h-4 border flex items-center justify-center text-xs"
                          style={{ borderColor: n <= fragCount ? '#FF6600' : '#ffffff22', color: n <= fragCount ? '#FF6600' : 'transparent', backgroundColor: n <= fragCount ? '#FF660022' : 'transparent' }}>
                          {n <= fragCount ? '◈' : ''}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-[#FF6600]/50">{fragCount}/5</span>
                  </div>
                )}

                {/* Filter tabs */}
                <div className="flex flex-wrap gap-1">
                  {['all', 'key', 'frag', 'tarot'].map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                      className="px-2 py-0.5 font-display text-[9px] border transition-all"
                      style={{
                        borderColor: filter === f ? '#FF00FF' : '#ffffff20',
                        color: filter === f ? '#FF00FF' : '#ffffff30',
                        backgroundColor: filter === f ? '#FF00FF11' : 'transparent'
                      }}>
                      {f === 'all' ? 'ALL' : f === 'key' ? 'KEY' : f === 'frag' ? 'FRAGS' : 'TAROT'}
                      {f !== 'all' && ` (${grouped[f]?.length || 0})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Item list */}
              <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
                {filtered.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-white/20 font-sans text-sm italic">
                      {inventory.length === 0
                        ? "Empty. The universe has given you nothing yet. Start clicking things."
                        : "Nothing in this category."}
                    </p>
                  </div>
                ) : (
                  filtered.map(itemId => {
                    const item = INVENTORY_ITEMS[itemId];
                    if (!item) return null;
                    const cat = getCategory(itemId);
                    const isActive = activeItem === itemId;

                    return (
                      <motion.div
                        key={itemId}
                        layout
                        onClick={() => setActiveItem(isActive ? null : itemId)}
                        className="border cursor-pointer transition-all"
                        style={{
                          borderColor: isActive ? (item.color || cat.color) : '#ffffff15',
                          backgroundColor: isActive ? (item.color || cat.color) + '11' : 'transparent',
                          boxShadow: isActive ? `0 0 10px ${item.color || cat.color}44` : 'none'
                        }}
                      >
                        <div className="flex items-center gap-3 p-2">
                          <div className="text-2xl w-8 text-center flex-shrink-0">
                            {item.icon || '◈'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-display text-xs truncate" style={{ color: item.color || cat.color }}>
                              {item.name}
                            </div>
                          </div>
                          <div className="text-white/20 text-xs">{isActive ? '▲' : '▼'}</div>
                        </div>

                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <p className="text-xs text-white/60 leading-relaxed font-sans px-3 pb-3">
                                {item.description}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div className="p-3 border-t border-white/10 flex-shrink-0">
                <p className="text-xs text-white/15 font-sans text-center italic">
                  {inventory.length} item{inventory.length !== 1 ? 's' : ''} collected
                  {inventory.length >= 10 && ' — substantial hoard'}
                  {inventory.length === 0 && ' — nothing yet'}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
