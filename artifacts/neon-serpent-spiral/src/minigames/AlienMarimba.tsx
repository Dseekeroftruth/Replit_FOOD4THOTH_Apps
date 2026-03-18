import React from 'react';
import { useGameStore } from '../game/gameState';
import { playNote } from '../audio/audioEngine';

export const AlienMarimba = () => {
  const { endMinigame, addItem } = useGameStore();
  
  const bars = [
    { color: '#FF00FF', freq: 261.63 }, // C4
    { color: '#00FFFF', freq: 293.66 }, // D4
    { color: '#39FF14', freq: 329.63 }, // E4
    { color: '#FFFF00', freq: 392.00 }, // G4
    { color: '#FF6600', freq: 440.00 }, // A4
  ];

  const hitBar = (freq: number) => {
    playNote(freq);
    // Real game would track sequence here
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center p-4">
      <h2 className="text-3xl font-display text-white mb-12">BONE MARIMBA</h2>
      
      <div className="flex gap-4 items-end h-64 border-b-4 border-white/20 pb-4 px-8">
        {bars.map((bar, i) => (
          <div 
            key={i}
            onClick={() => hitBar(bar.freq)}
            className="w-16 cursor-pointer hover:brightness-150 transition-all hover:-translate-y-2 active:translate-y-4"
            style={{ 
              backgroundColor: bar.color, 
              height: `${100 - i * 10}%`,
              boxShadow: `0 0 15px ${bar.color}`
            }}
          />
        ))}
      </div>

      <div className="mt-12 flex gap-4">
        <button 
          onClick={() => { addItem('memory-frag'); alert("A fragment shook loose from the resonance!"); endMinigame(); }}
          className="px-6 py-2 bg-white/10 border border-white text-white hover:bg-white hover:text-black font-sans text-xl"
        >
          SHAKE LOOSE FRAGMENT
        </button>
        <button 
          onClick={endMinigame}
          className="px-6 py-2 border border-white text-white hover:bg-white/10 font-sans text-xl"
        >
          WALK AWAY
        </button>
      </div>
    </div>
  );
};
