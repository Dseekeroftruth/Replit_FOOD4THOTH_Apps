import React, { useState } from 'react';
import { useGameStore } from '../game/gameState';

export const VendingMachineGamble = () => {
  const { endMinigame, addItem, addChaos } = useGameStore();
  const [state, setState] = useState('INSERT COSMIC TENDER');

  const buy = (item: string) => {
    setState(`DISPENSING: ${item.toUpperCase()}... ERROR. DISPENSING EXISTENTIAL DREAD.`);
    setTimeout(() => {
      addChaos(2);
      addItem('temp-id');
      alert("Obtained: Barista Identity");
      endMinigame();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center p-4">
      <div className="border-4 border-[var(--color-neon-cyan)] bg-[#050010] p-8 w-full max-w-md box-shadow-neon-cyan">
        <div className="bg-black border-2 border-red-500 p-4 mb-8 text-center">
          <p className="text-red-500 font-display text-xl glitch-anim">{state}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button onClick={() => buy('Happiness')} className="p-4 border border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-black">A1: HAPPINESS</button>
          <button onClick={() => buy('Purpose')} className="p-4 border border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-black">B2: PURPOSE</button>
          <button onClick={() => buy('Snack')} className="p-4 border border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-black">C3: SALTY SNACK</button>
          <button onClick={() => buy('Void')} className="p-4 border border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-black">D4: THE VOID</button>
        </div>

        <button onClick={endMinigame} className="w-full py-3 border border-white text-white hover:bg-white hover:text-black">KICK MACHINE & LEAVE</button>
      </div>
    </div>
  );
};
