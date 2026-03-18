import React, { useEffect } from 'react';
import { useGameStore } from '../game/gameState';
import { initAudio } from '../audio/audioEngine';
import { NeonMarble } from '../effects/NeonMarble';
import { ScanlineOverlay } from '../effects/ScanlineOverlay';

export const TitleScreen = () => {
  const { setPhase, resetGame } = useGameStore();

  const handleStart = () => {
    initAudio(); // Required here due to browser interaction policy
    resetGame();
    setPhase('exploration');
  };

  return (
    <div className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center p-4">
      <NeonMarble color1="#FF00FF" color2="#000000" />
      <ScanlineOverlay />
      
      <div className="z-10 text-center flex flex-col items-center">
        <img 
          src={`${import.meta.env.BASE_URL}images/logo.png`} 
          alt="The Neon Serpent Spiral" 
          className="w-64 h-auto mb-8 border-4 border-[#FF00FF] box-shadow-neon-magenta glitch-anim"
        />
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-magenta)] via-[var(--color-neon-cyan)] to-[var(--color-neon-green)] mb-4 drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]">
          THE NEON SERPENT SPIRAL
        </h1>
        <p className="text-[var(--color-neon-cyan)] text-xl md:text-2xl font-sans tracking-widest mb-16 text-shadow-neon-cyan">
          A CULT-CLASSIC BROWSER MYSTERY FOR DEJAHN
        </p>

        <div className="flex flex-col gap-6 w-full max-w-xs">
          <button 
            onClick={handleStart}
            className="group relative px-8 py-4 bg-black border-2 border-[var(--color-neon-green)] text-[var(--color-neon-green)] font-display text-xl hover:bg-[var(--color-neon-green)] hover:text-black transition-all box-shadow-neon-green"
          >
            <span className="absolute -left-4 opacity-0 group-hover:opacity-100 transition-opacity">&gt;</span>
            START JOURNEY
          </button>
          
          <button 
            onClick={() => {
              initAudio();
              setPhase('exploration');
            }}
            className="group relative px-8 py-4 bg-black border-2 border-white/30 text-white/70 font-display text-xl hover:border-white hover:text-white transition-all"
          >
            <span className="absolute -left-4 opacity-0 group-hover:opacity-100 transition-opacity">&gt;</span>
            CONTINUE
          </button>
        </div>
      </div>
    </div>
  );
};
