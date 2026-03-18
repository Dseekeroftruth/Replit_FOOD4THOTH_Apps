import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../game/gameState';
import { playNote, playBloop, playGlitch } from '../audio/audioEngine';
import { motion, AnimatePresence } from 'framer-motion';

const NOTES = [
  { freq: 110, color: '#FF00FF', label: 'VOID' },
  { freq: 147, color: '#00FFFF', label: 'DRIFT' },
  { freq: 165, color: '#39FF14', label: 'PULSE' },
  { freq: 196, color: '#FFFF00', label: 'AURA' },
  { freq: 220, color: '#FF6600', label: 'FIRE' },
  { freq: 262, color: '#0080FF', label: 'DEEP' },
  { freq: 294, color: '#FF00FF', label: 'SPIRAL' },
  { freq: 330, color: '#00FFFF', label: 'RISE' },
];

// The sacred pattern: beats 0,2,4,7 active (the ritual pattern)
const RITUAL_PATTERN = [1,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0];
const STEPS = 16;
const BPM = 120;
const STEP_MS = (60000 / BPM) / 4;

export const RhythmRitual = () => {
  const { endMinigame, addKarma, addWeirdness, addItem, showNarrator, setFlag, flags } = useGameStore();
  const [grid, setGrid] = useState<number[][]>(Array(8).fill(null).map(() => Array(STEPS).fill(0)));
  const [playing, setPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [completed, setCompleted] = useState(!!flags['ritual_complete']);
  const [message, setMessage] = useState('');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  const toggleCell = useCallback((row: number, col: number) => {
    if (playing) return;
    setGrid(g => {
      const n = g.map(r => [...r]);
      n[row][col] = n[row][col] ? 0 : 1;
      return n;
    });
    playNote(NOTES[row].freq);
  }, [playing]);

  const startSequencer = useCallback(() => {
    if (playing) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setPlaying(false);
      setCurrentStep(-1);
      return;
    }
    stepRef.current = 0;
    setPlaying(true);
    intervalRef.current = setInterval(() => {
      const step = stepRef.current;
      setCurrentStep(step);
      // Play active cells in this step
      grid.forEach((row, rIdx) => {
        if (row[step]) playNote(NOTES[rIdx].freq);
      });
      stepRef.current = (step + 1) % STEPS;
    }, STEP_MS);
  }, [playing, grid]);

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);

  const checkRitual = () => {
    setAttempts(a => a + 1);
    // Flatten to top row pattern for simplicity
    const topRow = grid[0];
    const matches = RITUAL_PATTERN.reduce((acc, val, i) => acc + (val === topRow[i] ? 1 : 0), 0);
    const pct = Math.round((matches / STEPS) * 100);
    setScore(pct);

    if (pct >= 75) {
      // Win!
      playGlitch();
      setCompleted(true);
      setFlag('ritual_complete', true);
      addKarma(3);
      addWeirdness(2);
      addItem('ritual-token');
      setMessage(`RITUAL PATTERN ALIGNED (${pct}% resonance). THE ARCADE MACHINE DISPENSES A TOKEN. Your aura shifts visibly.`);
      if (intervalRef.current) clearInterval(intervalRef.current);
      setPlaying(false);
      setCurrentStep(-1);
    } else if (pct >= 50) {
      playBloop();
      setMessage(`PARTIAL RESONANCE (${pct}%). The machine judders. It is not unimpressed. But it is unimpressed enough. Try again.`);
    } else {
      playGlitch();
      setMessage(`LOW RESONANCE (${pct}%). The machine makes a sound like disappointment compressed into 250ms. You feel it.`);
    }
  };

  const hints = [
    "Hint: The ritual favors the 1st, 3rd, 5th, and 8th beats on the top row.",
    "Hint: Alternate rows create harmonic interference. Fill row 1 sparsely.",
    "Hint: Silence is part of the pattern.",
  ];

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-3 overflow-y-auto">
      <div className="border-4 border-[#FF00FF] bg-black w-full max-w-3xl p-4 sm:p-6 flex flex-col gap-4"
        style={{ boxShadow: '0 0 30px #FF00FF66' }}>

        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-display text-[#FF00FF] mb-1" style={{ textShadow: '0 0 15px #FF00FF' }}>
            RITUAL BEAT MACHINE
          </h2>
          <p className="text-xs text-white/40 font-sans">Program the sacred 16-step pattern. Align the top row to the ritual frequency.</p>
        </div>

        {/* Beat grid */}
        <div className="overflow-x-auto">
          <div className="flex flex-col gap-1 min-w-[520px]">
            {NOTES.map((note, rIdx) => (
              <div key={rIdx} className="flex items-center gap-1">
                <div className="w-14 text-right text-xs font-display shrink-0" style={{ color: note.color }}>
                  {note.label}
                </div>
                <div className="flex gap-1 flex-1">
                  {Array(STEPS).fill(0).map((_, cIdx) => {
                    const active = grid[rIdx][cIdx] === 1;
                    const isCurrent = currentStep === cIdx;
                    const isBar = cIdx % 4 === 0;
                    return (
                      <button
                        key={cIdx}
                        onClick={() => toggleCell(rIdx, cIdx)}
                        className="flex-1 h-7 border transition-all duration-75"
                        style={{
                          borderColor: isBar ? note.color + '60' : '#ffffff20',
                          backgroundColor: active
                            ? note.color
                            : isCurrent
                            ? note.color + '33'
                            : 'transparent',
                          boxShadow: active && isCurrent ? `0 0 8px ${note.color}` : 'none',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress bar (step indicator) */}
        <div className="flex gap-1">
          {Array(STEPS).fill(0).map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full transition-all"
              style={{ backgroundColor: currentStep === i ? '#FF00FF' : '#ffffff22' }} />
          ))}
        </div>

        {/* Message */}
        <AnimatePresence mode="wait">
          {message && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="border border-[#FF00FF]/40 p-3 text-sm font-sans text-white/80 text-center bg-[#FF00FF]/5">
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        {completed && (
          <div className="text-center text-[#39FF14] font-display text-sm">
            ◉ RITUAL COMPLETE — ARCADE TOKEN OBTAINED ◉
          </div>
        )}

        {/* Hint */}
        {attempts > 0 && !completed && (
          <p className="text-xs text-white/30 text-center font-sans italic">
            {hints[Math.min(attempts - 1, hints.length - 1)]}
          </p>
        )}

        <div className="flex gap-3 justify-between">
          <button onClick={endMinigame}
            className="px-4 py-2 border border-white/30 text-white/50 hover:text-white hover:border-white font-display text-xs transition-all">
            ABANDON RITUAL
          </button>
          <div className="flex gap-2">
            <button onClick={startSequencer}
              className="px-4 py-2 border-2 font-display text-xs transition-all"
              style={{ borderColor: '#00FFFF', color: '#00FFFF', boxShadow: playing ? '0 0 10px #00FFFF' : 'none' }}>
              {playing ? '■ STOP' : '▶ PLAY'}
            </button>
            {!completed && (
              <button onClick={checkRitual}
                className="px-4 py-2 bg-[#FF00FF] text-black font-display text-xs hover:bg-white transition-all">
                CHECK RITUAL
              </button>
            )}
            {completed && (
              <button onClick={endMinigame}
                className="px-4 py-2 bg-[#39FF14] text-black font-display text-xs hover:bg-white transition-all">
                COLLECT TOKEN & LEAVE
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
