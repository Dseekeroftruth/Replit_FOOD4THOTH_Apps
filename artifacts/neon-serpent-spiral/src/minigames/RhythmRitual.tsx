import React, { useState } from 'react';
import { useGameStore } from '../game/gameState';
import { playNote, playBloop, playGlitch } from '../audio/audioEngine';

export const RhythmRitual = () => {
  const { endMinigame, addKarma, addItem } = useGameStore();
  const [sequence, setSequence] = useState<number[]>([0,0,0,0,0,0,0,0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleStep = (index: number) => {
    const newSeq = [...sequence];
    newSeq[index] = newSeq[index] === 0 ? 1 : 0;
    setSequence(newSeq);
    if(newSeq[index] === 1) playBloop();
  };

  const playSequence = () => {
    setIsPlaying(true);
    let step = 0;
    const interval = setInterval(() => {
      if (sequence[step] === 1) playBloop();
      else playNote(100 + step * 50); // Muted thud
      
      step++;
      if (step >= 8) {
        clearInterval(interval);
        setIsPlaying(false);
        checkWin();
      }
    }, 250);
  };

  const checkWin = () => {
    const sum = sequence.reduce((a,b) => a+b, 0);
    if (sum === 4) { // Arbitrary win condition for demo
      playGlitch();
      addKarma(2);
      addItem('crystal');
      alert("The machine spits out a Frequency Crystal!");
      endMinigame();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4">
      <div className="border-4 border-[var(--color-neon-magenta)] bg-black p-8 max-w-2xl w-full box-shadow-neon-magenta">
        <h2 className="text-3xl font-display text-[var(--color-neon-magenta)] mb-6 text-center text-shadow-neon-magenta">RHYTHM RITUAL</h2>
        <p className="text-center text-white mb-8">Program the correct sequence (4 active beats) to align the aura.</p>
        
        <div className="flex justify-center gap-2 mb-8">
          {sequence.map((val, idx) => (
            <button
              key={idx}
              onClick={() => toggleStep(idx)}
              className={`w-12 h-16 border-2 transition-colors ${
                val ? 'bg-[var(--color-neon-cyan)] border-[var(--color-neon-cyan)] box-shadow-neon-cyan' : 'bg-transparent border-white/30'
              }`}
            />
          ))}
        </div>

        <div className="flex justify-between">
          <button 
            onClick={endMinigame}
            className="px-6 py-2 border border-white text-white hover:bg-white/10 font-sans"
          >
            ABORT
          </button>
          <button 
            onClick={playSequence}
            disabled={isPlaying}
            className="px-6 py-2 bg-[var(--color-neon-magenta)] text-black font-bold border-2 border-[var(--color-neon-magenta)] hover:bg-black hover:text-[var(--color-neon-magenta)] transition-colors disabled:opacity-50"
          >
            {isPlaying ? 'PLAYING...' : 'INITIATE RITUAL'}
          </button>
        </div>
      </div>
    </div>
  );
};
