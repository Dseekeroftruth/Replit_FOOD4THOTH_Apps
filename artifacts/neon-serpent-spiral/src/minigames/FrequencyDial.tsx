import React, { useState } from 'react';
import { useGameStore } from '../game/gameState';

export const FrequencyDial = () => {
  const { endMinigame, addWeirdness, setFlag } = useGameStore();
  const [f1, setF1] = useState(50);
  const [f2, setF2] = useState(50);
  const [f3, setF3] = useState(50);

  const checkSignal = () => {
    if (Math.abs(f1 - 75) < 5 && Math.abs(f2 - 25) < 5 && Math.abs(f3 - 90) < 5) {
      alert("SIGNAL LOCKED. THE VOID SPEAKS.");
      addWeirdness(2);
      setFlag('radio_tuned', true);
      endMinigame();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center p-4">
      <div className="border-4 border-[var(--color-neon-green)] bg-black p-8 w-full max-w-xl box-shadow-neon-green">
        <h2 className="text-2xl font-display text-[var(--color-neon-green)] mb-8 text-center text-shadow-neon-green">TUNE FREQUENCY</h2>
        
        <div className="flex flex-col gap-6 mb-8">
          <div>
            <label className="block text-[var(--color-neon-cyan)] mb-2 font-sans text-xl">BASS RESONANCE</label>
            <input type="range" min="0" max="100" value={f1} onChange={e => setF1(+e.target.value)} className="w-full accent-[var(--color-neon-cyan)]" />
          </div>
          <div>
            <label className="block text-[var(--color-neon-magenta)] mb-2 font-sans text-xl">MID VOID</label>
            <input type="range" min="0" max="100" value={f2} onChange={e => setF2(+e.target.value)} className="w-full accent-[var(--color-neon-magenta)]" />
          </div>
          <div>
            <label className="block text-[var(--color-neon-yellow)] mb-2 font-sans text-xl">COSMIC STATIC</label>
            <input type="range" min="0" max="100" value={f3} onChange={e => setF3(+e.target.value)} className="w-full accent-[var(--color-neon-yellow)]" />
          </div>
        </div>

        <div className="h-24 bg-black border border-white/20 mb-8 overflow-hidden relative flex items-center justify-center">
            {/* Fake Oscilloscope */}
            <div className="w-full h-1 bg-[var(--color-neon-green)] opacity-50" style={{ transform: `scaleY(${Math.abs(f1-f2)/10 + 1})` }} />
        </div>

        <div className="flex justify-between">
          <button onClick={endMinigame} className="px-6 py-2 border border-white text-white hover:bg-white/10">POWER OFF</button>
          <button onClick={checkSignal} className="px-6 py-2 bg-[var(--color-neon-green)] text-black font-bold hover:bg-white transition-colors">LOCK SIGNAL</button>
        </div>
      </div>
    </div>
  );
};
