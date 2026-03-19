import React, { useState } from 'react';
import { useGameStore } from '../../game/gameState';
import { INVENTORY_ITEMS } from '../../game/inventory';
import { motion, AnimatePresence } from 'framer-motion';
import { Package } from 'lucide-react';

export const InventoryPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const inventory = useGameStore((s) => s.inventory);

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-40 bg-black border-2 border-[var(--color-neon-magenta)] p-3 text-[var(--color-neon-magenta)] hover:bg-[var(--color-neon-magenta)] hover:text-black transition-colors box-shadow-neon-magenta"
      >
        <Package className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-80 bg-black/95 border-l-4 border-[var(--color-neon-magenta)] z-30 p-6 pt-20 overflow-y-auto box-shadow-neon-magenta"
          >
            <h2 className="text-2xl font-display text-[var(--color-neon-magenta)] mb-6 text-shadow-neon-magenta">INVENTORY</h2>
            
            {inventory.length === 0 ? (
              <p className="text-gray-500 italic">Empty pockets. Empty soul.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {inventory.map(itemId => {
                  const item = INVENTORY_ITEMS[itemId];
                  if (!item) return null;
                  return (
                    <div key={itemId} className="p-3 border border-[var(--color-neon-magenta)]/30 hover:border-[var(--color-neon-magenta)] bg-[var(--color-neon-magenta)]/5 transition-colors cursor-help group">
                      <h4 className="font-bold text-[var(--color-neon-cyan)] mb-1 group-hover:text-shadow-neon-cyan">{item.name}</h4>
                      <p className="text-sm text-gray-400 leading-tight">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
