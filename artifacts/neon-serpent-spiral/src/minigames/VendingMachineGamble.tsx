import React, { useState, useEffect } from 'react';
import { useGameStore } from '../game/gameState';
import { playBloop, playGlitch, playNote } from '../audio/audioEngine';
import { motion, AnimatePresence } from 'framer-motion';

interface Product {
  code: string;
  label: string;
  emoji: string;
  price: string;
  outcome: string;
  itemId?: string;
  karma?: number;
  chaos?: number;
  weird?: number;
  flavor: string;
}

const PRODUCTS: Product[] = [
  {
    code: 'A1', label: 'HAPPINESS', emoji: '😊', price: '∞',
    outcome: 'DISPENSING: CONDITIONAL HAPPINESS. ERROR. DISPENSING: UNCONDITIONAL MILD SATISFACTION INSTEAD.',
    karma: 2, flavor: 'Tastes like the moment you stop apologizing for things that weren\'t your fault.'
  },
  {
    code: 'A2', label: 'PURPOSE', emoji: '◎', price: 'SOUL CHIP',
    outcome: 'DISPENSING: YOUR PURPOSE. NOTE: PRODUCT MAY ALREADY HAVE BEEN IN POSSESSION. CHECK COAT POCKET.',
    weird: 3, itemId: 'temp-identity',
    flavor: 'Flavored: "You were always doing the thing. You just forgot you were doing it."'
  },
  {
    code: 'B1', label: 'VALIDATION', emoji: '✓', price: 'ACKNOWLEDGEMENT',
    outcome: 'DISPENSING: CRUNCH-BRAND VALIDATION (SINCERELY MEANT).',
    karma: 3, itemId: 'crunch-snack',
    flavor: '"You are doing well. The machine has assessed this and confirmed it. Please accept this assessment."'
  },
  {
    code: 'B2', label: 'THE VOID', emoji: '○', price: 'EXISTENTIAL RISK',
    outcome: 'DISPENSING: THE VOID. WARNING: THE VOID IS WATCHING YOU CHOOSE THE VOID.',
    chaos: 5, weird: 4,
    flavor: 'No flavor. Just the absence of flavor. The absence of flavor tastes like every flavor simultaneously.'
  },
  {
    code: 'C1', label: 'SALTY SNACK', emoji: '🍟', price: '3 KARMA',
    outcome: 'DISPENSING: CRUNCH-BRAND SALTED REALIZATION (WITH LIME).',
    karma: -3, itemId: 'crunch-snack',
    flavor: 'Salty. Also the snack is salty.'
  },
  {
    code: 'C2', label: 'CREATIVITY', emoji: '✦', price: 'WEIRD TOKENS',
    outcome: 'DISPENSING: CREATIVITY. NOTE: ALREADY INSTALLED. RUNNING UPDATE.',
    weird: 5, karma: 1,
    flavor: 'Like jumping into cold water. The good kind. The kind you\'re glad you did.'
  },
  {
    code: 'D1', label: 'COMMUNITY', emoji: '⬡', price: 'OPENNESS',
    outcome: 'DISPENSING: A SENSE OF BELONGING (COMPLIMENTARY ITEM, NO CHARGE).',
    karma: 5,
    flavor: 'Warm. Complex. Smells like someone was just here who loved you.'
  },
  {
    code: 'D2', label: 'ANSWERS', emoji: '?', price: '???',
    outcome: 'DISPENSING: MORE QUESTIONS (SPECIAL EDITION). ANSWERS OUT OF STOCK SINCE 1987.',
    weird: 2, chaos: 2,
    flavor: 'Wait — this isn\'t Answers. This is "The Questions Were The Answers." Same price.'
  },
];

export const VendingMachineGamble = () => {
  const state = useGameStore();
  const { endMinigame } = state;
  const [screenText, setScreenText] = useState('INSERT COSMIC TENDER\n> CRUNCH-BRAND PRODUCTS CORP ©\n> "WE KNOW WHAT YOU NEED"');
  const [selected, setSelected] = useState<Product | null>(null);
  const [dispensing, setDispensing] = useState(false);
  const [dispensed, setDispensed] = useState<Product | null>(null);
  const [flicker, setFlicker] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setFlicker(f => !f), 800 + Math.random() * 400);
    return () => clearInterval(t);
  }, []);

  const selectProduct = (product: Product) => {
    setSelected(product);
    playBloop();
    setScreenText(`SELECTED: ${product.code} — ${product.label}\nPRICE: ${product.price}\n\n> CONFIRM PURCHASE?`);
  };

  const confirmPurchase = () => {
    if (!selected || dispensing) return;
    setDispensing(true);
    playNote(440);
    setScreenText(`PROCESSING...\nPLEASE DO NOT STARE DIRECTLY AT MACHINE DURING DISPENSING`);

    setTimeout(() => {
      setScreenText(selected.outcome);
      playGlitch();

      // Apply effects
      if (selected.itemId) state.addItem(selected.itemId);
      if (selected.karma) state.addKarma(selected.karma);
      if (selected.chaos) state.addChaos(selected.chaos);
      if (selected.weird) state.addWeirdness(selected.weird);

      setDispensed(selected);
      setDispensing(false);
    }, 2000);
  };

  const cancelPurchase = () => {
    setSelected(null);
    playBloop();
    setScreenText('TRANSACTION CANCELLED\nMACHINE RESPECTS YOUR HESITATION\n> THOUGH IT HAS THOUGHTS ABOUT IT');
    setTimeout(() => setScreenText('INSERT COSMIC TENDER\n> CRUNCH-BRAND PRODUCTS CORP ©\n> "WE KNOW WHAT YOU NEED"'), 2000);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4">
      <div className="border-4 border-[#00FFFF] bg-[#050015] w-full max-w-lg flex flex-col gap-0 overflow-hidden"
        style={{ boxShadow: '0 0 40px #00FFFF66' }}>

        {/* Machine header */}
        <div className="bg-[#000030] border-b border-[#00FFFF]/30 px-4 py-3 flex items-center gap-3">
          <div className="text-3xl">🎰</div>
          <div>
            <div className="font-display text-[#00FFFF] text-sm">CRUNCH-BRAND VENDING UNIT #7</div>
            <div className="font-display text-[#00FFFF]/40 text-xs">SENTIENT SINCE 2019 (EMOTIONALLY COMPLEX)</div>
          </div>
          <div className="ml-auto">
            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: flicker ? '#39FF14' : '#00FF00' }} />
          </div>
        </div>

        {/* Screen */}
        <div className="bg-black border-b border-[#00FFFF]/30 p-4 font-mono text-xs leading-relaxed min-h-[100px]"
          style={{ color: '#00FFFF', textShadow: '0 0 6px #00FFFF', opacity: flicker ? 0.95 : 1 }}>
          {screenText.split('\n').map((line, i) => <div key={i}>{line}</div>)}
          {dispensing && <div className="animate-pulse mt-2">▓▓▓▓▓▓░░░░ PROCESSING</div>}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-4 gap-px bg-[#00FFFF]/20 p-px">
          {PRODUCTS.map((product) => (
            <button key={product.code}
              onClick={() => !dispensing && !dispensed && selectProduct(product)}
              disabled={!!dispensed || dispensing}
              className="bg-[#050015] p-3 flex flex-col items-center gap-1 hover:bg-[#001530] transition-colors border border-transparent"
              style={{ borderColor: selected?.code === product.code ? '#00FFFF' : 'transparent' }}>
              <div className="text-2xl">{product.emoji}</div>
              <div className="text-xs font-display text-[#00FFFF]/70">{product.code}</div>
              <div className="text-[9px] text-white/50 text-center leading-tight">{product.label}</div>
            </button>
          ))}
        </div>

        {/* Action area */}
        <div className="p-4 flex flex-col gap-3">
          {dispensed ? (
            <div className="text-center">
              <p className="text-sm font-sans text-[#FFFF00] mb-1">{dispensed.flavor}</p>
              {dispensed.itemId && (
                <p className="text-xs text-[#39FF14] font-display">ITEM OBTAINED: {dispensed.itemId.toUpperCase()}</p>
              )}
              <button onClick={endMinigame}
                className="mt-3 px-6 py-2 bg-[#00FFFF] text-black font-display text-sm w-full">
                COLLECT & LEAVE
              </button>
            </div>
          ) : selected && !dispensing ? (
            <div className="flex gap-2">
              <button onClick={cancelPurchase}
                className="flex-1 py-2 border border-white/30 text-white/50 font-display text-xs hover:text-white">
                CANCEL
              </button>
              <button onClick={confirmPurchase}
                className="flex-1 py-2 bg-[#00FFFF] text-black font-display text-sm hover:bg-white">
                CONFIRM PURCHASE
              </button>
            </div>
          ) : !dispensing ? (
            <button onClick={endMinigame}
              className="w-full py-2 border border-white/20 text-white/40 hover:text-white font-display text-xs">
              KICK MACHINE & LEAVE (CRUNCH WILL REMEMBER THIS)
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
